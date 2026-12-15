# PRIDE — Even Rocks Crack

An interactive poetry seminar exhibition built with React, Vite, Tailwind CSS, Framer Motion, and Lucide React.

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite. Create a production build with `npm run build` and preview it with `npm run preview`.

## Replace the film

In `src/App.jsx`, find the `VIDEO_SOURCE` constant and replace its URL with the path or URL of the finished film. For a local video, add it under `public/media/` and use a path such as `/media/pride-film.mp4`. The film panel retains its poster image, custom play/pause button, and fullscreen control.

## Seminar details

Edit the seminar fields and member list directly in the page. Changes are saved in this browser using local storage.

## Notes

Photography is loaded from Unsplash and the temporary video uses MDN's public sample media. Internet access is needed for those assets and the hosted font families.
