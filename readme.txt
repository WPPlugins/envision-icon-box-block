=== Icon Box Block - Add Responsive SVG Icons and Icon Boxes ===
Contributors: pluginenvision
Donate link: https://www.buymeacoffee.com/pluginenvision
Tags: block, icon box, svg icons, icon library, responsive block
Requires at least: 6.6
Tested up to: 7.2
Stable tag: 0.04
Requires PHP: 7.4
License: GPLv3 or later
License URI: https://www.gnu.org/licenses/gpl-3.0.html

Add SVG icons and icon boxes in the block editor. Choose from 4,000+ icons and style their size, color, and hover effects.

== Description ==

**Icon Box Block** adds an icon to your page and gives you full control over the box around it. Search more than 4,000 Font Awesome and Bootstrap icons, pick one, and set its size and colors.

Use it for services, features, contact details, process steps, or social links.

Only the icon you choose is added to the page. Visitors never download the full icon library or an icon font.

[View demos and plans](https://pluginenvision.com/plugins/envision-icon-box-block/) | [Get support](https://pluginenvision.com/support/)

= Free features =

* **Icon picker** with search and style filters: 2,046 Font Awesome Free icons and 2,050 Bootstrap Icons.
* **Accessible label** that describes the icon to screen readers.
* **Icon size, color, and hover color.**
* **Box width, height, and alignment.**
* **Responsive:** set sizes and alignment for desktop, tablet, and mobile, or hide the block on a device.
* **Backgrounds and overlays** for the normal and hover states.
* **Borders, radius, and shadows**, also on hover.
* **Scroll animations:** fade, flip, slide, and zoom.
* **Transforms:** move, rotate, scale, and skew.
* **Custom CSS** for each block.

= Pro features =

* **Image icons:** use your own image, with fitting options.
* **Separate icon width and height.**
* **Icon shadows** with several layers.
* **Hover and looping transforms.**
* **Glass effects:** backdrop filters and overlay blend modes.
* **More animation control:** offset, easing, repeat, and diagonal fades.
* **More layout control:** element order for each device, custom cursors, and HTML attributes.

= How to use =

1. In the block editor, add the **Icon Box** block.
2. Pick an icon and write a short label for screen readers.
3. Set the size and colors in the **General** tab, and the box design in the **Style** tab.


== Installation ==

1. In your dashboard, go to **Plugins > Add New**, search for the plugin, and click **Install Now**. You can also upload the ZIP file there.
2. Click **Activate**.
3. Edit a post or page and add the **Icon Box** block.


== Frequently Asked Questions ==

= Will this slow down my site? =
The icon library is used only in the editor. The page contains just the SVG code of the icon you picked.

= Which icons are included? =
Font Awesome Free 6.6.0 and Bootstrap Icons 1.11.3, more than 4,000 in total. They are included in the plugin and are not loaded from another site.

= Can I use my own image as an icon? =
Yes, with Pro.

= Can icons have different sizes on phones? =
Yes. Icon size, box size, and alignment can be set for desktop, tablet, and mobile.

= Is the icon accessible? =
Yes. Add a label in the block settings and screen readers will read it.

= Where can I get help? =
Ask in the [support forum](https://wordpress.org/support/plugin/envision-icon-box-block/) or contact [Plugin Envision support](https://pluginenvision.com/support/).


== Screenshots ==

1. Icons
2. Settings


== Changelog ==

= 0.04 - 30th December 26 =
* **New:** Dashboard link on the Plugins page.
* **Security:** SVG icons are now cleaned before they are shown.
* **Fix:** Opting out now fully stops usage reports to Freemius.
* **Fix:** A typo in Custom CSS no longer breaks other styles on the page.
* **Fix:** Icon boxes with a scroll animation no longer stay hidden on fast or cached pages.
* **Fix:** Screen readers now read the names of the Z-Index and Opacity fields.
* **Fix (Pro):** Custom HTML attributes are now added to the icon box.
* **Improve:** Redesigned dashboard with an illustrated start guide, an easier support page, and clearer pricing.
* **Update:** The block now uses the plugin logo as its icon in the editor.
* **Update:** Requires WordPress 6.6 or newer.

= 0.03 - 29th July 26 =
* **Fix:** Block styles and scripts now correctly load inside the Gutenberg editor iframe when a block is first inserted from the block library.
* **Update:** SDK updated for better plugin management.

= 0.02 - 4th June 26 =
* **New:** Support for Image Icons (Upload custom images as icons).
* **New:** Independent Width & Height controls for flexible icon sizing.
* **New:** Enhanced Icon Shadow controls with multi-layer support.
* **New:** Advanced CSS Transforms (Hover & Infinite/Loop animations).
* **New:** Professional Entrance Animations for improved engagement.
* **New:** Admin Dashboard providing a centralized interface.
* **Fix:** Data sanitization and input validation to address security vulnerabilities.

= 0.01 - 6th Aug 25 =
* **Initial Release:** Core SVG Icon Box functionality with responsive design.
* **New:** Integrated SVG Icon Picker with easy customization.
* **New:** Advanced styling tab for Padding, Margin, Background, and Border customization.


== External Services ==

The blocks themselves work without any outside service. The plugin uses these services for its admin features:

= WordPress.org Plugins API =
When an administrator opens the Welcome page of the plugin dashboard, the "Extend your Website" card asks WordPress.org for a list of other plugins by Plugin Envision and loads their icons. No site content, license keys, or account data are sent.

* Service: [WordPress.org Plugins API](https://api.wordpress.org/)
* Privacy: [WordPress.org Privacy Policy](https://wordpress.org/about/privacy/)

= Freemius =

The Free version uses Plugin Envision's bundled Freemius Lite integration, not the official Freemius WordPress SDK. The opt-in is optional and can be skipped.

If an administrator selects **Allow & Continue**, the plugin sends Freemius the administrator's name and email; the site URL, title, and language; the WordPress and PHP versions; the plugin identifier, slug, and version; the integration version; a generated site identifier; and whether the site runs on localhost. Freemius may then email the administrator about security and feature updates, educational content, and occasional offers. The installed plugins and themes list is never sent.

While both permissions below are on, the plugin tells Freemius when it is activated, deactivated, or deleted, and when the plugin, WordPress, PHP, or language version changes. An administrator can opt out at any time with the **Opt Out** link on the Plugins page, separately for communication (name and email) and diagnostic information. The choice is sent to Freemius, and these reports then stop.

When the plugin is deactivated, an optional survey asks for the reason. The reason and any comment are saved on the site and sent to Freemius only if the plugin is then deleted, with only the generated site identifier if the administrator did not opt in or opted out. Skipping the survey sends no reason.

Upgrade links on the Pricing page open Freemius Hosted Checkout (`checkout.freemius.com`) in a new browser tab.


* Service: [Freemius](https://freemius.com/)
* Terms: [Freemius Terms of Service](https://freemius.com/terms/)
* Privacy: [Freemius Privacy Policy](https://freemius.com/privacy/)


== Third-Party Libraries ==

All libraries are included in the plugin. None are loaded from a CDN.

* **Font Awesome Free** 6.6.0 icons (CC BY 4.0, by Fonticons, Inc.): icon picker. [Source](https://fontawesome.com/), [License](https://fontawesome.com/license/free)
* **Bootstrap Icons** 1.11.3 (MIT): icon picker. [Source](https://github.com/twbs/icons)
* **AOS (Animate On Scroll)** 2.3.4 (MIT): scroll animations on the front end. [Source](https://github.com/michalsnik/aos)
* **Immer** 11.2.26 (MIT): updates block settings in the editor. [Source](https://github.com/immerjs/immer)
* **Ace** 1.45.2 (BSD-3-Clause) and **React Ace** 15.0.0 (MIT): the Custom CSS editor in the block settings. [Ace source](https://github.com/ajaxorg/ace-builds), [React Ace source](https://github.com/securingsincity/react-ace)
* **diff-match-patch** 1.0.5 (Apache-2.0), **fast-equals** 5.4.3 (MIT), and **prop-types** 15.8.1 (MIT): used by React Ace. [diff-match-patch source](https://github.com/JackuB/diff-match-patch), [fast-equals source](https://github.com/planttheidea/fast-equals), [prop-types source](https://github.com/facebook/prop-types)
* **React Router** 7.18.8 (MIT), with cookie 1.1.1 and set-cookie-parser 2.7.3 (both MIT): page navigation in the plugin dashboard. [Source](https://github.com/remix-run/react-router)
* **Plugin Envision Freemius Lite** 1.2.0 (GPLv3 or later, by Plugin Envision), Free version only: the optional opt-in, the opt-out link, and the deactivation survey. It is separate from the official Freemius SDK.


== Source Code ==

The `src` folder contains the readable JavaScript and CSS of this plugin. The files in `build` are compiled from it, together with Plugin Envision's [shared editor components](https://github.com/plugin-envision/bpl-tools), using [@wordpress/scripts](https://www.npmjs.com/package/@wordpress/scripts).

The readable source of Plugin Envision Freemius Lite is in `vendor/fs-lite/src`.
