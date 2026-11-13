<?php
/**
 * Plugin Name:       LabIR Edu - Display thermal images
 * Description:       A block for displaying IR camera recordings as interactive analysis apps.
 * Requires at least: 6.6
 * Requires PHP:      7.2
 * Version:           1.3.5
 * Author:            Jan Jáchim, New Technologies Research Center, University of West Bohemia in Pilsen
 * License:           GPL-2.0-or-later
 * License URI:       https://www.gnu.org/licenses/gpl-2.0.html
 * Text Domain:       thermal-display
 * Domain Path:       /languages
 *
 * @package ThermalDisplay
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit; // Exit if accessed directly.
}

require( __DIR__ . '/lib/dependencies.php' );
require( __DIR__ . '/lib/uploads.php' );
require( __DIR__ . '/lib/wall/entry.php' );

/**
 * Load the textdomain for frontend and backend
 */
add_action( 'init', 'wpdocs_load_textdomain' );
function wpdocs_load_textdomain() {
	load_plugin_textdomain( 'thermal-display', false, dirname( plugin_basename( __FILE__ ) ) . '/languages' ); 
}

/**
 * Load the textdomain for wordpress.org
 */
function thermal_display_i18n_textdomain( $mofile, $domain ) {
	if ( 'thermal-display' === $domain && false !== strpos( $mofile, WP_LANG_DIR . '/plugins/' ) ) {
		$locale = apply_filters( 'plugin_locale', determine_locale(), $domain );
		$mofile = WP_PLUGIN_DIR . '/' . dirname( plugin_basename( __FILE__ ) ) . '/languages/' . $domain . '-' . $locale . '.mo';
	}
	return $mofile;
}
add_filter( 'load_textdomain_mofile', 'thermal_display_i18n_textdomain', 10, 2 );


/**
 * Register block categories
 */
add_filter( 'block_categories_all' , function( $categories ) {

    // Adding a new category.
	$categories[] = array(
		'slug'  => 'thermal',
		'title' => 'Thermal display'
	);

	return $categories;
} );


/**
 * Registers the block using the metadata loaded from the `block.json` file.
 * Behind the scenes, it registers also all assets so they can be enqueued
 * through the block editor in the corresponding context.
 *
 * @see https://developer.wordpress.org/reference/functions/register_block_type/
 */
function thermal_display_init_blocks() {
	register_block_type( __DIR__ . '/build/wind-chill' );
	register_block_type( __DIR__ . '/build/app' );
	register_block_type( __DIR__ . '/build/group' );
	register_block_type( __DIR__ . '/build/dropin' );
}
add_action( 'init', 'thermal_display_init_blocks' );



add_action( 'enqueue_block_editor_assets', function() {
    wp_enqueue_style( 'dashicons' );
});
