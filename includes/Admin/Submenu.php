<?php
namespace EVIB\Admin;

if ( !defined( 'ABSPATH' ) ) { exit; }

if ( !class_exists( 'Submenu' ) ) {
	class Submenu {
		public function __construct() {
			add_action( 'admin_menu', [ $this, 'adminMenu' ] );
			add_action( 'admin_enqueue_scripts', [ $this, 'adminEnqueueScripts' ] );
		}

		function adminMenu() {
			add_submenu_page(
				'tools.php',
				'Icon Box Block - Plugin Envision',
				'Icon Box Block',
				'manage_options',
				'icon-box-block',
				function() {
				?>
					<div id='evibDashboard' data-info='<?php echo esc_attr( wp_json_encode( [ 'version' => EVIB_VERSION, 'plan' => [ 'name' => 'free' ] ] ) ); ?>'></div>
				<?php }
			);
		}

		function adminEnqueueScripts( $path ){
			if( strpos( $path, 'icon-box-block' ) !== false ) {
				wp_enqueue_style( 'evib-admin-dashboard', EVIB_DIR_URL . 'build/admin/dashboard.css', [], EVIB_VERSION );

				$dependencies = [ 'react', 'react-dom', 'wp-i18n', 'wp-data', 'wp-util' ];

				$asset_file = EVIB_DIR_PATH . 'build/admin/dashboard.asset.php';
				if ( file_exists( $asset_file ) ) {
					$asset = require_once $asset_file;
					$dependencies = array_merge( $asset['dependencies'], [ 'wp-util' ] );
				}

				wp_enqueue_script( 'evib-admin-dashboard', EVIB_DIR_URL . 'build/admin/dashboard.js', $dependencies, EVIB_VERSION, true );

				wp_set_script_translations( 'evib-admin-dashboard', 'envision-icon-box-block', EVIB_DIR_PATH . 'languages' );
			}
		}
	}
	new Submenu();
}