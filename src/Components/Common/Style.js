import generateCSS from '../../../../pev-tools/Advanced/helper/generateCSS'
import { tabBreakpoint, mobBreakpoint } from '../../../../pev-tools/helper/data';
import { hasCSS } from '../../../../pev-tools/helper/toCSS';

import { prefix } from '../../helper/data';

const Style = ({ attributes, id, isBackend = false }) => {
	const { icon, width, height, alignment, advanced } = attributes;
	const { imgFit, width: iW, height: iH, color, shadow } = icon;
	const { normal, hover } = color || {};

	const d = 'desktop';
	const t = 'tablet';
	const m = 'mobile';

	const mainSl = `#${id}`;
	const iconBoxSl = `${mainSl} .${prefix}`;
	const iconSl = `${iconBoxSl} .icon`;
	const svgSl = `${iconSl} svg`;
	const imgSl = `${iconSl} img`;

	return <style dangerouslySetInnerHTML={{
		__html: [
		`
		${generateCSS(mainSl, iconSl, advanced, isBackend)}

		${mainSl} {
			${hasCSS('text-align', alignment[d])}
		}
		${iconSl} {
			${hasCSS('width', width[d])}
			${hasCSS('height', height[d])}
		}
		`,
		`
		${svgSl} {
			${hasCSS('width', iW[d])}
			${hasCSS('height', iH[d])}
		}
		${tabBreakpoint} {
			${svgSl} {
				${hasCSS('width', iW[t])}
				${hasCSS('height', iH[t])}
			}
		}
		${mobBreakpoint} {
			${svgSl} {
				${hasCSS('width', iW[m])}
				${hasCSS('height', iH[m])}
			}
		}
		`,
		
		`
		${svgSl} {
			fill: ${normal};
			transition: fill ${advanced?.background?.transition || 0.5}s;
		}
		${iconSl}:hover svg {
			${hasCSS('fill', hover)}
		}
		${tabBreakpoint} {
			${mainSl} {
				${hasCSS('text-align', alignment[t])}
			}
			${iconSl} {
				${hasCSS('width', width[t])}
				${hasCSS('height', height[t])}
			}
		}
		${mobBreakpoint} {
			${mainSl} {
				${hasCSS('text-align', alignment[m])}
			}
			${iconSl} {
				${hasCSS('width', width[m])}
				${hasCSS('height', height[m])}
			}
		}
		`,
		].join('').replace(/\s+/g, ' ')
	}} />;
}
export default Style;
