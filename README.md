# Portfolio film: LinkedIn post

Text and cover images for my portfolio film on LinkedIn.

- `post/linkedin-post.txt`: the text that goes with the film
- `covers/`: LinkedIn cover images, 1584 x 396 pixels
- `covers/source/`: the scripts that draw the covers

My work: https://www.behance.net/_trp

## Which cover is which

| File | Text on the cover |
|---|---|
| `cover-frames.png` | Creative Lead: Brand, web and video, with AI in the workflow |
| `cover-timeline.png` | Creative Lead, on an edit timeline |
| `cover-logo-to-final-cut.png` | Creative Lead: From first logo to final cut |
| `cover-script-to-screen.png` | Creative Lead: From script to screen (older) |
| `cover-1-multimedia-expert.png` | Multimedia Expert (first set) |
| `cover-2-creative-lead.png` | Creative Lead (first set) |
| `cover-3-content-producer.png` | Content Producer (first set) |

## Make the covers again

This needs Node.js.

```
cd covers/source
npm install
npx playwright install chromium
npm run build
```
