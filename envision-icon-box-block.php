<?php

/*
 * Plugin Name:			Icon Box Block
 * Plugin URI:			https://pluginenvision.com/plugins/envision-icon-box-block
 * Description:			Insert your favorite icon with customization and design
 * Version:				0.04
 * Requires at least:	6.6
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
    define( 'EVIB_VERSION', ( defined( 'WP_DEBUG' ) && WP_DEBUG ? time() : '0.04' ) );
    define( 'EVIB_DIR_URL', plugin_dir_url( __FILE__ ) );
    define( 'EVIB_DIR_PATH', plugin_dir_path( __FILE__ ) );
    define( 'EVIB_HAS_FS', file_exists( EVIB_DIR_PATH . 'vendor/freemius/start.php' ) );
    define( 'EVIB_IS_FR', !EVIB_HAS_FS );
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
                add_filter( 'plugin_action_links_' . plugin_basename( __FILE__ ), [$this, 'pluginActionLinks'] );
            }

            public function onInit() {
                register_block_type( __DIR__ . '/build' );
            }

            public function enqueueBlockAssets() {
                wp_register_style(
                    'aos',
                    EVIB_DIR_URL . 'public/css/aos.css',
                    [],
                    '2.3.4'
                );
                wp_register_script(
                    'aos',
                    EVIB_DIR_URL . 'public/js/aos.js',
                    [],
                    '2.3.4',
                    false
                );
                wp_set_script_translations( 'aos', 'envision-icon-box-block', EVIB_DIR_PATH . 'languages' );
            }

            public static function wusul() {
                if ( defined( 'EVIB_HAS_FS' ) && EVIB_HAS_FS && function_exists( 'evib_fs' ) && method_exists( evib_fs(), 'is__premium_only' ) ) {
                }
                return false;
            }

            public function enqueueBlockEditorAssets() {
                $inline = "const evibIsFr = " . wp_json_encode( EVIB_IS_FR ) . "; const evibPricingUrl = '" . admin_url( 'tools.php?page=icon-box-block#/pricing' ) . "';";
                if ( defined( 'EVIB_HAS_FS' ) && EVIB_HAS_FS && function_exists( 'evib_fs' ) && method_exists( evib_fs(), 'is__premium_only' ) ) {
                }
                wp_add_inline_script( 'evib-icon-box-editor-script', $inline, 'before' );
                wp_set_script_translations( 'evib-icon-box-editor-script', 'envision-icon-box-block', EVIB_DIR_PATH . 'languages' );
            }

            public function pluginActionLinks( $links ) {
                $dashboard_link = '<a href="' . esc_url( admin_url( 'tools.php?page=icon-box-block' ) ) . '">' . esc_html__( 'Dashboard', 'envision-icon-box-block' ) . '</a>';
                array_unshift( $links, $dashboard_link );
                if ( !self::wusul() ) {
                    $links[] = '<a href="' . esc_url( admin_url( 'tools.php?page=icon-box-block#/pricing' ) ) . '" style="font-weight: bold; color: #1d0bbd;">' . esc_html__( 'Get Pro', 'envision-icon-box-block' ) . '</a>';
                }
                return $links;
            }

        }

        new EVIBPlugin();
    }
}