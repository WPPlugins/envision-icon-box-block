import logoImg from '../../assets/logo.svg';

// Colors, texts and buttons of the dashboard pages
export const dashboard = {
	colors: {
		accent: '#ee9c2d',
		dark: '#865728',
		light: '#f3ba6c',
		soft: '#fdf1e2',
		background: '#fdf5ea'
	},
	hero: {
		title: 'Make your first icon box',
		description: 'Pair an SVG icon with your content, then set its size, alignment and colors for every screen.',
		search: 'Icon Box',
		buttons: [
			{ label: 'Create a page', href: 'post-new.php?post_type=page' },
			{ label: 'Open an existing page', href: 'edit.php?post_type=page' }
		]
	},
	guide: 'Go from an empty page to a published icon box in four steps.',
	itemName: 'icon box'
};

export const docsSteps = [
	{
		title: 'Insert the block',
		summary: 'Press + in the editor and search for “Icon Box”.',
		content: 'Open any post or page in the editor. Click the + button and search for “Icon Box” (in the Media category), then click it to add the block to your page.',
		figure: { type: 'inserter', label: 'Icon Box found in the block inserter', name: 'Icon Box' }
	},
	{
		title: 'Choose an icon',
		summary: 'Browse Font Awesome or Bootstrap. Only the icon you pick is loaded.',
		content: 'Use the icon picker in the settings sidebar to find an icon from Font Awesome or Bootstrap. Your page loads only the icon you pick, not the full library.',
		figure: {
			type: 'panel',
			label: 'Icon settings with library, size and color',
			panels: [
				{
					title: 'Icon',
					fields: [
						{ type: 'choice', label: 'Library', value: 'Font Awesome', options: ['Font Awesome', 'Bootstrap'] },
						{ type: 'range', label: 'Size', value: 55 },
						{ type: 'colors', label: 'Color', colors: ['accent', 'dark', 'light'] }
					]
				}
			]
		}
	},
	{
		title: 'Style the box',
		summary: 'Set the size, normal and hover colors, padding and background.',
		content: 'Set the width, height and alignment of the box for each screen size. In the <strong>Advanced</strong> settings, add padding, a normal and hover background, rounded corners and scroll animations.',
		figure: {
			type: 'panel',
			label: 'Box settings with alignment, width, padding and background',
			panels: [
				{
					title: 'Box',
					fields: [
						{ type: 'choice', label: 'Alignment', value: 'Center', options: ['Left', 'Center', 'Right'] },
						{ type: 'range', label: 'Width', value: 70 },
						{ type: 'range', label: 'Padding', value: 35 },
						{ type: 'colors', label: 'Background', colors: ['light', 'accent'] }
					]
				}
			]
		}
	},
	{
		title: 'Preview and publish',
		summary: 'Check desktop, tablet and mobile, then publish.',
		content: 'Switch between the desktop, tablet and mobile previews to check your icon box at every size, then publish the page.',
		figure: { type: 'publish', label: 'Finished icon boxes and the Publish button' }
	}
];

export const releaseTimeline = [
	{
		version: '0.04',
		date: '30th December 26',
		notes: [
			`<strong>New:</strong> Dashboard link on the Plugins page.`,
			`<strong>Security:</strong> SVG icons are now cleaned before they are shown.`,
			`<strong>Fix:</strong> Opting out now fully stops usage reports to Freemius.`,
			`<strong>Fix:</strong> A typo in Custom CSS no longer breaks other styles on the page.`,
			`<strong>Fix:</strong> Icon boxes with a scroll animation no longer stay hidden on fast or cached pages.`,
			`<strong>Fix:</strong> Screen readers now read the names of the Z-Index and Opacity fields.`,
			`<strong>Improve:</strong> Redesigned dashboard with an illustrated start guide, an easier support page, and clearer pricing.`,
			`<strong>Update:</strong> Requires WordPress 6.6 or newer.`
		]
	},
	{
		version: '0.03',
		date: '29th Jul 26',
		notes: [
			`<strong>Fix:</strong> Block styles and scripts now correctly load inside the Gutenberg editor iframe when a block is first inserted from the block library.`,
			`<strong>Update:</strong> SDK updated for better plugin management.`
		]
	},
	{
		version: '0.02',
		date: '4th Jun 26',
		notes: [
			`<strong>New:</strong> Support for Image Icons (Upload custom images as icons).`,
			`<strong>New:</strong> Independent Width & Height controls for flexible icon sizing.`,
			`<strong>New:</strong> Enhanced Icon Shadow controls with multi-layer support.`,
			`<strong>New:</strong> Professional Background Filters and Overlay blend modes.`,
			`<strong>New:</strong> Advanced Transformations (Pulsing, Floating, and Infinite loops).`,
			`<strong>New:</strong> Advanced Scroll Animations with custom offset and easing.`,
			`<strong>New:</strong> Admin Dashboard providing a centralized interface.`,
			`<strong>Fix:</strong> Data sanitization and input validation to address security vulnerabilities.`
		]
	},
	{
		version: '0.01',
		date: '6th Aug 25',
		notes: [
			`<strong>Initial Release:</strong> Core SVG Icon Box functionality with responsive design.`,
			`<strong>New:</strong> Integrated SVG Icon Picker with easy customization.`,
			`<strong>New:</strong> Advanced styling tab for Padding, Margin, Background, and Border customization.`
		]
	}
];

