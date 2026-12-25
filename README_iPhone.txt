RUSTFALL ON THE iPHONE, FULL SCREEN (A HOME SCREEN APP)

Inside Claude the game plays in a frame of Claude's viewer, and Safari never lets a web page take the whole
iPhone screen. Opened from its own web address and added to the Home Screen, it opens like an app: the whole
screen, no browser bars, its own icon - and after the first time it plays with no network too.

These files are the whole game (put them all together, in one folder, as they are):
  index.html  rustfall-wasm.js  manifest.webmanifest  sw.js  apple-touch-icon.png  icon-192.png  icon-512.png

1. PUT THEM ON THE WEB (once). Any free host of plain files will do; for example GitHub Pages:
   - on github.com (a free account), make a new repository, say "rustfall", Public;
   - "Add file" > "Upload files": drop the seven files, then "Commit changes";
   - Settings > Pages > Build and deployment: Source "Deploy from a branch", Branch "main" and "/ (root)", Save;
   - a minute or two later the game is at  https://YOUR-NAME.github.io/rustfall/
   (It must be https and the files must be served, not opened from the phone's Files app.)
2. ON THE iPHONE: open that address in Safari, tap Share (the square with the arrow), "Add to Home Screen", Add.
3. Start Rustfall from its icon: it fills the screen. Hold the phone sideways.

A new version: upload the new files over the old ones (the same names) - ALL OF THEM TOGETHER: the page
(index.html), the game (rustfall-wasm.js) and sw.js belong to one another. The app takes the new version the next
time it is opened with a network, or comes back to the front while the demo runs or the menu is up. It asks the
server every time whether a file has changed, so a new page does not come with an old copy of the game; and should
an old copy of the game come all the same, the page still gives every speed of the demo, X0.5 too, and fetches the
game afresh.
The Home Screen app keeps its own saved game and best score, apart from Safari's and Claude's.
