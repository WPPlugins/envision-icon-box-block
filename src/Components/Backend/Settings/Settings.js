import { useState } from 'react';
import { withSelect } from '@wordpress/data';
import { __ } from '@wordpress/i18n';
import { InspectorControls } from '@wordpress/block-editor';
import { TabPanel, PanelBody, TextControl, __experimentalUnitControl as UnitControl } from '@wordpress/components';


import Advanced from '../../../../../pev-tools/Advanced';
import { ProFeaturesList } from '../../../../../pev-tools/Advanced/Helper';
import { ButtonGroup, ColorControl, DeviceControl, IconPicker, Notice } from '../../../../../pev-tools/Components';

import { ProModal } from '../../../../../pev-tools/ProControls';

import ProAdsNotice from '../../../../../pev-tools/ProControls/Advertise/Notice';
import ProAdsCard from '../../../../../pev-tools/ProControls/Advertise/Card';
import { updatedProperty } from '../../../../../pev-tools/helper/functions';
import { tabs, emUnit, perUnit, pxUnit, remUnit, aligns } from '../../../../../pev-tools/helper/options';


import { planLink } from '../../../helper/data';

const Settings = ({ attributes, setAttributes, isFr, isPro, device }) => {
	const { icon, width, height, alignment, advanced } = attributes;
	const { isUpload, svg, img, imgFit, label, width: iW, height: iH, color, shadow } = icon;
	const { normal, hover } = color || {};

	const [isSize, setIsSize] = useState(iW['desktop'] === iH['desktop']);
	const [proModal, setProModal] = useState(false);

	const updateObject = (obj, val, ...props) => {
		setAttributes({ [obj]: updatedProperty(attributes[obj], val, ...props) });
	}

	const iconSizeControl = () => {
		

		return <UnitControl className='mt20' label={<>
			{__('Size')}
			<DeviceControl className='ml5' />
		</>} labelPosition='left' value={iW[device]} onChange={val => setAttributes({
			icon: {
				...icon,
				width: { ...iW, [device]: val },
				height: { ...iH, [device]: val }
			}
		})} units={[pxUnit(), emUnit(), remUnit(), perUnit()]} />
	}

	const proProps = { isPro, setProModal }

	return <>
		<InspectorControls className='pevBlockSidebar'>
			{/* <div className='pevInspectorInfo'>Some information</div> */}

			<TabPanel className='pevTabPanel' activeClass='activeTab' tabs={tabs}>{tab => <>
				{'general' === tab.name && <>
					<PanelBody className='pevPanelBody' title={__('Icon')}>
						{}

						{isFr && <IconPicker className='mt20' value={svg} onChange={val => updateObject('icon', val, 'svg')} />}


						<TextControl className='mt20' label={__('Label')} value={label} onChange={val => updateObject('icon', val, 'label')} />

						<Notice className='mt10'>{__('Add a brief description of the icon for screen reader accessibility.')}</Notice>


						{}


						{iconSizeControl()}


						{(isFr || !isUpload) && <>
							<ColorControl className='mt20' label={__('Color')} value={normal} onChange={val => updateObject('icon', val, 'color', 'normal')} />

							<ColorControl className='mt10' label={__('Hover Color')} value={hover} onChange={val => updateObject('icon', val, 'color', 'hover')} />
						</>}


						{}

						{isFr && <ProAdsNotice className='mt20'>
							{__('Unlock custom image icons, independent dimensions, and multi-layer icon shadows.')}
						</ProAdsNotice>}
					</PanelBody>


					<PanelBody className='pevPanelBody' title={__('Icon Box')} initialOpen={false}>
						<UnitControl className='mt10' label={<>
							{__('Width')}
							<DeviceControl className='ml5' />
						</>} labelPosition='left' value={width[device]} onChange={val => updateObject('width', val, device)} units={[pxUnit(), emUnit(), remUnit(), perUnit()]} />


						<UnitControl className='mt10' label={<>
							{__('Height')}
							<DeviceControl className='ml5' />
						</>} labelPosition='left' value={height[device]} onChange={val => updateObject('height', val, device)} units={[pxUnit(), emUnit(), remUnit(), perUnit()]} />


						<ButtonGroup className='mt10' label={<>
							{__('Align')}
							<DeviceControl className='ml5' />
						</>} value={alignment[device]} onChange={val => updateObject('alignment', val, device)} options={aligns} isIcon={true} />
					</PanelBody>
				</>}


				{'style' === tab.name && <>
					<Advanced
						advanced={advanced}
						onChange={val => setAttributes({ advanced: val })}
						enabled={{
							layout: ['order', 'position'],
							dimension: ['padding', 'margin'],
							background: ['normal', 'hover', 'filter', 'backdropFilter'],
							overlay: ['normal', 'hover'],
							frame: ['normal', 'hover', 'border', 'shadow'],
							transform: ['normal', 'hover', 'infinite'],
							animation: true,
							visual: ['z-index', 'pointer-events', 'cursor', 'visibility', 'opacity'],
							responsive: true,
							attributes: true,
							css: true
						}}
						isFr={isFr}
						planLink={planLink}
						proProps={proProps}
					/>
				</>}
			</>}</TabPanel>

			<ProAdsCard isPro={isPro} planLink={planLink} />
		</InspectorControls>


		{}
	</>
}
export default withSelect((select) => {
	const { getDeviceType } = select('core/editor');

	return {
		device: getDeviceType()?.toLowerCase()
	}
})(Settings);
