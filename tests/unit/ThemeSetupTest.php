<?php
/**
 * Test the setup code bundled into the starter.
 *
 * @package WpThemeFactory
 */

use PHPUnit\Framework\TestCase;

final class ThemeSetupTest extends TestCase {
	public function test_requests_native_block_styles(): void {
		$GLOBALS['wptf_test_theme_support'] = array();
		\WpThemeFactory\ThemeCore\enable_block_styles();
		self::assertSame( array( 'wp-block-styles' ), $GLOBALS['wptf_test_theme_support'] );
		unset( $GLOBALS['wptf_test_theme_support'] );
	}

	public function test_requests_same_native_hook_registration_on_repeated_calls(): void {
		$GLOBALS['wptf_test_actions'] = array();
		try {
			\WpThemeFactory\ThemeCore\register_theme_setup();
			\WpThemeFactory\ThemeCore\register_theme_setup();
			$registration = array( 'after_setup_theme', '\\WpThemeFactory\\ThemeCore\\enable_block_styles', 10 );
			self::assertSame( array( $registration, $registration ), $GLOBALS['wptf_test_actions'] );
			self::assertIsCallable( $registration[1] );
		} finally {
			unset( $GLOBALS['wptf_test_actions'] );
		}
	}
}
