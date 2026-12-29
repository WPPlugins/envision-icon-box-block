<?php
namespace EVIB\Admin;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

if ( ! class_exists( 'Submenu' ) ) {
	class Submenu {
		public function __construct() {
			add_action( 'admin_menu', [ $this, 'adminMenu' ] );
			add_action( 'admin_enqueue_scripts', [ $this, 'adminEnqueueScripts' ] );
		}

		function adminMenu() {
			add_submenu_page(
				'tools.php',
				__( 'Icon Box Block - Plugin Envision', 'envision-icon-box-block' ),
				__( 'Icon Box Block', 'envision-icon-box-block' ),
				'manage_options',
				'icon-box-block',
				function() {
					$evibFreemiusInfo = EVIB_HAS_FS && function_exists( 'evib_fs' ) ? [
						'plan'   => [
							'name'  => 'PLAN_NAME' === evib_fs()->get_plan_name() ? 'free' : evib_fs()->get_plan_name(),
							'title' => 'PLAN_TITLE' === evib_fs()->get_plan_title() ? '' : evib_fs()->get_plan_title(),
						],
						'miftah' => is_object( evib_fs()->_get_license() ) ? evib_fs()->_get_license()->secret_key : '',
					] : [];
					?>
					<div id='evibDashboard' data-info='<?php echo esc_attr( wp_json_encode( array_merge( [ 'version' => EVIB_VERSION, 'wpVersion' => get_bloginfo( 'version' ), 'phpVersion' => PHP_VERSION, 'plan' => [ 'name' => 'free' ], 'isFr' => EVIB_IS_FR ], $evibFreemiusInfo ) ) ); ?>'></div>
					<?php
				}
			);
		}

		function adminEnqueueScripts( $path ) {
			if ( strpos( $path, 'icon-box-block' ) !== false ) {
				if ( file_exists( EVIB_DIR_PATH . 'build/admin/dashboard.css' ) ) {
					wp_enqueue_style( 'evib-admin-dashboard', EVIB_DIR_URL . 'build/admin/dashboard.css', [], EVIB_VERSION );
				}

				// "View details" window of the plugins in the dashboard
				if ( current_user_can( 'install_plugins' ) ) {
					add_thickbox();
					wp_enqueue_script( 'plugin-install' );
				}

				$dependencies = [ 'react', 'react-dom', 'wp-i18n', 'wp-data', 'wp-core-data', 'wp-util' ];

				$asset_file = EVIB_DIR_PATH . 'build/admin/dashboard.asset.php';
				if ( file_exists( $asset_file ) ) {
					$asset        = require_once $asset_file;
					$dependencies = array_merge( $asset['dependencies'], [ 'wp-core-data', 'wp-util' ] );
				}

				if ( file_exists( EVIB_DIR_PATH . 'build/admin/dashboard.js' ) ) {
					wp_enqueue_script( 'evib-admin-dashboard', EVIB_DIR_URL . 'build/admin/dashboard.js', $dependencies, EVIB_VERSION, true );
					wp_set_script_translations( 'evib-admin-dashboard', 'envision-icon-box-block', EVIB_DIR_PATH . 'languages' );
				}
			}
		}
	}
	new Submenu();
}
