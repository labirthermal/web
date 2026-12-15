<?php

/**
 * Enable uploading of LRC images
 */

if ( ! function_exists( 'labirthermal_display_mime' ) ) {

    function labirthermal_display_mime( $mimes = array() ) {

        $mimes['lrc'] = "application/octet-stream";

        return $mimes;

    }

    add_action( 'upload_mimes', 'labirthermal_display_mime' );

}