export const proAdvertise = {
	description: 'Icon Box Block is free to use. Pro adds image icons, layered shadows, filters and more motion.',
	features: [
		'Upload your own image as the icon',
		'Multi-layer icon shadows',
		'Backdrop blur and filters',
		'Looping transform effects',
		'Scroll animation easing and offsets',
		'Custom HTML attributes'
	]
};

export const freemius = {
	id: '27782',
	plugin_id: '27782',
	public_key: 'pk_4f77312712bfa41fdbd5957a796c6',
	slug: 'envision-icon-box-block',
	title: 'Icon Box Block',
	icon: logoImg,
	money_back_period: 14,
	plans: [
		{
			id: '45926',
			name: 'free',
			title: 'Free',
			description: null,
			is_hidden: false,
			is_featured: false,
			trial_period: null,
			pricing: [],
			features: [
				{
					id: '32783',
					title: 'Included Popular Icon Libraries',
					description: null,
					is_featured: true,
					value: ''
				},
				{
					id: '32787',
					title: 'Custom Normal and Hover Icon Colors',
					description: null,
					is_featured: true,
					value: ''
				},
				{
					id: '32789',
					title: 'Responsive Layout and Icon Alignment',
					description: null,
					is_featured: true,
					value: ''
				},
				{
					id: '32791',
					title: 'Granular Padding and Margin Control',
					description: null,
					is_featured: true,
					value: ''
				},
				{
					id: '32792',
					title: 'Solid or Gradient Background Frames',
					description: null,
					is_featured: true,
					value: ''
				},
				{
					id: '32794',
					title: 'Glassmorphism Overlay Blend Modes',
					description: null,
					is_featured: true,
					value: ''
				},
				{
					id: '32795',
					title: 'Normal and Hover Transform Effects',
					description: null,
					is_featured: true,
					value: ''
				},
				{
					id: '32991',
					title: 'Animations triggered by page scrolling.',
					description: null,
					is_featured: true,
					value: ''
				},
				{
					id: '32996',
					title: 'Basic Z-Index and Opacity Settings',
					description: null,
					is_featured: true,
					value: ''
				}
			]
		},
		{
			id: '45927',
			name: 'pro',
			title: 'Pro',
			description: null,
			is_hidden: false,
			is_featured: true,
			trial_period: 7,
			pricing: [
				{
					id: '59904',
					licenses: 1,
					monthly: null,
					annual: 9.99,
					lifetime: 29.99,
					is_hidden: false,
					currency: 'usd'
				},
				{
					id: '59905',
					licenses: 3,
					monthly: null,
					annual: 19.99,
					lifetime: 59.99,
					is_hidden: false,
					currency: 'usd'
				},
				{
					id: '59906',
					licenses: 10,
					monthly: null,
					annual: 39.99,
					lifetime: 119.99,
					is_hidden: false,
					currency: 'usd'
				}
			],
			features: [
				{
					id: '32783',
					title: 'Included Popular Icon Libraries',
					description: null,
					is_featured: true,
					value: ''
				},
				{
					id: '32784',
					title: 'Upload Custom Images as Icon',
					description: null,
					is_featured: true,
					value: ''
				},
				{
					id: '32785',
					title: 'Advanced Image Object-Fit Controls',
					description: null,
					is_featured: true,
					value: ''
				},
				{
					id: '32786',
					title: 'Different Width and Height Control',
					description: null,
					is_featured: true,
					value: ''
				},
				{
					id: '32787',
					title: 'Custom Normal and Hover Icon Colors',
					description: null,
					is_featured: true,
					value: ''
				},
				{
					id: '32788',
					title: 'Multi-Layer Icon Shadow Effects',
					description: null,
					is_featured: true,
					value: ''
				},
				{
					id: '32789',
					title: 'Responsive Layout and Icon Alignment',
					description: null,
					is_featured: true,
					value: ''
				},
				{
					id: '32790',
					title: 'Reorder Elements for Each Device',
					description: null,
					is_featured: true,
					value: ''
				},
				{
					id: '32791',
					title: 'Granular Padding and Margin Control',
					description: null,
					is_featured: true,
					value: ''
				},
				{
					id: '32792',
					title: 'Solid or Gradient Background Frames',
					description: null,
					is_featured: true,
					value: ''
				},
				{
					id: '32793',
					title: 'Dynamic Backdrop Blur and Filters',
					description: null,
					is_featured: true,
					value: ''
				},
				{
					id: '32794',
					title: 'Glassmorphism Overlay Blend Modes',
					description: null,
					is_featured: true,
					value: ''
				},
				{
					id: '32795',
					title: 'Normal and Hover Transform Effects',
					description: null,
					is_featured: true,
					value: ''
				},
				{
					id: '32990',
					title: 'Infinite Looping Transform Effects',
					description: null,
					is_featured: true,
					value: ''
				},
				{
					id: '32991',
					title: 'Animations triggered by page scrolling.',
					description: null,
					is_featured: true,
					value: ''
				},
				{
					id: '32992',
					title: 'Animate on Scroll: Easing and Offsets',
					description: null,
					is_featured: true,
					value: ''
				},
				{
					id: '32996',
					title: 'Basic Z-Index and Opacity Settings',
					description: null,
					is_featured: true,
					value: ''
				},
				{
					id: '32997',
					title: 'Enhance UX with Custom Cursors',
					description: null,
					is_featured: true,
					value: ''
				},
				{
					id: '32998',
					title: 'Add Custom HTML Attributes',
					description: null,
					is_featured: true,
					value: ''
				}
			]
		},
		{
			id: '45928',
			name: 'proplus',
			title: 'Pro Plus',
			description: null,
			is_hidden: false,
			is_featured: false,
			trial_period: 7,
			pricing: [
				{
					id: '59909',
					licenses: 1,
					monthly: null,
					annual: 14.99,
					lifetime: 44.99,
					is_hidden: false,
					currency: 'usd'
				},
				{
					id: '59910',
					licenses: 3,
					monthly: null,
					annual: 29.99,
					lifetime: 89.99,
					is_hidden: false,
					currency: 'usd'
				},
				{
					id: '59911',
					licenses: 10,
					monthly: null,
					annual: 59.99,
					lifetime: 179.99,
					is_hidden: false,
					currency: 'usd'
				}
			],
			features: [
				{
					id: '32783',
					title: 'Included Popular Icon Libraries',
					description: null,
					is_featured: true,
					value: ''
				},
				{
					id: '32784',
					title: 'Upload Custom Images as Icon',
					description: null,
					is_featured: true,
					value: ''
				},
				{
					id: '32785',
					title: 'Advanced Image Object-Fit Controls',
					description: null,
					is_featured: true,
					value: ''
				},
				{
					id: '32786',
					title: 'Different Width and Height Control',
					description: null,
					is_featured: true,
					value: ''
				},
				{
					id: '32787',
					title: 'Custom Normal and Hover Icon Colors',
					description: null,
					is_featured: true,
					value: ''
				},
				{
					id: '32788',
					title: 'Multi-Layer Icon Shadow Effects',
					description: null,
					is_featured: true,
					value: ''
				},
				{
					id: '32789',
					title: 'Responsive Layout and Icon Alignment',
					description: null,
					is_featured: true,
					value: ''
				},
				{
					id: '32790',
					title: 'Reorder Elements for Each Device',
					description: null,
					is_featured: true,
					value: ''
				},
				{
					id: '32791',
					title: 'Granular Padding and Margin Control',
					description: null,
					is_featured: true,
					value: ''
				},
				{
					id: '32792',
					title: 'Solid or Gradient Background Frames',
					description: null,
					is_featured: true,
					value: ''
				},
				{
					id: '32793',
					title: 'Dynamic Backdrop Blur and Filters',
					description: null,
					is_featured: true,
					value: ''
				},
				{
					id: '32794',
					title: 'Glassmorphism Overlay Blend Modes',
					description: null,
					is_featured: true,
					value: ''
				},
				{
					id: '32795',
					title: 'Normal and Hover Transform Effects',
					description: null,
					is_featured: true,
					value: ''
				},
				{
					id: '32990',
					title: 'Infinite Looping Transform Effects',
					description: null,
					is_featured: true,
					value: ''
				},
				{
					id: '32991',
					title: 'Animations triggered by page scrolling.',
					description: null,
					is_featured: true,
					value: ''
				},
				{
					id: '32992',
					title: 'Animate on Scroll: Easing and Offsets',
					description: null,
					is_featured: true,
					value: ''
				},
				{
					id: '32996',
					title: 'Basic Z-Index and Opacity Settings',
					description: null,
					is_featured: true,
					value: ''
				},
				{
					id: '32997',
					title: 'Enhance UX with Custom Cursors',
					description: null,
					is_featured: true,
					value: ''
				},
				{
					id: '32998',
					title: 'Add Custom HTML Attributes',
					description: null,
					is_featured: true,
					value: ''
				},
				{
					id: '32999',
					title: 'Priority Support for 1 Year',
					description: null,
					is_featured: true,
					value: ''
				}
			]
		}
	]
};
