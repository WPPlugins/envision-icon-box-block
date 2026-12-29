<?php
if ( ! defined( 'ABSPATH' ) ) exit;

$evib_id = wp_unique_id( 'evibIconBox-' );

$evib_advanced = $attributes['advanced'] ?? [];
$evib_animation_type = $evib_advanced['animation']['type'] ?? '';

if ( isset( $evib_animation_type ) && ! empty( $evib_animation_type ) ) {
	wp_enqueue_style( 'aos' );
	wp_enqueue_script( 'aos' );
}
?>

<div
	<?php echo wp_kses( get_block_wrapper_attributes(), [ 'class' => true ] ); ?>
	id='<?php echo esc_attr( $evib_id ); ?>'
	data-attributes='<?php echo esc_attr( wp_json_encode( $attributes ?? [] ) ); ?>'
></div>