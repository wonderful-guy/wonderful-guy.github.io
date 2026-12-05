# wonderful-guy.github.io

My portfolio site: [wonderful-guy.github.io](https://wonderful-guy.github.io).

One static HTML page with no framework and no external requests. A small inline script adds the project filter and scroll animations; the page reads fine with scripts off. The content lives in [src/data.ts](src/data.ts), the markup in [src/render.ts](src/render.ts), and a small build script writes `dist/index.html`. GitHub Actions builds and deploys it to GitHub Pages on every push to `main`.

## Run it locally

Needs Node 22 or newer.

### macOS

```sh
brew install node@22   # or: nvm install 22
git clone https://github.com/wonderful-guy/wonderful-guy.github.io.git
cd wonderful-guy.github.io
npm install
npm start              # http://localhost:4321
```

### Windows (PowerShell)

```powershell
winget install OpenJS.NodeJS.LTS
git clone https://github.com/wonderful-guy/wonderful-guy.github.io.git
cd wonderful-guy.github.io
npm install
npm start              # http://localhost:4321
```

### Linux

```sh
nvm install 22         # or your distro's Node 22 package
git clone https://github.com/wonderful-guy/wonderful-guy.github.io.git
cd wonderful-guy.github.io
npm install
npm start              # http://localhost:4321
```

## Tests

```sh
npm test
```

The tests check that every project links to its repo, that there is no phone number, street address or personal email on the page, and that the page stays small and self-contained.

## Deploy your own copy

Fork it, rename the repo to `<your-user>.github.io`, edit `src/data.ts`, then in the repo settings set Pages to "GitHub Actions". The next push deploys.

## Author

Built by Roman Baranov. [LinkedIn](https://www.linkedin.com/in/deserwantus) · [Portfolio](https://wonderful-guy.github.io) · [GitHub](https://github.com/wonderful-guy)

## License

MIT © Roman Baranov
