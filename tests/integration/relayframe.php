<?php
/**
 * Exercise Relayframe in the isolated exact-ZIP verifier.
 *
 * @package WpThemeFactory
 */

$run_id = get_option( 'wptf_test_run_id' );
if ( ! defined( 'WP_CLI' ) || ! is_string( $run_id ) || ! preg_match( '/^wptf-test-[a-z0-9]{8}$/D', $run_id ) || ! str_starts_with( home_url(), 'http://127.0.0.1:' ) || 'relayframe-saas' !== get_stylesheet() ) {
	WP_CLI::error( 'Expected an initialized disposable Relayframe site.' );
}

$check   = static function ( $condition, string $message ): void {
	if ( ! $condition ) {
		WP_CLI::error( $message );
	}
	WP_CLI::log( 'PASSED: ' . $message );
};
$pattern = static function ( string $slug ): string {
	$entry = WP_Block_Patterns_Registry::get_instance()->get_registered( 'relayframe-saas/' . $slug );
	if ( ! $entry ) {
		WP_CLI::error( 'Missing pattern: ' . $slug );
	}
	return $entry['content'];
};
$publish = static function ( string $slug, string $fixture_title, string $content, string $type = 'page', array $meta = array() ): int {
	$entity_id = wp_insert_post(
		array(
			'post_name'    => $slug,
			'post_title'   => $fixture_title,
			'post_type'    => $type,
			'post_status'  => 'publish',
			'post_content' => wp_slash( $content ),
			'meta_input'   => $meta,
		),
		true
	);
	if ( is_wp_error( $entity_id ) || ! $entity_id ) {
		WP_CLI::error( 'Could not publish the fixture: ' . $slug );
	}
	return $entity_id;
};
wp_set_current_user( get_user_by( 'login', 'wptf-admin' )->ID );
$fixture_action = $args[0] ?? '';

if ( 'seed' === $fixture_action ) {
	$front = 0;
	foreach ( array(
		'enterprise' => 'Enterprise SaaS',
		'ai'         => 'AI startup',
		'agency'     => 'Technology agency',
	) as $slug => $fixture_title ) {
		$entity_id = $publish( $slug, $fixture_title, $pattern( 'home-' . $slug ), 'page', array( '_wp_page_template' => 'landing' ) );
		if ( 'enterprise' === $slug ) {
			$front = $entity_id;
		}
	}
	$publish( 'features', 'Features', $pattern( 'benefits' ) . $pattern( 'integration-grid' ) );
	$publish( 'pricing', 'Pricing', $pattern( 'pricing-plans' ) . $pattern( 'faq-disclosures' ) );
	$publish( 'about', 'About', $pattern( 'intro' ) . $pattern( 'project-teasers' ) );
	$publish( 'contact', 'Contact', '<!-- wp:paragraph --><p>Use your usual contact channel to discuss the next project. Replace this example in the editor.</p><!-- /wp:paragraph -->' . $pattern( 'conversion-cta' ) );
	$publish( 'faq', 'FAQ', $pattern( 'faq-disclosures' ) );
	$blog         = $publish( 'blog', 'Journal', '' );
	$fixture_post = $publish( 'launch-notes', 'Launch notes for your pilot', '<!-- wp:paragraph --><p>Plan the rollout with a small group first.</p><!-- /wp:paragraph -->', 'post' );
	$fixture_term = wp_insert_term( 'Updates', 'category', array( 'slug' => 'updates' ) );
	$check( ! is_wp_error( $fixture_term ), 'Created a native blog category.' );
	$check( ! is_wp_error( wp_set_post_categories( $fixture_post, array( $fixture_term['term_id'] ) ) ), 'Assigned a native post to its archive.' );
	$earlier_post = $publish( 'earlier-entry', 'Earlier archive entry', '<!-- wp:paragraph --><p>Notes from an earlier planning cycle.</p><!-- /wp:paragraph -->', 'post' );
	$updated      = wp_update_post(
		array(
			'ID'        => $earlier_post,
			'post_date' => '2025-01-02 12:00:00',
		),
		true
	);
	$check( ! is_wp_error( $updated ) && ! is_wp_error( wp_set_post_categories( $earlier_post, array( $fixture_term['term_id'] ) ) ), 'Prepared an earlier entry for native archive pagination.' );
	update_option( 'posts_per_page', 1 );
	$fixture_navigation = '';
	foreach ( array(
		'features' => 'Features',
		'pricing'  => 'Pricing',
		'blog'     => 'Journal',
		'contact'  => 'Contact',
	) as $fixture_route => $caption ) {
		$attributes          = wp_json_encode(
			array(
				'label' => $caption,
				'url'   => home_url( '/' . $fixture_route . '/' ),
				'kind'  => 'custom',
			),
			JSON_UNESCAPED_SLASHES
		);
		$fixture_navigation .= '<!-- wp:navigation-link ' . $attributes . ' /-->';
	}
	$publish( 'product-main-menu', 'Product navigation', $fixture_navigation, 'wp_navigation' );
	update_option( 'blogdescription', 'Product operations for software teams' );
	update_option( 'show_on_front', 'page' );
	update_option( 'page_on_front', $front );
	update_option( 'page_for_posts', $blog );
	exit;
}

