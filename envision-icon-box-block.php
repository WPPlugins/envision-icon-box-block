<?php

/*
 * Plugin Name:			Icon Box Block
 * Plugin URI:			https://pluginenvision.com/plugins/envision-icon-box-block
 * Description:			Insert your favorite icon with customization and design
 * Version:				0.03
 * Requires at least:	6.5
 * Requires PHP:		7.4
 * Author:				Plugin Envision
 * Author URI:			https://pluginenvision.com
 * License:				GPLv3 or later
 * License URI:			https://www.gnu.org/licenses/gpl-3.0.html
 * Text Domain:			envision-icon-box-block
 * Domain Path:			/languages
 */
if ( !defined( 'ABSPATH' ) ) {
    exit;
}
if ( function_exists( 'evib_fs' ) ) {
    evib_fs()->set_basename( false, __FILE__ );
} else {
    define( 'EVIB_VERSION', ( defined( 'WP_DEBUG' ) && WP_DEBUG ? time() : '0.03' ) );
    define( 'EVIB_DIR_URL', plugin_dir_url( __FILE__ ) );
    define( 'EVIB_DIR_PATH', plugin_dir_path( __FILE__ ) );
    define( 'EVIB_HAS_FS', file_exists( EVIB_DIR_PATH . 'vendor/freemius/start.php' ) );
    if ( EVIB_HAS_FS ) {
        require_once EVIB_DIR_PATH . 'includes/fs-config.php';
    } else {
        require_once EVIB_DIR_PATH . 'includes/fs-lite-config.php';
    }
    require_once 'includes/Admin/Submenu.php';
    if ( !class_exists( 'EVIBPlugin' ) ) {
        class EVIBPlugin {
            public function __construct() {
                add_action( 'init', [$this, 'onInit'] );
                add_action( 'enqueue_block_assets', [$this, 'enqueueBlockAssets'] );
                add_action( 'enqueue_block_editor_assets', [$this, 'enqueueBlockEditorAssets'] );
            }

            public function onInit() {
                register_block_type( __DIR__ . '/build' );
            }

            public function enqueueBlockAssets() {
                wp_register_style(
                    'aos',
                    EVIB_DIR_URL . 'public/css/aos.css',
                    [],
                    '2.3.1'
                );
                wp_register_script(
                    'aos',
                    EVIB_DIR_URL . 'public/js/aos.js',
                    [],
                    '2.3.1',
                    false
                );
                wp_set_script_translations( 'aos', 'envision-icon-box-block', EVIB_DIR_PATH . 'languages' );
            }

            public static function wusul() {
                return false;
            }

            public function enqueueBlockEditorAssets() {
                $inline = "const evibPricingUrl = '" . admin_url( 'tools.php?page=icon-box-block#/pricing' ) . "';";
                wp_add_inline_script( 'evib-icon-box-editor-script', $inline, 'before' );
                wp_set_script_translations( 'evib-icon-box-editor-script', 'envision-icon-box-block', EVIB_DIR_PATH . 'languages' );
            }

        }

        new EVIBPlugin();
    }
}