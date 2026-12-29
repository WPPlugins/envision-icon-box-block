export const pluginSlug = 'envision-icon-box-block';
export const namespace = 'evib';
export const prefix = 'evibIconBox';
export const planLink = 'undefined' === typeof evibPricingUrl ? `https://pluginenvision.com/plugins/envision-icon-box-block/#plans` : evibPricingUrl;

export const ajaxHandles = {
	taxonomies: `${namespace}DesignLibraryTaxonomies`,
	templates: `${namespace}DesignLibraryTemplates`,
	import: `${namespace}DesignLibraryTemplateImport`
}