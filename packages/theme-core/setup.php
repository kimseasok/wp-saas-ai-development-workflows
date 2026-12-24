<?php
/**
 * Native block-theme setup compiled into a product namespace.
 *
 * @package WpThemeFactory
 */

namespace WpThemeFactory\ThemeCore;

defined( 'ABSPATH' ) || exit;

/**
 * Enable the core block stylesheet for standard block styles.
 */
function enable_block_styles(): void {
	add_theme_support( 'wp-block-styles' );
}
