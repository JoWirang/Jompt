# Replica Specification — Harbor Signal

- Fullscreen fictional game named Harbor Signal; no routes or URL changes.
- Initial white loader with teal rising diagonal, title sky/island scene, three-line `HAR / BOR / SIG`, yellow BEGIN, diagonal wipe, LOADING, then a no-text hand-drawn street scene.
- Street composition: curving uphill road; grey-green buildings; turquoise vending machine; orange-rim convex mirror; traffic cone; orange right-arrow parking sign; central rear-view character in white top, dark skirt, orange shoes, red bag.
- Use inline CSS illustration, generic sans. No game physics or game UI.
- Observed original loader: 8 frames, each in a 1s cycle, 0–0.875s delays. Preview uses a short practical 1.2-second load rather than 10–25 seconds. Remaining animation timing not recorded.
- Single self-contained HTML file, inline CSS/JS. No external files, image tags, media, header/footer, login, cookie banner, page copy, HUD, or other controls. Scroll does nothing. Add reduced-motion fallback.
- Desktop only was observed; responsive sizing may scale scene artwork but must not add visible labels or features.
