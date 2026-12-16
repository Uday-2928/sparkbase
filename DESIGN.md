# Sparkbase

Local Vite prototype for creators seeking project funding, mentoring and collaborators.

## Layout

    small wordmark                      fixed navigation
    monochrome writing video with central dot-matrix headline
    audience panels / floating photographs / three steps
    interactive sculpture gallery / project pitches
    FAQ / final invitation / footer links

## Implementation

Vanilla JS, Three.js and CSS. styles/tokens.css defines black, paper, grey and white. display.js draws custom rounded lettering. Body copy uses Arial. Anton is reserved for the wordmark. art.js loads near the gallery. Drafts use localStorage.

2026-12-16 — Follow the Fitlab Business page composition. Use color photos for floating and project cards, small navigation pills and compact centered copy. Honor reduced motion for the scroll effects and sculptures.

## Photographs

Unsplash photographs. The closing image is rendered in grayscale.

- [ink](https://images.unsplash.com/photo-1455390582262-044cdead277a)
- [writer](https://images.unsplash.com/photo-1450101499163-c8848c66ca85)
- [code](https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d)
- [film](https://images.unsplash.com/photo-1485846234645-a62644f84728)
- [team](https://images.unsplash.com/photo-1519389950473-47ba0277781c)
- [plan](https://images.unsplash.com/photo-1531403009284-440f080d1e12)
- [web](https://images.unsplash.com/photo-1517694712202-14dd9538aa97)
- [camera](https://images.unsplash.com/photo-1492691527719-9d1e07e534b4)
- [desk](https://images.unsplash.com/photo-1488190211105-8b0e65b80b4e)
## Motion

motion.js animates the audience panels and five floating photographs based on page position. The hero uses a silent, looping cut of [Person Writing on a Paper by Mikhail Nilov](https://www.pexels.com/video/person-writing-on-a-paper-8872970/). Playback stops offscreen and defaults to paused for reduced motion. The gallery contains the knot and the stacked tiles.
