<?php
if( !defined( 'ABSPATH' ) ) { exit; }

if ( !function_exists( 'evib_fs' ) ) {
	function evib_fs() {
		global $evib_fs;

		if ( !isset( $evib_fs ) ) {
			require_once EVIB_DIR_PATH . 'vendor/fs-lite/fs-lite.php';

			$evib_fs = fs_lite_dynamic_init( [
				'id'					=> '27782',
				'slug'					=> 'envision-icon-box-block',
				'premium_slug'			=> 'envision-icon-box-block-pro',
				'version'				=> EVIB_VERSION,
				'type'					=> 'plugin',
				'public_key'			=> 'pk_4f77312712bfa41fdbd5957a796c6',
				'plugin_file'			=> EVIB_DIR_PATH . 'envision-icon-box-block.php',
				'plugin_icon'			=> EVIB_DIR_URL . 'src/assets/icon.svg',
				'is_premium'			=> false,
				'premium_suffix'		=> 'Pro',
				'has_premium_version'	=> true,
				'has_addons'			=> false,
				'has_paid_plans'		=> true,
				'menu'					=> [
					'slug'			=> 'icon-box-block',
					'first-path'	=> 'tools.php?page=icon-box-block',
					'parent'		=> [ 'slug' => 'tools.php' ]
				]
			] );
		}

		return $evib_fs;
	}

	evib_fs();
	do_action( 'evib_fs_loaded' );
}
