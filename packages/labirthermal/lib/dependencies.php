<?php

/**
 * Register and enqueue the frontend webcomponents runtime.
 * 
 * @package Labirthermal
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit; // Exit if accessed directly.
}

$labirthermal_script_name_iife = "labirthermal_iife_build";

if (! function_exists("labirthermal_display_register_assets")) {

    /**
     * Register the webcomponents runtime.
     */
    function labirthermal_display_register_assets()
    {

        global $labirthermal_script_name_iife;

        $script_path = plugin_dir_path(__DIR__) . 'assets/labirthermal.iife.js';
        wp_register_script(
            $labirthermal_script_name_iife,
            plugin_dir_url(__DIR__) . 'assets/labirthermal.iife.js',
            array(),
            filemtime($script_path),
            [
                "strategy" => "defer"
            ]
        );
    }

    add_action('init', 'labirthermal_display_register_assets');
}


if (! function_exists("labirthermal_display_enqueue_frontend_assets")) {

    /**
     * Enqueue frontend assets
     */
    function labirthermal_display_enqueue_frontend_assets()
    {

        global $labirthermal_script_name_iife;

        /** 
         * Need to check whether the current content has blocks from this plugin. 
         * The embed library conflicts somehow with other Wordpress plugins such as Leaflet.
        */
        if (
            has_block("labirthermal/file")
            || has_block("labirthermal/group")
            || has_block("labirthermal/wind-chill")
            || has_block( "labirthermal/dropin" )
        ) {
            wp_enqueue_script( $labirthermal_script_name_iife );
        }
    }

    add_action('wp_enqueue_scripts', 'labirthermal_display_enqueue_frontend_assets');
}

if ( ! function_exists( 'labirthermal_display_set_editor_script_url' ) ) {
    /**
     * Expose the plugin-local IIFE URL to the block editor.
     */
    function labirthermal_display_set_editor_script_url() {
        $plugin_file = dirname( __DIR__ ) . '/labirthermal.php';
        $script_path = plugin_dir_path( __DIR__ ) . 'assets/labirthermal.iife.js';
        $script_url  = add_query_arg(
            'ver',
            filemtime( $script_path ),
            plugins_url( 'assets/labirthermal.iife.js', $plugin_file )
        );
        ?>
        <script>
            window.labirthermalScriptUrl = <?php echo wp_json_encode( $script_url ); ?>;
        </script>
        <?php
    }

    add_action( 'admin_head', 'labirthermal_display_set_editor_script_url', 1 );
}
