<?php
/**
 * Save or verify native design state in the disposable upgrade fixture.
 *
 * @package WpThemeFactory
 */

$run_id = get_option( 'wptf_test_run_id' );
if ( ! defined( 'WP_CLI' ) || ! is_string( $run_id ) || ! preg_match( '/^wptf-test-[a-z0-9]{8}$/D', $run_id ) || ! str_starts_with( home_url(), 'http://127.0.0.1:' ) || 'starter' !== get_stylesheet() ) {
	WP_CLI::error( 'Expected an initialized, disposable starter site.' );
}

wp_set_current_user( get_user_by( 'login', 'wptf-admin' )->ID );
$route          = '/wp/v2/global-styles/' . WP_Theme_JSON_Resolver::get_user_global_styles_post_id();
$content        = '<!-- wp:paragraph {"textColor":"accent"} --><p class="has-accent-color has-text-color">Preset upgrade fixture</p><!-- /wp:paragraph -->';
$fixture_action = $args[0] ?? '';
if ( 'prepare' === $fixture_action ) {
	$created_fixture = wp_insert_post(
		array(
			'post_type'    => 'page',
			'post_name'    => 'wptf-design-upgrade',
			'post_title'   => 'Design upgrade fixture',
			'post_status'  => 'publish',
			'post_content' => $content,
		),
		true
	);
	if ( is_wp_error( $created_fixture ) || ! $created_fixture ) {
		WP_CLI::error( 'Could not create the preset-bearing fixture.' );
	}
	$request = new WP_REST_Request( 'POST', $route );
	$request->set_param( 'styles', array( 'color' => array( 'background' => '#d8ece5' ) ) );
	$saved = rest_do_request( $request );
	if ( 200 !== $saved->get_status() ) {
		WP_CLI::error( 'Native Global Styles save failed.' );
	}
} elseif ( 'verify' !== $fixture_action ) {
	WP_CLI::error( 'Expected prepare or verify.' );
}

$response         = rest_do_request( new WP_REST_Request( 'GET', $route ) );
$fixture_page     = get_page_by_path( 'wptf-design-upgrade' );
$stored_content   = $fixture_page ? $fixture_page->post_content : '';
$expected_content = 'verify' === $fixture_action
	? str_starts_with( $stored_content, $content )
	: $content === $stored_content;
if ( 200 !== $response->get_status() || '#d8ece5' !== ( $response->get_data()['styles']['color']['background'] ?? null ) || '#d8ece5' !== ( wp_get_global_styles( array( 'color', 'background' ) ) ) || ! $expected_content ) {
	WP_CLI::error( 'Saved Global Styles or preset-bearing content did not persist.' );
}
WP_CLI::success( 'Native Global Styles and preset-bearing post content verified.' );
