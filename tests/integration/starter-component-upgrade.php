<?php
/**
 * Save and inspect component customizations in the disposable upgrade site.
 *
 * @package WpThemeFactory
 */

$run_id = get_option( 'wptf_test_run_id' );
if ( ! defined( 'WP_CLI' ) || ! WP_CLI || ! is_string( $run_id ) || ! preg_match( '/^wptf-test-[a-z0-9]{8}$/D', $run_id ) || ! str_starts_with( home_url(), 'http://127.0.0.1:' ) || 'starter' !== get_stylesheet() ) {
	WP_CLI::error( 'Expected a disposable starter site.' );
}

$fixture_action = $args[0] ?? '';
if ( ! in_array( $fixture_action, array( 'prepare', 'verify' ), true ) ) {
	WP_CLI::error( 'Expected prepare or verify.' );
}
wp_set_current_user( get_user_by( 'login', 'wptf-admin' )->ID );

$fixture_page = get_page_by_path( 'wptf-design-upgrade' );
if ( ! $fixture_page ) {
	WP_CLI::error( 'Expected an initialized design upgrade fixture.' );
}
if ( 'prepare' === $fixture_action ) {
	$pattern = WP_Block_Patterns_Registry::get_instance()->get_registered( 'starter/hero' );
	if ( ! $pattern || ! has_block( 'core/heading', $pattern['content'] ) ) {
		WP_CLI::error( 'Expected the native starter hero.' );
	}
	$updated = wp_update_post(
		array(
			'ID'           => $fixture_page->ID,
			'post_content' => $fixture_page->post_content . "\n" . str_replace( 'Build your next page', 'Saved pattern-derived upgrade heading', $pattern['content'] ),
		),
		true
	);
	if ( is_wp_error( $updated ) || ! $updated ) {
		WP_CLI::error( 'Could not save the pattern-derived fixture.' );
	}
}
$saved_content = get_post( $fixture_page->ID )->post_content;
if ( ! str_contains( $saved_content, 'Saved pattern-derived upgrade heading' ) ) {
	WP_CLI::error( 'Pattern-derived content did not persist.' );
}
$snapshot = array(
	'post' => array(
		'id'             => $fixture_page->ID,
		'content_sha256' => hash( 'sha256', $saved_content ),
	),
);

foreach (
	array(
		'wp_template'      => array( 'templates', 'page', 'Saved upgrade page template' ),
		'wp_template_part' => array( 'template-parts', 'header', 'Saved upgrade header part' ),
	) as $kind => list( $collection, $slug, $label )
) {
	$identity = 'starter//' . $slug;
	$entity   = get_block_template( $identity, $kind );
	if ( ! $entity ) {
		WP_CLI::error( 'Missing native component ' . $identity );
	}
	if ( 'prepare' === $fixture_action ) {
		$marker  = '<!-- wp:paragraph --><p>' . esc_html( $label ) . '</p><!-- /wp:paragraph -->';
		$content = 'wp_template' === $kind ? str_replace( '</main>', $marker . '</main>', $entity->content ) : $entity->content . "\n" . $marker;
		$request = new WP_REST_Request( 'POST', '/wp/v2/' . $collection . '/' . $identity );
		$request->set_param( 'content', $content );
		$result = rest_do_request( $request );
		if ( 200 !== $result->get_status() ) {
			WP_CLI::error( 'Native component save failed for ' . $identity );
		}
		$entity = get_block_template( $identity, $kind );
	}
	if ( 'custom' !== $entity->source || ! str_contains( $entity->content, $label ) ) {
		WP_CLI::error( 'Saved native component did not persist for ' . $identity );
	}
	$snapshot[ $kind ] = array(
		'id'             => $entity->id,
		'wp_id'          => $entity->wp_id,
		'content_sha256' => hash( 'sha256', $entity->content ),
	);
}
if ( 'prepare' === $fixture_action ) {
	update_option( 'wptf_component_upgrade_snapshot', $snapshot, false );
} elseif ( get_option( 'wptf_component_upgrade_snapshot' ) !== $snapshot ) {
	WP_CLI::error( 'Saved component identity or content changed during replacement.' );
}
WP_CLI::success( 'Saved native template, part and pattern-derived upgrade fixtures verified.' );
