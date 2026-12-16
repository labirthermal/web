<?php
/**
 * @see https://github.com/WordPress/gutenberg/blob/trunk/docs/reference-guides/block-api/block-metadata.md#render
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit; // Exit if accessed directly.
}
?>


<div <?php
	// phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- WordPress escapes the attribute values.
	echo get_block_wrapper_attributes();
	?>>
	<thermal-dropin-app
		locale="<?php echo esc_attr( get_locale() ); ?>"
		palette="<?php echo esc_attr( $attributes['palette'] ?? 'iron' ); ?>"
		unit="<?php echo esc_attr( $attributes['unit'] ?? 'C' ); ?>"
		opacity="<?php echo esc_attr( $attributes['opacity'] ?? 1 ); ?>"
		tool="<?php echo esc_attr( $attributes['tool'] ?? 'inspect' ); ?>"
		skin="<?php echo esc_attr( $attributes['skin'] ?? 'default' ); ?>"
		lines="<?php echo esc_attr( $attributes['lines'] ?? 'default' ); ?>"
		corners="<?php echo esc_attr( $attributes['corners'] ?? 'default' ); ?>"
		<?php if ( isset( $attributes['label'] ) && $attributes['label'] !== '' ) : ?>
			label="<?php echo esc_attr( $attributes['label'] ); ?>"
		<?php endif; ?>
		<?php if ( ! empty( $attributes['advancedpalettes'] ) ) : ?>
			advanced-palettes
		<?php endif; ?>
		<?php if ( ! empty( $attributes['autohighlight'] ) ) : ?>
			autohighlight
		<?php endif; ?>
		<?php if ( ! empty( $attributes['smooththermograms'] ) ) : ?>
			smooth-thermograms
		<?php endif; ?>
		<?php if ( ! empty( $attributes['smoothgraph'] ) ) : ?>
			smooth-graph
		<?php endif; ?>
	></thermal-dropin-app>
</div>
