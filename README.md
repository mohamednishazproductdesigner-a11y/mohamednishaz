# Mohamed Nishaz | Portfolio

Version 8, including the homepage Explore my thinking button and the updated Circlo demo.

## Run locally

Open this extracted folder in Codex. All editable source files are in dist. No build, API key or dependency installation is required. Run this command from the folder containing this README.

    python3 -m http.server 8000 --bind 127.0.0.1 --directory dist

On Windows, replace python3 with py. Open http://127.0.0.1:8000/ and press Ctrl+C in the terminal to stop the server.

## Edit

- dist/index.html contains the home, Story and Thinking views.
- dist/style.css and dist/main.js handle the main layout, interactions and project gallery.
- dist/story.js manages hash navigation and Story interactions. See dist/story.css for styling.
- dist/thinking.js and dist/thinking.css control the interactive process, Circlo demo and PickMe walkthrough.
- dist/case-studies/ contains nine HTML pages, some with embedded media. Shared files include case-study-shell.js, media-preview.js and study-mobile.css.
- dist/assets/ includes the CV, images, videos, font and license.

## Check changes

Open /#about, /#thinking and /#projects. Try the homepage button, switch the Circlo plan type, and open a project. Check narrow and wide layouts.

## Deploy

Publish dist as the web root on a static host. Leave the build command empty. The original private hosting configuration and Git history are excluded. This copy includes the CV and contact details. Set access permissions separately on your host before sharing.
