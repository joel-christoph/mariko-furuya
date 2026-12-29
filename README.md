# Website of Mariko Furuya

Japanese teacher, 古屋まり子. Seven languages, 68 pages. No cookies, no paid service.

Address: https://joelchristoph.org/mariko-furuya/

This repository is public. Anyone can read what is written here.

## Change a price, the contact details or the photo

1. Open https://github.com/joel-christoph/mariko-furuya/edit/main/settings.json
2. Change the number, or the text between the quotation marks.
3. Click "Commit changes". The site rebuilds itself in about two minutes.

| Setting | Effect |
|---|---|
| `public` | `false` asks search engines to stay away. `true` lets them list the site. |
| `siteUrl` | Web address of the site. Change it when there is a domain. |
| `contact.email` | The form opens a finished email to this address. You can write the address as usual. The stored one is encoded, because this repository is public. |
| `contact.whatsapp` | Adds a WhatsApp button to the form. Write the number with the country code. |
| `contact.bookingUrl` | Address of an online calendar. The red buttons then open it. |
| `contact.formEndpoint` | Address of a form service. The form then sends the message by itself and also asks for an email address. |
| `photo` | File name of the portrait. Upload the file first: https://github.com/joel-christoph/mariko-furuya/upload/main/photo |
| `video` | File name of a short film. Upload the file first (25 MB at most): https://github.com/joel-christoph/mariko-furuya/upload/main/media |
| `availability` | One line about free places, per language. Example: `{"es": "Quedan dos horas libres los martes."}` |
| `prices` | All prices on all pages, in euros. |
| `reviews` | Rating and number of reviews on Superprof and Tusclasesparticulares. |
| `testimonials` | Quotes that students have allowed. Example: `[{"name": "Ana, Valencia", "text": {"es": "«…»", "en": "“…”"}}]` |
| `legal` | Tax number and address, shown on the privacy page. |

## Add your voice to the mini lesson

The mini lesson uses the automatic voice of the visitor's device. A recording replaces it. Upload the files with these names to https://github.com/joel-christoph/mariko-furuya/upload/main/media

| File | Sentence |
|---|---|
| `ramen.mp3` | ラーメンはおいしかったです。 |
| `ramen1.mp3` | ラーメンはからかったです。 |
| `ramen2.mp3` | ラーメンはからくなかったです。 |
| `ramen3.mp3` | ラーメンはおいしくなかったです。 |
| `kyoto-1.mp3` | この電車は京都に行きますか。 |
| `kyoto-2.mp3` | いいえ、次の電車です。 |

## 料金・連絡先・写真の変え方

1. https://github.com/joel-christoph/mariko-furuya/edit/main/settings.json を開きます。
2. 数字、または引用符の中の文字を変えます。
3. 「Commit changes」を押します。2分ほどでサイトに反映されます。

`public` を `true` にすると、Google などの検索に表示されます。ミニレッスンの音声は、上の表の名前で MP3 を `media` に入れると、自動音声からご本人の声に替わります。

## Change a text

Each language has one file: https://github.com/joel-christoph/mariko-furuya/tree/main/src/content

Words in braces such as `{oneMonth}` take their value from `settings.json`.

## Build the site on a computer

You need Node 20 or later and Python 3 with `fonttools` and `brotli`.

```
pip install fonttools brotli
node build.mjs
```

The result is in the folder `docs`. The folder `share` holds the pictures that appear when someone shares a link (1200 by 630 pixels).

## Fonts and pictures

TeX Gyre Schola (GUST Font License), Klee One and Zen Kaku Gothic New (SIL Open Font License). The licence texts are in the folder `fonts`.

Joel Christoph supplied the prints, the drawings and the portrait.
