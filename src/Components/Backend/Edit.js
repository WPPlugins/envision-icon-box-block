import { useRef } from 'react';
import { useBlockProps } from '@wordpress/block-editor';


import useAOS from '../../../../pev-tools/hooks/useAOS';
import useBlockLibrarySync from '../../../../pev-tools/hooks/useBlockLibrarySync';

import Settings from './Settings/Settings';
import Style from '../Common/Style';
import Icon from '../Common/Icon';
import { prefix } from '../../helper/data';


const Edit = (props) => {
	const { attributes, setAttributes } = props;
	const { advanced } = attributes;

	const blockProps = useBlockProps();

	useBlockLibrarySync(['evib-icon-box-editor-style-css', 'evib-icon-box-style-css', 'aos-css']);

	const animRef = useRef(null);
	useAOS(animRef?.current, advanced?.animation);

	const isFr = Boolean('undefined' === typeof evibIsFr ? true : evibIsFr);
	const isPro = Boolean('undefined' === typeof evibWusul ? false : evibWusul);

	let boxAttrs = { className: prefix };
	

	return <>
		<Settings {...{ attributes, setAttributes, isFr, isPro }} />

		<div {...blockProps}>
			<Style {...{ attributes, id: blockProps.id, isBackend: true }} />

			<div {...boxAttrs} ref={animRef}>
				<Icon {...{ attributes }} />
			</div>
		</div>
	</>
}
export default Edit;