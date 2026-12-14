# Lior Trumpet Academy website

Live site: https://liortrumpetacademy.github.io/

The site is a static site on GitHub Pages. There is no build step on the server: every file in this repository is served as it is.

## Languages and addresses

| Language | Address | Code in the files | Translation file |
|---|---|---|---|
| English (default) | `/` | `en` | `i18n-en.js` |
| Japanese | `/ja/` | `ja` | `i18n-ja.js` |
| Korean | `/ko/` | `ko` | `i18n-ko.js` |
| Simplified Chinese | `/zh-cn/` | `zh-Hans` | `i18n-zh-cn.js` |
| Traditional Chinese | `/zh-tw/` | `zh-Hant` | `i18n-zh-tw.js` |
| Indonesian | `/id/` | `id` | `i18n-id.js` |
| Hindi | `/hi/` | `hi` | `i18n-hi.js` |
| Filipino | `/fil/` | `fil` | `i18n-fil.js` |
| Malay | `/ms/` | `ms` | `i18n-ms.js` |
| Tamil | `/ta/` | `ta` | `i18n-ta.js` |

- Every language has its own real page (`ja/index.html` and so on), so refreshing or sharing a language address always works and search engines can index each language.
- The language menu (globe button, top right) links to these pages and remembers the choice in the browser (`localStorage`, key `lta-lang`). A visitor who picked a language and later opens the main address is sent to that language. Nobody is redirected by location.
- The old address form `/?lang=ja` still works and leads to `/ja/`.
- The Indonesian, Hindi, Filipino, Malay and Tamil pages say that the books are in English, without promising a translated edition.
- Every page has its own title, description, `canonical` link, `hreflang` links to all ten languages plus `x-default`, and Open Graph tags. `sitemap.xml` lists all ten pages with their alternates; `robots.txt` points to it.

## Files

| File | What it holds |
|---|---|
| `index.html`, `ja/index.html`, `ko/index.html`, `zh-cn/index.html`, `zh-tw/index.html` | The pages. Same layout; the text inside is already in the page's language. |
| `i18n-*.js` | All texts, one file per language. |
| `products.js` | Every product: price, cover and purchase link for each language edition. |
| `lang.js` | The language menu and the logic that picks the right edition of each product. |
| `sitemap.xml`, `robots.txt` | For search engines. |

Pictures, previews and videos stay in the main folder. The language pages reach them with `../`, so nothing is copied.

## Editing a translation

1. Open the translation file, for example `i18n-ja.js`.
2. Find the text by searching for a few words of it. Each text has a key, such as `"t045"`. The same key holds the same sentence in every language file, so `"t045"` in `i18n-en.js` shows the English original.
3. Change only the text between the quotation marks. Keep any tags such as `<b>…</b>` or `<a href="…">…</a>` exactly as they are.
4. Upload the changed file. The page picks up the new text when it loads.

Keys that start with `j_` are texts used by the scripts (the quiz, "Look inside", the note about missing editions, the page title `j_title` and description `j_desc`).

Note: the language pages also contain their text directly, for search engines. After many text edits, ask for the pages to be generated again so that search results show the newest wording too. Visitors always see the newest text either way.

## Adding a translated edition of a book

When a translated edition is ready on Gumroad, open `products.js`, find the product, and fill in its language block. Example for the Beginner book in Japanese:

```js
ja: { url: 'https://liortrumpetacademy.gumroad.com/l/XXXXX', status: 'available' },
```

Optional fields in the same block: `title`, `price` (for example `'$12'`), `cover` (an image file name in the main folder), `previews` (a list of image file names).

Use the block of the right language: `ja` Japanese, `ko` Korean, `zh-Hans` Simplified Chinese, `zh-Hant` Traditional Chinese, `id` Indonesian, `hi` Hindi, `fil` Filipino, `ms` Malay, `ta` Tamil. If a language has no block yet, copy one and change the code.

As soon as a language block has a `url`:
- the buy buttons on that language page go to the new edition;
- the "coming soon" note under that product disappears;
- when every product has its edition, the yellow banner at the top disappears too.

Never change the English `url` of a product: those are the live Gumroad links.

## Adding a new book

1. Add the product to `products.js`, copying an existing entry and giving it a new key (for example `'etudes'`), with its English Gumroad link.
2. Add the book's card to `index.html` (copy an existing card). On the buy link put `data-product="etudes"`, and `data-note` if the "coming soon" note should appear under it.
3. Give every visible text in the new card a new key, for example `data-i18n="t200"`, and add `"t200"` with its text to all ten translation files.
4. Ask for all language pages to be generated again, or copy the card into the four language pages with the translated text.

## Checklist after a change

- Open each language address and refresh it: the page loads, pictures show.
- Buy buttons open the correct Gumroad page.
- "Look inside", the "Which book is right for me?" quiz, the videos and the lesson booking link work.
- The language menu opens with a mouse click and with the keyboard (Tab, Enter, arrow keys, Escape).
