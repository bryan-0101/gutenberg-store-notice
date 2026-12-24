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

1. Download the repository ZIP and extract the contents into `wp-content/plugins/gutenberg-store-notice`.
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

JavaScript syntax and JSON parsing were checked locally during development. WordPress installation and browser-based Gutenberg testing remain to be performed before claiming runtime compatibility.

Suggested manual test checklist:

- Insert the block and change both text fields and each style.
- Save, reload the editor and verify that the values persist and no block validation warning appears.
- Confirm that the published page matches the editor preview.
- Test long messages, narrow screens and keyboard navigation.
- Confirm that HTML-like input renders as text, not executable markup.

## Design notes

The block saves static HTML rather than using a shortcode or a front-end script. This keeps the content visible if the plugin is deactivated, though plugin-provided styling will no longer load. The three styles are deliberately limited to a fixed set of values. The heading and message supply meaning independently of color.

Reference: [WordPress Block Editor Handbook](https://developer.wordpress.org/block-editor/getting-started/fundamentals/registration-of-a-block/).
