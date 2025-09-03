# Forget about this site

Browser page action button that deletes cookies, local storage, browsing history and download history for the current website.

## Manifest V3 Compatibility

This version has been updated to be fully compatible with **Chrome Manifest V3** and **Firefox Manifest V3** standards. Key changes from the original Manifest V2 version include:

- **Service Worker Background**: The background script now runs as a service worker instead of a persistent background page
- **Action API**: Replaced the deprecated `page_action` with the new `action` API
- **Scripting API**: Updated to use `chrome.scripting` for content script injection
- **Permissions**: Added `scripting` permission and updated to MV3-compliant permission handling
- **Cross-browser Support**: Maintained compatibility with both Chrome and Firefox

## Add to your browser

- [Mozilla Firefox](https://addons.mozilla.org/addon/forget-about-this-site/)
- [Google Chrome](https://chrome.google.com/webstore/detail/forget-about-this-site/okiohagmnigihpbleoloddfldckiknea)

_Note: The above links are for the original extension. This updated version is available in this repository for self-hosting or submission to app stores._

## Options

<img src="screenshot.png" alt="Forget about this site" width="508">

## Build instructions

Clone or download this repository and open the checkout dir in a shell.

```
# Install npm packages
npm ci

# Build for Firefox
npm run firefox.build

# Build for Chrome
npm run chrome.build
```
