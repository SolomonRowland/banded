# Putting Genorae online

Genorae is a plain static site, so GitHub Pages can host it for free.

1. **Turn on GitHub Pages.** Repository > Settings > Pages. Under "Build and deployment" choose
   Source: **Deploy from a branch**, Branch: **main**, folder: **/ (root)**, then Save. After a
   minute the app is live at `https://<user>.github.io/genorae/`.
2. **Add it to a phone.** Open that address in Safari (iPhone) or Chrome (Android), then
   Share > **Add to Home Screen**. The Genorae icon is used automatically.
3. **Optional: sign-in and sharing.** Follow [SUPABASE.md](SUPABASE.md), then put the project URL
   and anon key in `js/config.js`.
