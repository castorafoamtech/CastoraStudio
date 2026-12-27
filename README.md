# Castora Container Studio

3D container configurator for Castora Foam Tech client enquiries.

The website is `index.html`, `styles.css`, `app.js` and `fonts/`. It needs no server, so GitHub Pages serves it from the `main` branch, root folder.

To change it, edit the files in `source/src`, then rebuild `app.js`:

    cd source
    npm install
    node build.mjs

Container types, part names, sizes and counts are in `source/src/data.js`.
