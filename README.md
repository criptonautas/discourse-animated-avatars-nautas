# discourse-animated-avatars-nautas

**ENGLISH** | [ESPAÑOL](README.es.md)

Maintained by Criptonautas. Not affiliated with or endorsed by Discourse (Civilized Discourse Construction Kit, Inc.).

Lets users upload a **second, animated avatar** (gif or webp) alongside their regular one.

The regular avatar is used everywhere — posts, topic lists, the header, the sidebar. The animated
one is shown only on the user's profile page and user card, and only for users at or above
`animated_avatars_min_trust_level_to_display`. Users upload it from Preferences → Account.

## Settings

- `animated_avatars_min_trust_level_to_display` - minimum trust level to upload and display an animated avatar. (default 3)
- `animated_avatars_expanded_profile_only` - only animate the profile avatar while the profile header is expanded; the collapsed header keeps the regular static avatar. (default: true)
- `animated_gif_avatar_to_webp` - auto converts animated gif avatars to webp on upload, reducing file size. (default: true)
- `animated_gif_avatar_webp_quality` - the quality of the converted gif to webp. Recommended settings between 75% to 100% (default: 80%)

## Resizing

Animated avatars are resized to a square with libvips, which Discourse already includes, so no extra packages are needed. Animations that are not square are centre-cropped, like static avatars, on libvips 8.19 or newer. Older versions corrupt the animation when cropping, so there they are stretched to fit.

## License

MIT (upstream: Civilized Discourse Construction Kit, Inc.). Modifications © 2026 Criptonautas. See [LICENSE](LICENSE).

Our additions to this README are under [CC BY-NC-SA 4.0](CC-BY-NC-SA-4.0.txt); text from the original project keeps its license.
