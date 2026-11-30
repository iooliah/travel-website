# Travel Website – European Destinations

A multi-page travel website presenting holiday destinations in **Italy, Spain and France**, built with plain **HTML, CSS and JavaScript** (no frameworks).

## Pages
- **Home** (`pagprincipala.html`): video header, an interactive SVG map, an animated route on a Canvas and a photo gallery
- **Italy / Spain / France** (`italia.html`, `spania.html`, `franta.html`): destinations, landmarks and local food
- **Contact** (`contact.html`): a contact and review form

## Features
- **Login / logout**: credentials are checked against `users.json`, loaded with the Fetch API. The session is kept in `localStorage`, and protected pages send visitors who aren't logged in back to the home page.
- **Interactive SVG map**: built from JavaScript with the DOM API. Clicking a country opens its page.
- **Canvas animation**: an arrow travels along the route Home → Italy → Spain → France.
- **Reviews**: the contact form is validated with regular expressions (name and message length). Reviews are saved in `localStorage` and can be deleted.
- **“Did you know?” quiz**: the answer is saved in `localStorage` and restored when the page is visited again.
- **UI interactions**: a show/hide gallery, dropdown submenus, a blur overlay for the login panel, and keyboard shortcuts (`p` / `m`) to make the text larger or smaller.

## Running it
Open `pagprincipala.html` through a local server, for example VS Code Live Server. The login uses `fetch()`, which doesn't work when the page is opened directly from disk (`file://`).

## Note
`users.json` contains demo accounts only. A real site would check credentials on a server.
