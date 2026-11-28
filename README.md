# PC Phone Finder website

Source of the PC Phone Finder (폰 파인더) homepage and privacy policy, published with GitHub Pages.

- `index.html` — one-button download page (English / Korean, picked from the browser language). On a PC the button points to the Windows app, on a phone to Google Play.
- `privacy/` — privacy policy for the Android app, the Windows app and this site
- `assets/` — shared style, language switcher and icon

When the store pages are live, put their links in `window.PPF_LINKS` near the bottom of `index.html`. The button switches from "coming soon" to a real download link automatically.
