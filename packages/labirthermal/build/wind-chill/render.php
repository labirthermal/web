<?php
/**
 * @see https://github.com/WordPress/gutenberg/blob/trunk/docs/reference-guides/block-api/block-metadata.md#render
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit; // Exit if accessed directly.
}

 if ( !function_exists( "labirthermal_aat_value_exists" ) ) {
	function labirthermal_aat_value_exists( $value ) {
		return $value !== null;
	}
 }

 $labirthermal_t = $attributes["t"] ?? null;
 $labirthermal_v = $attributes["v"] ?? null;
 $labirthermal_ha = $attributes["ha"] ?? null;

?>

<div <?php
	// phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- WordPress escapes the attribute values.
	echo get_block_wrapper_attributes();
	?>>

		<apparent-temperature-aat
			locale="<?php echo esc_attr( get_locale() ); ?>"
			<?php if ( labirthermal_aat_value_exists( $labirthermal_t ) ) : ?>
				t="<?php echo esc_attr( $labirthermal_t ); ?>"
			<?php endif; ?>
			<?php if ( labirthermal_aat_value_exists( $labirthermal_v ) ) : ?>
				v="<?php echo esc_attr( $labirthermal_v ); ?>"
			<?php endif; ?>
			<?php if ( labirthermal_aat_value_exists( $labirthermal_ha ) ) : ?>
				ha="<?php echo esc_attr( $labirthermal_ha ); ?>"
			<?php endif; ?>
			vunits="<?php echo esc_attr( $attributes["vunits"] ); ?>"
			skin="<?php echo esc_attr( $attributes["skin"] ); ?>"
			lines="<?php echo esc_attr( $attributes["lines"] ); ?>"
			corners="<?php echo esc_attr( $attributes["corners"] ); ?>"
		></apparent-temperature-aat>

</div>


