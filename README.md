# David Wong

A static Astro portfolio for David’s custom software work. Edit all portfolio wording in [src/data/projects.ts](src/data/projects.ts), including navigation, homepage and experience text, contact details, project stories, captions, image descriptions, and page titles.

## Local development

Use Node 24. With nvm, run `nvm install` and `nvm use` from the project root.

```sh
npm ci
npm run build
npm run check
npm run preview
```

Open the local preview URL and press Ctrl+C to stop the server. Netlify reads the build command and publish directory from `netlify.toml` and the Node version from `.nvmrc`.

## Review and publish

Open a pull request against `master` in `da-vid/Portfolio`. Netlify creates a deploy preview for the pull request. To publish the same revision to [GitHub Pages](https://da-vid.github.io/Portfolio/review/), update `.github/portfolio-review-revision` on the `gh-pages` branch with its full commit SHA. The Pages workflow builds the review under `/Portfolio/review/`.

After approval, merge the pull request into `master` to trigger the production Netlify deployment.

## Credits

Adapted from [Lucenta](https://github.com/xocothemes/lucenta/tree/4ddbb9b94a0745e5e0ce253cd3e704c17891a9c6) by Andrei Alba. Its MIT notice is in `public/licenses/lucenta.txt`. The self-hosted Epilogue and Mona Sans font files include their licenses.

Project cover photographs are by [Chris Chow](https://unsplash.com/photos/yfF77efTOZY) and [Maria Lin Kim](https://unsplash.com/photos/8RaUEd8zD-U), used under the [Unsplash License](https://unsplash.com/license). The app screenshots show substitutions in a sample Lineup Helper game and a seven-item grocery run in qList.

## Recipe collection

The indexable library lives at `/recipes/` and each dish has its own static page. The homepage links to the project story at `/work/the-recipe-box/`, which leads to the collection. The story uses an AI-generated kitchen scene and a simulated display with the text from The Recipe Box v6. The site builds offline from the public content in `src/data/cookbook.json`. The authoring repository owns the Cooklang files and their private provenance.

To update the collection, use the reviewed public archive from the recipes project.

```sh
python3 scripts/import-recipes.py /path/to/recipes/build/recipe-box.zip
npm run build
npm run check
```

Review the content changes before publishing. The checks verify recipe links, steps, ingredients, and the versioned feed under `/recipes/data/`. The Recipe Box v6 checks that feed directly on launch. Browser bookmarks are local to each origin.
