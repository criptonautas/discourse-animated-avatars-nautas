import { click, visit } from "@ember/test-helpers";
import { test } from "qunit";
import { cloneJSON } from "discourse/lib/object";
import userFixtures from "discourse/tests/fixtures/user-fixtures";
import { acceptance } from "discourse/tests/helpers/qunit-helpers";
import Topics from "../fixtures/topic-fixtures";
import userCards from "../fixtures/user-card-fixtures";

acceptance("Animated avatars topic tests", function (needs) {
  needs.pretender((server, helper) => {
    const topicPath = "/t/1000.json";
    const topicResponse = Topics[topicPath];
    server.get(topicPath, () => helper.response(topicResponse));
  });

  test("posts never render the animated avatar", async function (assert) {
    await visit("/t/-/1000");
    assert
      .dom(".topic-post img.avatar[src$='.gif']")
      .doesNotExist("keeps the static avatar in topics");
    assert
      .dom(".animated-avatar")
      .doesNotExist("adds no animated marker outside cards and profiles");
  });
});

function withAnimatedAvatar(server, helper) {
  const payload = cloneJSON(userFixtures["/u/eviltrout.json"]);
  payload.user.animated_avatar = "/uploads/default/original/1X/123456.gif";
  server.get("/u/eviltrout.json", () => helper.response(payload));
}

acceptance("Animated avatars profile tests", function (needs) {
  needs.user();
  needs.pretender(withAnimatedAvatar);

  test("animates only while the profile header is expanded", async function (assert) {
    await visit("/u/eviltrout/summary");

    const collapsed = `button[aria-controls="collapsed-info-panel"][aria-expanded="false"]`;
    const expanded = `button[aria-controls="collapsed-info-panel"][aria-expanded="true"]`;

    assert
      .dom(".user-profile-avatar img.animated-avatar")
      .doesNotExist("collapsed header keeps the static avatar");

    await click(collapsed);
    assert
      .dom(".user-profile-avatar img.animated-avatar")
      .exists("expanded header shows the animated avatar");

    await click(expanded);
    assert
      .dom(".user-profile-avatar img.animated-avatar")
      .doesNotExist("collapsing again restores the static avatar");
  });
});

acceptance(
  "Animated avatars profile tests - expanded-only disabled",
  function (needs) {
    needs.user();
    needs.settings({ animated_avatars_expanded_profile_only: false });
    needs.pretender(withAnimatedAvatar);

    test("animates in the collapsed header too", async function (assert) {
      await visit("/u/eviltrout/summary");

      assert
        .dom(
          `button[aria-controls="collapsed-info-panel"][aria-expanded="false"]`
        )
        .exists("header starts collapsed");
      assert
        .dom(".user-profile-avatar img.animated-avatar")
        .exists("animates even while collapsed when the setting is off");
    });
  }
);

acceptance("Animated avatars user card tests", function (needs) {
  needs.pretender((server, helper) => {
    server.get("/t/1000.json", () => helper.response(Topics["/t/1000.json"]));
    server.get("/u/:username/card.json", (request) =>
      helper.response(userCards[request.params.username])
    );
  });

  async function showCard(assert, username) {
    await click(".topic-map__users-trigger");
    await click(`a[data-user-card="${username}"]`);

    assert
      .dom("#user-card .card-huge-avatar img.avatar")
      .exists("the card renders the avatar");
  }

  test("animates the card avatar of a GIF avatar", async function (assert) {
    await visit("/t/-/1000");
    await showCard(assert, "uwe_keim");

    assert
      .dom("#user-card img.animated-avatar")
      .hasAttribute(
        "src",
        /\.gif$/,
        "the card avatar points at the animated format"
      );
  });

  test("animates the card avatar of a WebP avatar", async function (assert) {
    await visit("/t/-/1000");
    await showCard(assert, "sam");

    assert
      .dom("#user-card img.animated-avatar")
      .hasAttribute(
        "src",
        /\.webp$/,
        "the card avatar points at the animated format"
      );
  });

  test("keeps a static card avatar for users without an animated upload", async function (assert) {
    await visit("/t/-/1000");
    await showCard(assert, "pekka");

    assert
      .dom("#user-card img.avatar")
      .hasAttribute("src", /\.png$/, "the card avatar stays static");
    assert
      .dom("#user-card img.animated-avatar")
      .doesNotExist("no animation class is added");
  });
});
