# Prabash Rathnayaka — engineering portfolio

[Visit the portfolio](https://prabashmalhara.github.io/)

My portfolio covers embedded systems, real-time computing and application engineering at the University of Peradeniya. The research section links the seL4 experiment logs to their original commits and separates QEMU timer measurements from network tests.

## Run locally

From the repository root, run the following command with Python 3.

```sh
python3 -m http.server 8080 --bind 127.0.0.1
```

Open [the local homepage](http://127.0.0.1:8080/) and stop the server with Ctrl+C. No package installation or build step is required.

## Maintain the site

- Edit the portfolio, links and structured data in `index.html`.
- Adjust the responsive layout and focus styles in `assets/css/portfolio.css`.
- The mobile menu in `assets/js/navigation.js` supports Escape and restores focus to its button. Without JavaScript the links remain visible.
- The portrait is `prabash-profile.jpeg`. The site icon is `favicon.svg`.
- Keep `404.html`, `robots.txt` and `sitemap.xml` at the root.

## Review and publish

Check the menu at 320 px, 840 px and desktop widths. Tab through each link, check the project evidence and confirm both email and phone destinations. Preview the error page at `/404.html`.

Push a feature branch, review its diff and merge into `main`. Check the GitHub Pages deployment in Actions, then verify the live homepage and a missing URL. The site uses GitHub Pages at the domain root.

[GitHub](https://github.com/prabashmalhara) · [LinkedIn](https://www.linkedin.com/in/prabash-rathnayaka-4072a330a/)
