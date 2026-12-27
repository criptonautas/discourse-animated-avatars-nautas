# discourse-animated-avatars-nautas

[ENGLISH](README.md) | **ESPAÑOL**

Mantenido por Criptonautas. Sin afiliación ni respaldo de Discourse (Civilized Discourse Construction Kit, Inc.).

Permite a los usuarios subir un **segundo avatar animado** (gif o webp) junto a su avatar normal.

El avatar normal se usa en todas partes: posts, listas de temas, cabecera, barra lateral. El animado
solo se muestra en la página de perfil y en la tarjeta de usuario, y solo para usuarios con nivel igual o superior a
`animated_avatars_min_trust_level_to_display`. Los usuarios lo suben desde Preferencias → Cuenta.

## Ajustes

- `animated_avatars_min_trust_level_to_display`: nivel de confianza mínimo para subir y mostrar un avatar animado. (por defecto 3)
- `animated_avatars_expanded_profile_only`: anima el avatar del perfil solo mientras la cabecera del perfil está expandida; la cabecera colapsada mantiene el avatar estático normal. (por defecto: true)
- `animated_gif_avatar_to_webp`: convierte automáticamente los avatares gif animados a webp al subirlos, reduciendo el tamaño del archivo. (por defecto: true)
- `animated_gif_avatar_webp_quality`: calidad de la conversión de gif a webp. Se recomienda entre 75% y 100% (por defecto: 80%)

## Redimensionado

Los avatares animados se redimensionan a un cuadrado con libvips, que Discourse ya incluye, así que no hace falta instalar nada más. Las animaciones que no son cuadradas se recortan al centro, como los avatares estáticos, con libvips 8.19 o posterior. Las versiones anteriores dañan la animación al recortarla, así que ahí se estiran para encajar.

## Licencia

MIT (upstream: Civilized Discourse Construction Kit, Inc.). Modificaciones © 2026 Criptonautas. Consulta [LICENSE](LICENSE).

Nuestros agregados a este README están bajo [CC BY-NC-SA 4.0](CC-BY-NC-SA-4.0.txt); el texto del proyecto original conserva su licencia.
