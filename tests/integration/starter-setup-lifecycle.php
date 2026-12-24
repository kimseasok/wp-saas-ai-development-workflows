<?php
/**
 * Exercise the installed entry point with WordPress's hook implementation.
 * Run in the disposable WordPress container from its document root.
 *
 * @package WpThemeFactory
 */

define( 'ABSPATH', getcwd() . '/' );
require ABSPATH . 'wp-includes/plugin.php';

/** Record the support requested by the installed callback. */
function add_theme_support( string $feature ): void {
	$GLOBALS['wptf_lifecycle_support'][] = $feature;
}

$GLOBALS['wptf_lifecycle_support'] = array();
require ABSPATH . 'wp-content/themes/starter/functions.php';
\WpThemeFactory\Starter\register_theme_setup();

$callback = '\WpThemeFactory\Starter\enable_block_styles';
if ( did_action( 'after_setup_theme' ) || 10 !== has_action( 'after_setup_theme', $callback ) || ! is_callable( $callback ) || array() !== $GLOBALS['wptf_lifecycle_support'] ) {
	fwrite( STDERR, "FAILED: starter must register its callable at priority 10 before setup runs.\n" );
	exit( 1 );
}

do_action( 'after_setup_theme' );
if ( array( 'wp-block-styles' ) !== $GLOBALS['wptf_lifecycle_support'] ) {
	fwrite( STDERR, "FAILED: repeated registration must request block styles exactly once.\n" );
	exit( 1 );
}

fwrite( STDOUT, "PASSED: repeated starter registration dispatches one callback through WordPress's real hook API.\n" );
