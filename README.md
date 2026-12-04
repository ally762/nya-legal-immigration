# NYA Legal & Immigration Services — website

One unified website for NYA Immigration Services and NYA Legal & Notary Services (Toronto): regulated immigration consulting, licensed paralegal representation and notary services.

Built with plain HTML, CSS and JavaScript, plus Three.js for the hero particles and the interactive globe.

## Pages

- Home, About, Resources, Contact, Legal, 404
- 3 practice hubs: `immigration/`, `paralegal/`, `notary/`
- 19 service pages inside those folders

## Preview locally

Any static server works, for example:

```
python -m http.server 5173
```

Then open http://localhost:5173.

## Editing content

All text, services, FAQs, guides and image references live in `build/content.mjs`. Layout lives in `build/partials.mjs` and `build/pages.mjs`. After a change, regenerate every page:

```
node build/build.mjs
```

Styles are in `assets/css/main.css` and scripts in `assets/js/`. Those files are served as they are and need no rebuild.

## Notes

- The hero video and photographs are loaded from Pexels (free licence). Replace them with the firm's own media when available.
- The founder portrait is a placeholder until a headshot is supplied.
- The booking form opens the visitor's email app (mailto). Connect a form service such as Formspree to receive submissions directly.
- Add RCIC, LSO and notary licence numbers before launch.
