import { useEffect, useRef, useMemo } from 'react';
import { sanitizeSVG } from '../../../../pev-tools/helper/sanitize';

const Icon = ({ attributes }) => {
	const { icon } = attributes;
	const { isUpload, svg, img, label } = icon;

	const iconRef = useRef(null);

	// Set aria-label for the svg icon.
	useEffect(() => {
		const iconEl = iconRef.current?.children?.[0];
		if (!isUpload && iconEl) {
			iconEl.setAttribute('aria-label', label);
		}
	}, [isUpload, label]);

	const cleanSvg = useMemo(() => sanitizeSVG(svg), [svg]);

	

	return <div className='icon' dangerouslySetInnerHTML={{ __html: cleanSvg }} ref={iconRef} />
}
export default Icon;
