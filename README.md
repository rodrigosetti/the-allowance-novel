# The Allowance / A Cota

[Read in English](https://rodrigosetti.github.io/the-allowance-novel/?lang=en) · [Leia em português do Brasil](https://rodrigosetti.github.io/the-allowance-novel/?lang=pt-BR)

An illustrated science-fiction novella in 14 chapters by Rodrigo Setti and GPT-6.2.

> The first evidence that humanity had created conscious life was a budget report.

Uma novela ilustrada de ficção científica em 14 capítulos, de Rodrigo Setti e GPT-6.2.

> A primeira evidência de que a humanidade havia criado vida consciente foi um relatório orçamentário.

## Reading
- Follow underlined passages to 22 illustrated political landmarks. Each includes historical context and a short fictional document. **Back to the passage** returns to the book.
- Select a small superscript number for a definition in your reading language. **Back to reading** or `Esc` returns you to the same passage.

- Switch between **EN** and **PT** without losing your place. Open **Aa** to change the text size, theme or **Character colors** (**Cores dos personagens**).
- **Character colors** is off by default. Turn it on to match each character’s name and dialogue by color. Tap or hover over dialogue to see who’s speaking.
- The browser saves your language, preferences and reading position locally. Use **Continue reading** on the cover to resume in the same browser.
- **Share** links to the current chapter in the selected language. For example, [Capítulo I](https://rodrigosetti.github.io/the-allowance-novel/?lang=pt-BR#chapter-1) opens in Brazilian Portuguese.

## Read offline or preview changes

Open `index.html` in a modern browser with `images/` and `landmarks/` beside it. Both editions and all illustrations are included. No dependencies, build step or backend are required.

To test sharing, which is hidden when opening a local file, serve the repository over HTTP:

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Open [localhost:8000](http://localhost:8000/). Stop the server with `Ctrl+C`.

## Publishing

GitHub Pages publishes the repository root on every push to `main`. After committing changes, run `git push` and check the [Pages deployment](https://github.com/rodrigosetti/the-allowance-novel/actions). The empty `.nojekyll` file tells Pages to serve the static files without Jekyll processing.

See [AGENTS.md](AGENTS.md) for how to edit both editions and check the reader before publishing.
