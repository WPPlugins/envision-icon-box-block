const SAFE_URL_PROTOCOLS = ['http:', 'https:', 'mailto:', 'tel:'];

const DISALLOWED_ATTR_KEYS = new Set([
	'style',
	'srcdoc',
	'formaction',
	'dangerouslysetinnerhtml',
	'innerhtml',
	'outerhtml'
]);

const URL_ATTRS = new Set(['href', 'src', 'action', 'formaction', 'xlink:href', 'poster']);

const sanitizeURL = (url) => {
	if (typeof url !== 'string') {
		return '';
	}

	const trimmed = url.trim();
	if (!trimmed) {
		return '';
	}

	// Strip ASCII control characters and whitespace when checking the scheme.
	// eslint-disable-next-line no-control-regex
	const compact = trimmed.replace(/[\x00-\x20\x7f]+/g, '');
	if (!compact) {
		return '';
	}

	if (compact.startsWith('#')) {
		return trimmed;
	}

	if ((compact.startsWith('/') && !compact.startsWith('//')) || compact.startsWith('./') || compact.startsWith('../')) {
		return trimmed;
	}

	const hasExplicitScheme = /^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(compact);
	if (!hasExplicitScheme && !compact.startsWith('//')) {
		return trimmed;
	}

	try {
		const base = typeof window !== 'undefined' && window.location?.origin ? window.location.origin : 'https://example.invalid';
		const parsed = new URL(trimmed, base);
		return SAFE_URL_PROTOCOLS.includes(parsed.protocol.toLowerCase()) ? trimmed : '';
	} catch {
		return '';
	}
};

export const sanitizeAdvancedAttributes = (attrs = {}) => {
	if (!attrs || typeof attrs !== 'object' || Array.isArray(attrs)) {
		return {};
	}

	const clean = {};
	Object.entries(attrs).forEach(([key, value]) => {
		if (typeof key !== 'string') {
			return;
		}
		if (value === null || value === undefined || typeof value === 'object' || typeof value === 'function') {
			return;
		}

		const trimmedKey = key.trim();
		const lowerKey = trimmedKey.toLowerCase();

		if (DISALLOWED_ATTR_KEYS.has(lowerKey) || /^on[a-z0-9_-]+$/i.test(trimmedKey)) {
			return;
		}

		if (!/^[a-zA-Z_:][a-zA-Z0-9_.:-]*$/.test(trimmedKey)) {
			return;
		}

		if (URL_ATTRS.has(lowerKey)) {
			const safeUrl = sanitizeURL(String(value));
			if (!safeUrl) {
				return;
			}
			clean[trimmedKey] = safeUrl;
			return;
		}

		clean[trimmedKey] = value;
	});

	return clean;
};
