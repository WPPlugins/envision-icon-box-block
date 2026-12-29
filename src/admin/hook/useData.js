import { pluginSlug } from '../../helper/data';
import { dashboard, docsSteps, freemius, proAdvertise, releaseTimeline } from '../helper/data';
import featureImg from '../../assets/feature.svg';
import iconImg from '../../assets/icon.svg';

const useGetInfo = ({ version, isFr, plan = {}, miftah, wpVersion, phpVersion }) => {
	const isPro = 'free' !== plan?.name;
	const proSuffix = plan?.title ? ` ${plan?.title}` : '';

	return {
		slug: pluginSlug,
		name: `Icon Box Block${proSuffix} - Add responsive Gutenberg icon boxes with customizable SVG icons and styles.`,
		display_name: `Icon Box Block${proSuffix}`,
		description: {
			excerpt: 'Pair an SVG icon with your content, then customize responsive sizing, alignment, colors, and icon-box styling in Gutenberg.',
		},
		assets: {
			icon: iconImg,
			feature: featureImg,
		},
		version,
		isFr,
		isPro,
		plan,
		license_key: miftah || '',
		freemius,
		proAdvertise,
		...dashboard,
		docsSteps,
		releaseTimeline,
		wpVersion,
		phpVersion,
		links: {
			org: `https://wordpress.org/plugins/${pluginSlug}/`,
			landing: `https://pluginenvision.com/plugins/${pluginSlug}/`,
			docs: '',
			pricing: '',
		},
		loading: false,
	};
};
export default useGetInfo;
