<?php
/**
 * Run read-only starter checks against the disposable WordPress database.
 *
 * @package WpThemeFactory
 */

if ( ! defined( 'WP_CLI' ) || ! WP_CLI ) {
	exit;
}

$run_id = get_option( 'wptf_test_run_id' );
if ( ! is_string( $run_id ) || ! preg_match( '/^wptf-test-[a-z0-9]{8}$/D', $run_id ) || ! str_starts_with( home_url(), 'http://127.0.0.1:' ) ) {
	WP_CLI::error( 'Expected an initialized disposable test site.' );
}

$check = static function ( bool $passed, string $message ): void {
	if ( ! $passed ) {
		WP_CLI::error( $message );
	}
	WP_CLI::log( 'PASSED: ' . $message );
};

$theme = wp_get_theme();
$check( 'starter' === get_stylesheet() && wp_is_block_theme(), 'The installed and active theme is the starter block theme.' );
$check( 'Starter' === $theme->get( 'Name' ) && 'starter' === $theme->get( 'TextDomain' ) && '0.1.0' === $theme->get( 'Version' ), 'The starter metadata matches the candidate.' );
foreach ( array( 'index', 'front-page', 'home', 'page', 'single', 'archive', 'search', '404' ) as $slug ) {
	$template = get_block_template( 'starter//' . $slug );
	$check( $template instanceof WP_Block_Template && has_block( 'core/template-part', $template->content ), 'Template loads with shared parts: ' . $slug );
}
foreach ( array( 'header', 'footer' ) as $slug ) {
	$check( get_block_template( 'starter//' . $slug, 'wp_template_part' ) instanceof WP_Block_Template, 'Shared part loads: ' . $slug );
}
$registry     = WP_Block_Patterns_Registry::get_instance();
$expect_intro = '0' !== ( $args[0] ?? '1' );
$check( $expect_intro === $registry->is_registered( 'starter/intro' ), 'Introduction registration matches the v1 composition.' );
$public_patterns = array( 'hero', 'feature-grid', 'call-to-action' );
if ( $expect_intro ) {
	$public_patterns[] = 'intro';
}
foreach ( $public_patterns as $slug ) {
	$pattern = $registry->get_registered( 'starter/' . $slug );
	$check( is_array( $pattern ) && false !== ( $pattern['inserter'] ?? true ) && has_block( 'core/group', $pattern['content'] ), 'Pattern registers as native inserter markup: ' . $slug );
}
$not_found = $registry->get_registered( 'starter/not-found' );
$check( is_array( $not_found ) && false === ( $not_found['inserter'] ?? null ) && has_block( 'core/search', $not_found['content'] ), 'The 404 pattern is registered with native search and hidden from the inserter.' );
$styles = wp_get_global_styles();
$check( isset( $styles['color']['background'] ) && count( WP_Theme_JSON_Resolver::get_style_variations() ) > 0, 'Global Styles and theme variation load.' );
$check( current_theme_supports( 'wp-block-styles' ) && wp_style_is( 'wp-block-library', 'registered' ), 'Native block asset and theme support are available.' );
$check( 10 === has_action( 'after_setup_theme', '\\WpThemeFactory\\Starter\\enable_block_styles' ), 'Starter registers the existing block style callback at priority 10.' );
$check( array() === get_option( 'active_plugins' ), 'The starter operates without a companion plugin.' );
$check( get_user_by( 'login', 'wptf-admin' ) instanceof WP_User, 'The seeded local administrator is available after repeated initialization.' );
foreach ( array( 'wptf-home', 'wptf-about', 'wptf-contact', 'wptf-blog', 'wptf-post-one', 'wptf-post-two' ) as $slug ) {
	$matches = get_posts(
		array(
			'name'           => $slug,
			'post_type'      => array( 'page', 'post' ),
			'posts_per_page' => -1,
		)
	);
	$check( 1 === count( $matches ), 'Only one seeded fixture exists: ' . $slug );
}
