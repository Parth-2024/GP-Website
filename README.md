# Global Podium Technologies website

Next.js 16, React 19, Tailwind CSS 4 and a three.js scene.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build, then: npm start
npm run lint
```

## Consultation emails

Copy `.env.example` to `.env.local` and fill in the Resend values. Until then the form tells visitors that sending is unavailable and shows the email address instead.

## Where things are

| To change | Edit |
| --- | --- |
| Company name, email, phone, office address, menu | `src/data/site.ts` |
| Services, use cases, service questions | `src/data/services.ts` |
| Client projects (appear on the Use cases page once added) | `src/data/projects.ts` |
| Process steps | `src/data/process.ts` |
| Homepage questions | `src/data/faqs.ts` |
| Colours, type, page animation | `src/app/globals.css` |
| 3D shapes | `src/components/stage/formations.ts` |
| 3D lighting, framing, movement | `src/components/stage/Scene.tsx`, `Cells.tsx`, `Podium.tsx` |

## How the 3D works

One canvas sits behind every page. Each section names the shape it wants (`<StageSection formation="cloud">`), and the same hexagonal cells rearrange into it on the graphics card. Phones and slower computers get fewer cells. Visitors who prefer reduced motion get still shapes, and without WebGL a flat emblem is shown. All text is ordinary HTML.

Keep `three` at 0.187.x until `postprocessing` supports a newer version.

`_previous-site/` holds the earlier website and is not part of the build. It can be deleted once it is no longer needed.