if ( 'inspect' === $fixture_action ) {
	$theme = wp_get_theme();
	$check( wp_is_block_theme() && 'Relayframe SaaS' === $theme->get( 'Name' ) && '0.1.0' === $theme->get( 'Version' ) && 'relayframe-saas' === $theme->get( 'TextDomain' ), 'Relayframe identity, activation and block theme verified.' );
	$check( current_theme_supports( 'wp-block-styles' ) && 10 === has_action( 'after_setup_theme', '\WpThemeFactory\RelayframeSaas\enable_block_styles' ), 'Product Theme Core callback registered at priority 10.' );
	WpThemeFactory\RelayframeSaas\register_theme_setup();
	$check( 10 === has_action( 'after_setup_theme', '\WpThemeFactory\RelayframeSaas\enable_block_styles' ), 'Product callback registration remains stable when repeated.' );
	$check( ! wp_get_mu_plugins() && ! get_option( 'active_plugins' ) && ! WP_Block_Type_Registry::get_instance()->is_registered( 'relayframe-saas/product' ), 'No optional runtime plugins or custom product block.' );

	$native_patterns = array_filter(
		WP_Block_Patterns_Registry::get_instance()->get_all_registered(),
		static fn( $entry ) => str_starts_with( $entry['name'], 'relayframe-saas/' )
	);
	$public_patterns = array_filter( $native_patterns, static fn( $entry ) => false !== ( $entry['inserter'] ?? true ) );
	$check( 14 === count( $native_patterns ) && 13 === count( $public_patterns ) && has_block( 'core/search', $pattern( 'not-found' ) ), 'Thirteen public patterns and one hidden search recovery registered.' );
	foreach ( $native_patterns as $entry ) {
		$check( has_blocks( $entry['content'] ), 'Native block markup present in ' . $entry['name'] . '.' );
	}
	foreach ( array( 'index', 'home', 'page', 'single', 'archive', 'search', '404', 'landing' ) as $slug ) {
		$check( get_block_template( 'relayframe-saas//' . $slug ) instanceof WP_Block_Template, 'Template loaded: ' . $slug . '.' );
	}
	foreach ( array( 'header', 'footer' ) as $slug ) {
		$check( get_block_template( 'relayframe-saas//' . $slug, 'wp_template_part' ) instanceof WP_Block_Template, 'Template part loaded: ' . $slug . '.' );
	}
	foreach ( array( 'section', 'cluster' ) as $slug ) {
		$check( str_contains( wp_get_global_stylesheet(), '--wp--preset--spacing--' . $slug ), 'Native spacing preset registered: ' . $slug . '.' );
	}
	$variations = array_column( WP_Theme_JSON_Resolver::get_style_variations(), 'title' );
	$check( in_array( 'Modern Dark', $variations, true ) && in_array( 'Alternative Brand', $variations, true ), 'Native dark and alternative palettes discovered.' );
	$check( 'landing' === get_page_template_slug( (int) get_option( 'page_on_front' ) ) && get_option( 'page_for_posts' ), 'Native static front page and posts page settings verified.' );
	exit;
}

