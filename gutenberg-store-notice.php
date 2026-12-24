<?php
/**
 * Plugin Name: Gutenberg Store Notice
 * Description: A configurable store notice block for the WordPress block editor.
 * Version: 0.1.0
 * Requires at least: 6.3
 * Requires PHP: 7.4
 * Text Domain: gutenberg-store-notice
 */
defined( 'ABSPATH' ) || exit;

add_action( 'init', function () {
    register_block_type( __DIR__ );
} );
