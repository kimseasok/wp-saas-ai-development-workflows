<?php
/**
 * Supply the WordPress function boundary for the setup unit test.
 *
 * @package WpThemeFactory
 */

namespace WpThemeFactory\ThemeCore;

define( 'ABSPATH', __DIR__ );

function add_action( string $hook, string $callback, int $priority = 10 ): void {
	$GLOBALS['wptf_test_actions'][] = array( $hook, $callback, $priority );
}

/**
 * Record the theme support requested by the real setup function.
 *
 * @param string $feature WordPress feature name.
 */
function add_theme_support( string $feature ): void {
	$GLOBALS['wptf_test_theme_support'][] = $feature;
}

require __DIR__ . '/../../packages/theme-core/setup.php';
