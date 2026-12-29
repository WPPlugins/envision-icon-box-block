import { createRoot } from 'react-dom/client';

import { animAttrs } from '../../pev-tools/Advanced/helper/aos';


import './style.scss';
import Style from './Components/Common/Style';
import Icon from './Components/Common/Icon';
import { prefix } from './helper/data';


document.addEventListener('DOMContentLoaded', () => {
	const iconBoxEls = document.querySelectorAll('.wp-block-evib-icon-box');
	iconBoxEls.forEach(iconBoxEl => {
		const attributes = JSON.parse(iconBoxEl.dataset.attributes);
		const { advanced } = attributes;

		let boxAttrs = { className: prefix };
		

		createRoot(iconBoxEl).render(<>
			<Style {...{ attributes, id: iconBoxEl.id }} />

			<div {...boxAttrs} {...animAttrs(advanced?.animation)}>
				<Icon {...{ attributes }} />
			</div>
		</>);

		iconBoxEl?.removeAttribute('data-attributes');
	});
});