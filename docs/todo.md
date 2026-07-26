# TODO / Ideas

- [ ] Model a custom cursor in Blockbench, matching the site's aesthetic, to replace the default OS cursor.
- [ ] Make the ghost less obnoxious for reading text (e.g. dampen tracking intensity/movement when cursor sits over text content).
- [ ] BUG: ghost (and presumably the whole 3D scene) doesn't render at all on an older Samsung phone — page/text load fine, canvas shows nothing. Ruled out: unconditional preloading of the 8 hidden desktop models (fixed, didn't resolve it). Next steps: check WebGL support/console errors on that device directly, consider a no-WebGL fallback (just show the page with no 3D layer instead of silently blank).
