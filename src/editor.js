import { registerBlockType } from '@wordpress/blocks';

import './editor.scss';
import metadata from './block.json';
import Edit from './Components/Backend/Edit';
import { iconBoxIcon } from './helper/icons';

registerBlockType(metadata, {
	icon: iconBoxIcon,
	edit: Edit,
	save: () => null
});