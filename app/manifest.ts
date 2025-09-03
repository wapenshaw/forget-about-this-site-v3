import * as iconImage from './icons/icon.png'

const manifest = {
	manifest_version: 3,
	name: '__MSG_extensionName__',
	description: '__MSG_extensionDescription__',
	version: process.env.npm_package_version,
	homepage_url: process.env.npm_package_homepage,
	default_locale: 'en',
	permissions: ['activeTab', 'tabs', 'browsingData', 'downloads', 'history', 'storage', 'notifications', 'scripting'],
	background: {
		service_worker: '/background.js',
	},
	applications: undefined,
	icons: {
		256: iconImage,
	},
	action: {
		default_icon: {
			256: iconImage,
		},
	},
	options_ui: {
		page: '/options.html',
	},
	commands: {
		_execute_action: {
			suggested_key: {
				default: 'Ctrl+Shift+X',
			},
		},
	},
}

if (process.env.BROWSER === 'firefox') {
	manifest.applications = {
		gecko: {
			id: `${process.env.npm_package_name}@wapenshaw.github.io`,
		},
	}
}

module.exports = JSON.stringify(manifest, null, 2)
