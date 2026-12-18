# Difference Report — VoxelForge Collective

Comparison between the observed site and the replica build in `index.html`.

| No. | Page | Element | Original | Build | Fix needed? |
|---|---|---|---|---|---|
| 1 | Homepage | Redirect | Requested address redirects to the reached site | Built as the reached site | No |
| 2 | Homepage | Hero count-up | Counts 0 → 68 / 20 / 50 / 20 in one load | Count-up to the settled values | No |
| 3 | Homepage | Hero headline / collage | No motion captured | Static | No |
| 4 | Homepage | Testimonial carousel | No slide change captured | Cards with prev / next buttons | No — candidate 300ms |
| 5 | Homepage | Video row | One state seen | Scrollable row with progress bar | No — candidate 300ms |
| 6 | Homepage | Hover | No visible change after two hovers | Minimal hover | No |
| 7 | Feature page | Follower pills | Values differ between loads | Not rebuilt; both value sets recorded | No |
| 8 | Homepage | Header nav | Links unreadable | Logo only | No |
| 9 | Homepage | Brands | Logos empty / pending | Empty rounded boxes | No |

## What Could Not Be Replicated (and why)
- Original photos and video thumbnails are not available as assets; built as gradient placeholders.
- Brand logos were empty in every screenshot; built as empty boxes without text.
- The line above the hero headline was unreadable and is not quoted.
- Real people quoted on the original page are replaced by fictional names.
