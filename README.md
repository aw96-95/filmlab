# FilmLab

Give your photos a film look in the browser. Add a photo, tap a recipe, save. Tap the recipe again to adjust it.

- Suggests recipes that suit your photo, such as portraits, pets, food, landscapes or night shots
- Simple names by default, such as Soft & warm. Pro view shows all 121 recipes by film name
- Grain, glow, light and colour controls for every recipe
- Photos are recognised and edited on your device and never uploaded
- Light and dark mode
- Add it to your Home Screen to use it like an app, even offline

## How it works

The app is in `index.html`: plain HTML, CSS and JavaScript with no build step. `eyes.js` holds the weights for the photo recogniser and loads when a photo is opened. The recipes are in the `PUBLISHED` list, and photos are processed with WebGL.

## Credits

Recipe settings were published by their authors, most of them by Ritchie Roesch of [Fuji X Weekly](https://fujixweekly.com). Tap a recipe twice and scroll to the end of its settings to see its author.

The settings were collected from [adrianzzk/fujifilm-recipes](https://github.com/adrianzzk/fujifilm-recipes), [kekopeko/film-dial](https://github.com/kekopeko/film-dial) (which builds on [Open Fuji Recipes](https://github.com/matthieurobin/open-fuji-recipes), Apache 2.0), [honza/film-simulations](https://github.com/honza/film-simulations) and [jwdaniells/fuji](https://github.com/jwdaniells/fuji).

The recogniser uses [MobileNet v1](https://github.com/tensorflow/tfjs-models/tree/master/mobilenet) by Google (Apache 2.0) and the tiny face detector from [face-api.js](https://github.com/justadudewhohacks/face-api.js) (MIT). See `THIRD-PARTY-LICENSES.txt`.

Start screen photo by [David Emrich](https://unsplash.com/photos/A9mr3TPoj0k) on Unsplash.

The film looks are approximations, not Fujifilm's own processing. Not affiliated with or endorsed by Fujifilm, Kodak or any other company named. Product names are trademarks of their owners.
