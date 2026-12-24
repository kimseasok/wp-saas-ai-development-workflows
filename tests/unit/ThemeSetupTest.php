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
}
