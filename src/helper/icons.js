export const iconBoxIcon = <svg xmlns='http://www.w3.org/2000/svg' viewBox='48 48 160 160' aria-hidden='true' focusable='false'>
	<style>{`
		.evibIconCheck {
			animation: evibIconCheck 5.4s ease-in-out infinite;
		}
		.evibIconTarget {
			animation: evibIconTarget 5.4s ease-in-out infinite;
		}
		.evibIconSpark {
			animation: evibIconSpark 5.4s ease-in-out infinite;
		}

		@keyframes evibIconCheck {
			0%, 28%, 100% {
				opacity: 1;
			}
			33%, 95% {
				opacity: 0;
			}
		}
		@keyframes evibIconTarget {
			0%, 28%, 66%, 100% {
				opacity: 0;
			}
			33%, 61% {
				opacity: 1;
			}
		}
		@keyframes evibIconSpark {
			0%, 61%, 100% {
				opacity: 0;
			}
			66%, 95% {
				opacity: 1;
			}
		}

		@media (prefers-reduced-motion: reduce) {
			.evibIconCheck,
			.evibIconTarget,
			.evibIconSpark {
				animation: none;
			}
		}
	`}</style>

	<rect x='52' y='52' width='152' height='152' rx='34' fill='#ffffff' stroke='#865728' strokeWidth='8' />
	<rect x='94' y='78' width='68' height='68' rx='20' fill='#ee9c2d' />

	<path className='evibIconCheck' d='M 112 113 L 122 123 L 145 100' fill='none' stroke='#080222' strokeWidth='9' strokeLinecap='round' strokeLinejoin='round' />
	<g className='evibIconTarget' opacity='0'>
		<circle cx='128' cy='112' r='16' fill='none' stroke='#080222' strokeWidth='8' />
		<circle cx='128' cy='112' r='5' fill='#080222' />
	</g>
	<path className='evibIconSpark' opacity='0' fill='#080222' d='M 128 86 C 132 106, 134 108, 154 112 C 134 116, 132 118, 128 138 C 124 118, 122 116, 102 112 C 122 108, 124 106, 128 86 Z' />

	<rect x='82' y='166' width='92' height='12' rx='6' fill='#865728' />
</svg>;