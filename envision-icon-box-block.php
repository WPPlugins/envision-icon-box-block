<?php
/*
 * Plugin Name:			Icon Box Block
 * Plugin URI:			https://pluginenvision.com/plugins/envision-icon-box-block
 * Description:			Insert your favorite icon with customization and design
 * Version:				0.01
 * Requires at least:	6.5
 * Requires PHP:		7.2
 * Author:				Plugin Envision
 * Author URI:			https://pluginenvision.com
 * License:				GPLv3 or later
 * License URI:			https://www.gnu.org/licenses/gpl-3.0.html
 * Text Domain:			icon-box-block
 * Domain Path:			/languages
*/

if( !defined( 'ABSPATH' ) ) { exit; }

define( 'EVIB_VERSION', isset( $_SERVER['HTTP_HOST'] ) && 'localhost' === $_SERVER['HTTP_HOST'] ? time() : '0.01' );
define( 'EVIB_DIR_URL', plugin_dir_url( __FILE__ ) );
define( 'EVIB_DIR_PATH', plugin_dir_path( __FILE__ ) );

if( !class_exists( 'EVIBPlugin' ) ){
	class EVIBPlugin{
		public function __construct(){
			add_action( 'init', [ $this, 'onInit' ] );
		}

		function onInit(){
			register_block_type( __DIR__ . '/build' );
		}
	}
	new EVIBPlugin();
}