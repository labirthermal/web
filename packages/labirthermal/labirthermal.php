<?php
/**
 * Plugin Name:       LabIR Thermal - IR Files
 * Description:       Collection of blocks displaying various formats of IR images and recordings in interactive editors.
 * Requires at least: 6.6
 * Requires PHP:      7.2
 * Version:           1.3.5
 * Author:            Jan Jáchim, University of West Bohemia in Pilsen
 * License:           GPL-2.0-or-later
 * License URI:       https://www.gnu.org/licenses/gpl-2.0.html
 * Text Domain:       labirthermal
 * Domain Path:       /languages
 *
 * @package ThermalDisplay
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit; // Exit if accessed directly.
}

require( __DIR__ . '/lib/dependencies.php' );
require( __DIR__ . '/lib/uploads.php' );

/**
 * Load the textdomain for frontend and backend
 */
add_action( 'init', 'labirthermal_textromain' );
function labirthermal_textromain() {
	load_plugin_textdomain( 'labirthermal', false, dirname( plugin_basename( __FILE__ ) ) . '/languages' ); 
}

/**
 * Load the textdomain for wordpress.org
 */
function labirthermal_i18n_textdomain( $mofile, $domain ) {
	if ( 'labirthermal' === $domain && false !== strpos( $mofile, WP_LANG_DIR . '/plugins/' ) ) {
		$locale = apply_filters( 'plugin_locale', determine_locale(), $domain );
		$mofile = WP_PLUGIN_DIR . '/' . dirname( plugin_basename( __FILE__ ) ) . '/languages/' . $domain . '-' . $locale . '.mo';
	}
	return $mofile;
}
add_filter( 'load_textdomain_mofile', 'labirthermal_i18n_textdomain', 10, 2 );


/**
 * Register block categories
 */
add_filter( 'block_categories_all' , function( $categories ) {

    // Adding a new category.
	$categories[] = array(
		'slug'  => 'labirthermal',
		'title' => 'LabIR Thermal - IR Files'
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
function labirthermal_display_init_blocks() {
	register_block_type( __DIR__ . '/build/wind-chill' );
	register_block_type( __DIR__ . '/build/app' );
	register_block_type( __DIR__ . '/build/group' );
	register_block_type( __DIR__ . '/build/dropin' );
}
add_action( 'init', 'labirthermal_display_init_blocks' );



add_action( 'enqueue_block_editor_assets', function() {
    wp_enqueue_style( 'dashicons' );
});