$styles_route = '/wp/v2/global-styles/' . WP_Theme_JSON_Resolver::get_user_global_styles_post_id();
if ( 'prepare' === $fixture_action ) {
	$fixture_post_id = $publish(
		'retained',
		'Retained editing fixture',
		$pattern( 'intro' ) . $pattern( 'hero-dashboard' ) . '<!-- wp:paragraph {"textColor":"accent"} --><p class="has-accent-color has-text-color">Preserved preset-bearing copy</p><!-- /wp:paragraph -->'
	);
	$navigation      = $publish(
		'relayframe-fixture-nav',
		'Retained navigation',
		'<!-- wp:navigation-link {"label":"Saved features link","url":"/features/","kind":"custom"} /-->',
		'wp_navigation'
	);
	$request         = new WP_REST_Request( 'POST', $styles_route );
	$request->set_param( 'styles', array( 'color' => array( 'background' => '#eef5ff' ) ) );
	$check( 200 === rest_do_request( $request )->get_status(), 'Saved native Global Styles on the initial artifact.' );

	foreach ( array(
		array( 'wp_template', 'templates', 'page' ),
		array( 'wp_template_part', 'template-parts', 'header' ),
		array( 'wp_template_part', 'template-parts', 'footer' ),
	) as list( $kind, $collection, $slug ) ) {
		$identity = 'relayframe-saas//' . $slug;
		$entity   = get_block_template( $identity, $kind );
		$marker   = '<!-- wp:paragraph --><p>Saved Relayframe ' . esc_html( $slug ) . ' marker</p><!-- /wp:paragraph -->';
		if ( 'header' === $slug ) {
			$content = preg_replace( '/<!-- wp:navigation .*? \/-->/', '<!-- wp:navigation {"ref":' . $navigation . '} /-->', $entity->content ) . $marker;
		} elseif ( 'page' === $slug ) {
			$content = str_replace( '</main>', $marker . '</main>', $entity->content );
		} else {
			$content = $entity->content . $marker;
		}
		$request = new WP_REST_Request( 'POST', '/wp/v2/' . $collection . '/' . $identity );
		$request->set_param( 'content', $content );
		$check( 200 === rest_do_request( $request )->get_status(), 'Saved native ' . $slug . ' customization on the initial artifact.' );
	}
	update_option( 'wptf_relayframe_saved_ids', array( $fixture_post_id, $navigation ), false );
} elseif ( 'verify' !== $fixture_action ) {
	WP_CLI::error( 'Expected seed, inspect, prepare or verify.' );
}

$ids      = get_option( 'wptf_relayframe_saved_ids' );
$snapshot = array();
foreach ( $ids as $entity_id ) {
	$snapshot[ $entity_id ] = hash( 'sha256', get_post( $entity_id )->post_content );
}
foreach ( array(
	array( 'wp_template', 'page' ),
	array( 'wp_template_part', 'header' ),
	array( 'wp_template_part', 'footer' ),
) as list( $kind, $slug ) ) {
	$entity = get_block_template( 'relayframe-saas//' . $slug, $kind );
	$check( 'custom' === $entity->source && str_contains( $entity->content, 'Saved Relayframe ' . $slug . ' marker' ), 'Found the customized ' . $slug . ' entity.' );
	$snapshot[ $slug ] = array( $entity->id, $entity->wp_id, hash( 'sha256', $entity->content ) );
}
$styles = rest_do_request( new WP_REST_Request( 'GET', $styles_route ) );
$check( 200 === $styles->get_status() && '#eef5ff' === wp_get_global_styles( array( 'color', 'background' ) ), 'Global Styles background is available in the frontend projection.' );
$snapshot['styles'] = $styles->get_data()['styles'];
if ( 'prepare' === $fixture_action ) {
	update_option( 'wptf_relayframe_snapshot', $snapshot, false );
	$check( '0.0.9' === wp_get_theme()->get( 'Version' ) && str_contains( $pattern( 'hero-dashboard' ), 'Previous pilot headline' ), 'Initial test artifact version and default copy verified.' );
} else {
	$check( '0.1.0' === wp_get_theme()->get( 'Version' ) && str_contains( $pattern( 'hero-dashboard' ), 'Keep complex launches on track.' ), 'Replacement artifact version and new default copy verified.' );
	$check( get_option( 'wptf_relayframe_snapshot' ) === $snapshot, 'Same-slug upgrade preserved saved content, preset, navigation, styles, template and part identities.' );
}
