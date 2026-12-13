# Working on The Allowance / A Cota

`index.html` is the source and the published page. It contains the styles, both editions, and the reader script at the end of the file. Keep it usable offline and under the GitHub Pages subpath `/the-allowance-novel/`. Use relative asset paths and avoid network dependencies.

## Editing the book

- Make focused edits. Many elements occupy long lines; avoid reformatting the entire document or changing prose outside the request.
- Each paragraph has three representations: `data-en-html`, `data-pt-html`, and English fallback content inside `<p>`. `setLanguage()` replaces the content on load, even in English. Keep the English attribute and fallback in sync. Escape markup and quotes for the attribute context; the reader inserts these values as HTML.
- Footnotes live in the `footnotes` array in `index.html`, in reading order. Each entry pairs a paragraph ID with exact English and Portuguese phrases, then the two definitions. `addFootnotes()` marks the first match in a single text node after each language change. If you edit a marked phrase, update its entry too. Keep explanations short and spoiler-free.
- For plain text, use paired `data-en` and `data-pt` attributes. Keep translated `alt` and `aria-label` pairs aligned with the default English attributes. Look for `tr()` in the script for dynamic labels.
- A chapter title appears in the section's `data-title`, `data-title-en` and `data-title-pt`, the heading, and the contents list. Update all affected copies. Check adjacent navigation and reading-time labels when changing chapter structure.
- Keep chapter anchors (`chapter-1`) and paragraph IDs (`c1-p1`) stable. Shared links use the chapter anchor. Resume uses the chapter's zero-based index, paragraph ID and fractional offset in `allowance-v1:position`. Renumbering paragraphs or reordering chapters can send returning readers to the wrong passage.
- Chapter art uses `images/01.webp` through `images/13.webp` with matching files in `images/thumbs/`. When replacing art, update its thumbnail and both alt texts. The cover is `images/cover.webp`.

## Checking changes

There is no package manager or automated reader test suite. Use the [local preview instructions](README.md#read-offline-or-preview-changes) and check the affected behavior in a browser. The built-in Pages workflow publishes files; it does not test the reader.

1. Open `/?lang=en#chapter-1` and `/?lang=pt-BR#chapter-1`. Check the heading, illustration, contents entry and chapter navigation in each language.
2. Switch languages mid-paragraph. Check that the same passage remains in view. Change the text size and theme, then reopen `/` and use **Continue reading** to check saved preferences and position.
3. For layout changes, check narrow and wide viewports, including the dialogs and sticky header. For content changes, open `index.html` offline and check the English fallback with JavaScript disabled.
4. For footnotes, check that each term matches in both languages, then open a marker with the keyboard and verify that Escape and the return button restore focus without scrolling.

Keep `.nojekyll` in the root. A push to `main` publishes the site, so do not push when the request is only to commit.
