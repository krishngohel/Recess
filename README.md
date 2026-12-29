# Recess Website

The download page for Recess (formerly Studywork), a Windows and Mac app for Texas practice from Kindergarten to Grade 12. It is plain HTML, CSS and a little script, served by GitHub Pages from `main`.

- Downloads link to `releases/latest/download/<stable name>` on this repo, so a new release never needs a page change. Keep the asset names `Studywork-Setup-x64.exe` and `Studywork-Portable-x64.exe`. The release script also uploads `Studywork-universal.dmg`; the page no longer links it because that Mac build is old.
- The repo was renamed from Studywork-Website to Recess. GitHub redirects the old release URLs, which installed apps use to find updates. The site is served at https://krishngohel.github.io/Recess/.
- The sizes on the page are written by hand. Update them if a release changes them noticeably.
- The look follows the app's `src/renderer/theme.css`. The logo files in `img/` are copies of `src/renderer/brand/`.
- Screenshots in `img/` come from the app with made-up students. Retake them when the app's screens change.
- `404.html` is served by GitHub Pages for missing paths.
