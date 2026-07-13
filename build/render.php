<?php
if ( ! defined( 'ABSPATH' ) ) exit;

$id = wp_unique_id( 'evibIconBox-' );

$advanced = $attributes['advanced'] ?? [];
$animationType = $advanced['animation']['type'] ?? '';

if ( isset( $animationType ) && ! empty( $animationType ) ) {
	wp_enqueue_style( 'aos' );
	wp_enqueue_script( 'aos' );
}
?>

<div
	<?php echo wp_kses( get_block_wrapper_attributes(), [ 'class' => true ] ); ?>
	id='<?php echo esc_attr( $id ); ?>'
	data-attributes='<?php echo esc_attr( wp_json_encode( $attributes ?? [] ) ); ?>'
></div>