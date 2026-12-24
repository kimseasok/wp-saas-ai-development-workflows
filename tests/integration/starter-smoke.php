<?php
/**
 * Verify the active starter and insert a synthetic fixture on disposable WordPress.
 *
 * Run using WP-CLI eval-file after installing the exact ZIP.
 */

if ( ! wp_is_block_theme() || 'starter' !== get_stylesheet() || ! current_theme_supports( 'wp-block-styles' ) ) {
	throw new RuntimeException( 'The starter block theme or its Theme Core setup is inactive.' );
}

$pattern = WP_Block_Patterns_Registry::get_instance()->get_registered( 'starter/intro' );
if ( 'Introduction' !== ( $pattern['title'] ?? '' ) || ! is_string( $pattern['content'] ?? null ) ) {
	throw new RuntimeException( 'The intro pattern is not registered.' );
}
$blocks = array_values(
	array_filter( parse_blocks( $pattern['content'] ), static fn( $block ) => null !== $block['blockName'] )
);
if ( 'core/group' !== ( $blocks[0]['blockName'] ?? null ) || array_column( $blocks[0]['innerBlocks'], 'blockName' ) !== array( 'core/heading', 'core/paragraph' ) ) {
	throw new RuntimeException( 'The intro pattern does not parse into the expected core blocks.' );
}

$fixture = get_posts(
	array(
		'name'        => 'wptf-phase01-fixture',
		'post_type'   => 'post',
		'post_status' => 'publish',
		'numberposts' => 1,
		'fields'      => 'ids',
	)
);
if ( ! $fixture ) {
	$result = wp_insert_post(
		array(
			'post_name'    => 'wptf-phase01-fixture',
			'post_title'   => 'Starter fixture',
			'post_content' => $pattern['content'],
			'post_status'  => 'publish',
		),
		true
	);
	if ( is_wp_error( $result ) ) {
		throw new RuntimeException( 'Could not save the introductory pattern fixture.' );
	}
} elseif ( get_post_field( 'post_content', $fixture[0] ) !== $pattern['content'] ) {
	throw new RuntimeException( 'The existing smoke fixture differs from the active pattern.' );
}

echo 'PASSED: starter activation, Theme Core setup, and pattern parsing and insertion', PHP_EOL;
