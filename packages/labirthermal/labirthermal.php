<?php
/**
 * Plugin Name:       LabIR Thermal - IR Files
 * Description:       Collection of blocks displaying various formats of IR images and recordings in interactive editors.
 * Requires at least: 7.0
 * Requires PHP:      8.0
 * Version:           2.0.4
 * Author:            Jan Jáchim, University of West Bohemia in Pilsen
 * License:           GPL-2.0-or-later
 * License URI:       https://www.gnu.org/licenses/gpl-2.0.html
 * Text Domain:       labirthermal
 * Domain Path:       /languages
 *
 * @package Labirthermal
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit; // Exit if accessed directly.
}

require( __DIR__ . '/lib/dependencies.php' );
require( __DIR__ . '/lib/uploads.php' );

if ( ! function_exists( 'labirthermal_load_textdomain' ) ) {
	/**
	 * Load the textdomain for frontend and backend.
	 */
	function labirthermal_load_textdomain() {
		// phpcs:ignore PluginCheck.CodeAnalysis.DiscouragedFunctions.load_plugin_textdomainFound -- Registers the path to bundled translations.
		load_plugin_textdomain( 'labirthermal', false, dirname( plugin_basename( __FILE__ ) ) . '/languages' );
	}

	add_action( 'init', 'labirthermal_load_textdomain' );
}

if ( ! function_exists( 'labirthermal_i18n_textdomain' ) ) {
	/**
	 * Load translations bundled with this plugin instead of WordPress.org language packs.
	 *
	 * @param string $mofile Path to the translation file.
	 * @param string $domain Text domain.
	 * @return string
	 */
	function labirthermal_i18n_textdomain( $mofile, $domain ) {
		if ( 'labirthermal' === $domain && false !== strpos( $mofile, WP_LANG_DIR . '/plugins/' ) ) {
			// phpcs:ignore WordPress.NamingConventions.PrefixAllGlobals.NonPrefixedHooknameFound -- This is a WordPress core hook.
			$locale = apply_filters( 'plugin_locale', determine_locale(), $domain );
			$mofile = WP_PLUGIN_DIR . '/' . dirname( plugin_basename( __FILE__ ) ) . '/languages/' . $domain . '-' . $locale . '.mo';
		}
		return $mofile;
	}

	add_filter( 'load_textdomain_mofile', 'labirthermal_i18n_textdomain', 10, 2 );
}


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
if ( ! function_exists( 'labirthermal_display_init_blocks' ) ) {
	function labirthermal_display_init_blocks() {
		register_block_type( __DIR__ . '/build/wind-chill' );
		register_block_type( __DIR__ . '/build/app' );
		register_block_type( __DIR__ . '/build/group' );
		register_block_type( __DIR__ . '/build/dropin' );
	}

	add_action( 'init', 'labirthermal_display_init_blocks' );
}



add_action( 'enqueue_block_editor_assets', function() {
    wp_enqueue_style( 'dashicons' );
});
