<?php
/**
 * Create starter fixtures through WP-CLI without overwriting existing content.
 *
 * @package WpThemeFactory
 */

if ( ! defined( 'WP_CLI' ) || ! WP_CLI ) {
	exit;
}

$fixtures = array(
	'wptf-home'     => array( 'page', 'Starter home', 'Welcome to the starter site.' ),
	'wptf-about'    => array( 'page', 'Starter about', 'About the starter project.' ),
	'wptf-contact'  => array( 'page', 'Starter contact', 'Contact information for this demonstration.' ),
	'wptf-blog'     => array( 'page', 'Starter blog', '' ),
	'wptf-post-one' => array( 'post', 'Starter post one', 'The first sample article.' ),
	'wptf-post-two' => array( 'post', 'Starter post two', 'The second sample article.' ),
);

$category = get_term_by( 'slug', 'wptf-news', 'category' );
if ( ! $category ) {
	$created = wp_insert_term( 'Starter news', 'category', array( 'slug' => 'wptf-news' ) );
	if ( is_wp_error( $created ) ) {
		WP_CLI::error( $created->get_error_message() );
	}
	$category_id = $created['term_id'];
} else {
	$category_id = $category->term_id;
}

$ids = array();
foreach ( $fixtures as $slug => list( $fixture_type, $fixture_title, $content ) ) {
	$existing = get_page_by_path( $slug, 'OBJECT', $fixture_type );
	if ( $existing ) {
		$ids[ $slug ] = $existing->ID;
		continue;
	}
	$fixture_data = array(
		'post_name'    => $slug,
		'post_type'    => $fixture_type,
		'post_status'  => 'publish',
		'post_title'   => $fixture_title,
		'post_content' => $content ? '<!-- wp:paragraph --><p>' . esc_html( $content ) . '</p><!-- /wp:paragraph -->' : '',
	);
	if ( 'post' === $fixture_type ) {
		$fixture_data['post_category'] = array( $category_id );
	}
	$fixture_id = wp_insert_post( $fixture_data, true );
	if ( is_wp_error( $fixture_id ) ) {
		WP_CLI::error( $fixture_id->get_error_message() );
	}
	$ids[ $slug ] = $fixture_id;
}

if ( get_option( 'wptf_managed_site' ) && ! get_option( 'wptf_seed_configured' ) ) {
	if ( 'posts' === get_option( 'show_on_front' ) && ! get_option( 'page_on_front' ) && ! get_option( 'page_for_posts' ) ) {
		update_option( 'page_on_front', $ids['wptf-home'] );
		update_option( 'page_for_posts', $ids['wptf-blog'] );
		update_option( 'show_on_front', 'page' );
	}
	add_option( 'wptf_seed_configured', 1 );
}

WP_CLI::success( 'Starter fixtures are present.' );
