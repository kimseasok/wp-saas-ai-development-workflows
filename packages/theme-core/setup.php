<?php
/**
 * Native block-theme setup compiled into a product namespace.
 *
 * @package WpThemeFactory
 */

namespace WpThemeFactory\ThemeCore;

defined( 'ABSPATH' ) || exit;

/**
 * Register theme setup during theme loading, before after_setup_theme runs.
 */
function register_theme_setup(): void {
	add_action( 'after_setup_theme', '\\' . __NAMESPACE__ . '\\enable_block_styles', 10 );
}

/**
 * Enable the core block stylesheet for standard block styles.
 */
function enable_block_styles(): void {
	add_theme_support( 'wp-block-styles' );
}
