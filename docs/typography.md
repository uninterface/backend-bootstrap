# Typography and fonts

## Native font stack

Import `@uninterface/backend/font.css` before `@uninterface/backend/style.css`
for the recommended setup. This selects installed fonts without adding font
assets or requests. The Bootstrap Reboot body stack starts with the Apple system faces, Segoe UI and Roboto. It continues through Helvetica Neue, Noto Sans, Liberation Sans, Arial, the generic sans-serif family and platform emoji fonts.

For explicitly tagged CJK text, the stack adds an installed regional Noto Sans
CJK face. It selects SC for Simplified Chinese, TC for Traditional Chinese,
HK for Hong Kong, JP for Japanese, and KR for Korean. Use a content `lang`
attribute, including on teleported surfaces whose language differs from the
document. The browser continues down the stack if the selected face is unavailable.

Set `--uninterface-font-family` to supply the application's full font priority
list. It takes precedence over the selected preset and can be scoped by language.

## Default font set

For the optional web font set, import `@uninterface/backend/font-cdn.css` for
CDN delivery or `@uninterface/backend/font-bundled.css` for local assets. If
upgrading an application that used `font.css` to load web fonts, switch that
import to `font-cdn.css` to keep CDN delivery.

Bootstrap’s supplied set uses **Geist Variable, then Inter Variable** with Noto Sans SC/TC
fallbacks. Both Latin families are supplied.

## Licenses and versions

- [geist license](font-licenses/geist.txt): `@fontsource-variable/geist` 5.3.0, SIL Open Font License 1.1.
- [inter license](font-licenses/inter.txt): `@fontsource-variable/inter` 5.3.0, SIL Open Font License 1.1.
- [noto-sans-sc license](font-licenses/noto-sans-sc.txt): `@fontsource-variable/noto-sans-sc` 5.3.1, SIL Open Font License 1.1.
- [noto-sans-tc license](font-licenses/noto-sans-tc.txt): `@fontsource-variable/noto-sans-tc` 5.3.1, SIL Open Font License 1.1.

<a id="setup-select-fonts-then-load-backend-styles"></a>
<a id="network-delivery"></a>
<a id="bundled-delivery"></a>
<a id="system-or-application-owned-fonts"></a>
<a id="language-weights-and-loading"></a>
<a id="verification-and-responsibility"></a>

## Font setup

See `docs/guides/typography.md` in the installed Core package for font
imports, network and bundled delivery, CSP, and application-owned fonts.
