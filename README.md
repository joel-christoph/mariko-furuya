# Website of Mariko Furuya

Japanese teacher, 古屋まり子. Six languages, 52 pages. No cookies, no paid service.

This repository is public. Anyone can read what is written here.

## Change a price, the contact details or the photo

1. Open https://github.com/joel-christoph/mariko-furuya/edit/main/settings.json
2. Change the number, or the text between the quotation marks.
3. Click "Commit changes". The site rebuilds itself in about two minutes.

| Setting | Effect |
|---|---|
| `public` | `false` asks search engines to stay away. `true` lets them list the site. |
| `contact.email` | Shows an email button. The form opens a finished email. |
| `contact.whatsapp` | Shows a WhatsApp button. Write the number with the country code. |
| `contact.formEndpoint` | Address of a form service. The form then sends the message by itself. |
| `prices` | All prices on all pages, in euros. |
| `reviews` | Rating and number of reviews on Superprof and Vos Cours. |
| `photo` | File name of a portrait. Upload the file first: https://github.com/joel-christoph/mariko-furuya/upload/main/photo |
| `legal` | Tax number and address, shown on the privacy page. |
| `siteUrl` | Web address of the site. Change it when there is a domain. |

## 料金・連絡先・写真の変え方

1. https://github.com/joel-christoph/mariko-furuya/edit/main/settings.json を開きます。
2. 数字、または引用符の中の文字を変えます。
3. 「Commit changes」を押します。2分ほどでサイトに反映されます。

`public` を `true` にすると、Google などの検索に表示されます。

## Change a text

Each language has one file: https://github.com/joel-christoph/mariko-furuya/tree/main/src/content

Words in braces such as `{private}` take their value from `settings.json`.

## Build the site on a computer

You need Node 20 or later and Python 3 with `fonttools` and `brotli`.

```
pip install fonttools brotli
node build.mjs
```

The result is in the folder `docs`. After a change to a page title on the home page, make new share pictures for the folder `share` (1200 by 630 pixels).

## Fonts

TeX Gyre Schola (GUST Font License), Klee One and Zen Kaku Gothic New (SIL Open Font License). The licence texts are in the folder `fonts`.
