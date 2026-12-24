# Gutenberg Store Notice

An AI-assisted personal portfolio and learning demo for WordPress block development. It is not a production client project.

A store editor can publish shipping updates, delivery information or promotional messages without changing theme files or writing HTML.

## Features

- Native Gutenberg block registered on the server with block.json (Block API v3).
- Labelled sidebar controls for the heading, message and three notice styles.
- Live editor preview and static HTML output, with no front-end JavaScript required.
- Shared editor and front-end styles, plain-text content and responsive wrapping.
- No external packages or build step; WordPress provides the editor dependencies.

## Installation

1. Download the repository ZIP and upload it via Plugins > Add Plugin > Upload Plugin, or extract it into `wp-content/plugins/gutenberg-store-notice`.
2. Activate **Gutenberg Store Notice** in Plugins (WordPress 6.3+, PHP 7.4+).
3. Open a page or post in the block editor and insert **Store Notice**.
4. Edit its heading, message and style in the block sidebar.
5. Save and preview the page.

## Files

- `gutenberg-store-notice.php`: plugin bootstrap and block registration.
- `block.json`: server-side metadata and attribute schema.
- `editor.js`: editor controls and saved semantic markup.
- `editor.asset.php`: WordPress script dependencies.
- `style.css`: shared presentation and three semantic styles.

## Validation

JavaScript syntax and JSON parsing were checked locally during development. Manual browser-based testing on a WP Engine test installation running WordPress 7.2 was completed on December 24, 2026, using the repository ZIP at commit `8158e86`.

- [x] Installed and activated successfully using the WordPress plugin uploader.
- [x] Found and inserted the custom block in Gutenberg; edited both text fields.
- [x] Verified the default Information style and switched to Success and Warning; the editor applied the matching style classes.
- [x] Saved a draft and reloaded the editor; the text and Warning style persisted with no visible block validation warning.
- [x] Verified the draft front-end preview, semantic HTML, and applied Warning styling.
- [x] Checked text wrapping in Gutenberg's 479px mobile viewport; no horizontal overflow in the notice.
- [x] Confirmed HTML-like input was escaped and displayed as literal text in the saved front-end markup.

Scope: this is a manual smoke test on one installation, not a comprehensive compatibility or accessibility audit. Full keyboard navigation, additional browser/device sizes, other WordPress/PHP versions and published-page testing remain unverified.

## Design notes

The block saves static HTML rather than using a shortcode or a front-end script. This keeps the content visible if the plugin is deactivated, though plugin-provided styling will no longer load. The three styles are deliberately limited to a fixed set of values. The heading and message supply meaning independently of color.

Reference: [WordPress Block Editor Handbook](https://developer.wordpress.org/block-editor/getting-started/fundamentals/registration-of-a-block/).
