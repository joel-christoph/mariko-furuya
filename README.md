# Website of Mariko Furuya

Japanese teacher, 古屋まり子. Twenty languages, 186 pages. No cookies, no paid service.

Address: https://joelchristoph.org/mariko-furuya/

This repository is public. Anyone can read what is written here.

日本語の説明は[下](#日本語の説明)にあります。

## Change a price, the contact details or the photo

1. Open https://github.com/joel-christoph/mariko-furuya/edit/main/settings.json
2. Change the number, or the text between the quotation marks.
3. Click "Commit changes". The site rebuilds itself in about two minutes.

Only people with access can change the files. Mariko needs a free GitHub account and an invitation for this: https://github.com/joel-christoph/mariko-furuya/settings/access

| Setting | Effect |
|---|---|
| `public` | `false` asks search engines to stay away. `true` lets them list the site. |
| `searchLanguages` | Languages that search engines may list. All twenty are in the list. Take out a code such as `"it"` to hide that language from them. |
| `siteUrl` | Web address of the site. Change it when there is a domain. |
| `indexNowKey` | After each change, Bing and other search engines hear which pages are new (https://www.indexnow.org). This key proves that the message comes from the site. |
| `googleVerification` | Code from Google Search Console that proves the ownership of the site, see "Let Google list the site". |
| `contact.whatsapp` | Number of the WhatsApp buttons, with the country code. Empty: no WhatsApp buttons. |
| `contact.email` | The form writes a finished email to this address. You can write the address as usual. The stored one is encoded, because this repository is public. |
| `contact.formEndpoint` | Address of the free translation service, see the next section. The form then sends the message by itself. |
| `contact.bookingUrl` | Address of an outside calendar. The red buttons then open it in place of the calendar on the site. |
| `booking` | The calendar on the site, see "Bookings". |
| `payments` | Ways to pay, see "Take payments". |
| `photo` | File name of the portrait. Upload the file first: https://github.com/joel-christoph/mariko-furuya/upload/main/photo |
| `video` | File name of a short film. Upload the file first (25 MB at most): https://github.com/joel-christoph/mariko-furuya/upload/main/media |
| `availability` | One line about free places, per language. Example: `{"es": "Quedan dos horas libres los martes."}` |
| `pricesYear` | Year in the sentence under the prices, for example "Prices for 2027". Change it together with the prices. |
| `prices` | All prices on all pages, in euros. `oneTrip` and `twoTrip` are the six travel lessons, `oneLive` and `twoLive` the twelve lessons before a move to Japan, `kidsTwo` two siblings, `textHour` the correction of texts. |
| `groups` | Groups with a date. Example: `[{"level": "zero", "start": "2027-02-02", "time": "19:00", "places": 4}]`. Empty: the site offers a waiting list. |
| `reviews` | Rating and number of reviews on Superprof and Tusclasesparticulares. `linkPlatforms`: `true` links to both pages. Do this only when their prices match the site. |
| `testimonials` | Quotes that students have allowed. Example: `[{"name": "Ana, Valencia", "text": {"es": "«…»", "en": "“…”"}}]` |
| `legal` | Tax number and address for the privacy page. The name and the email address are always there. |

## Bookings

Visitors choose up to three times on the site, in their own time zone. The message to Mariko contains the times in Spanish time and a link. The link opens a page that writes the answer in the visitor's language: Mariko chooses one time and sends the text. This works without any account.

The times come from `booking` in `settings.json`:

| Setting | Effect |
|---|---|
| `hours` | Teaching hours of each day in Spanish time. Example: `"tue": "10:00-13:00 16:00-21:00"`. Empty: no lessons on that day. |
| `closed` | Days without lessons. Example: `["2027-04-02"]` |
| `noticeHours` | Hours between the request and the earliest lesson |
| `days` | How many days ahead the calendar goes |
| `cal` | User name at Cal.com. With it, the free times come from Mariko's calendar and a lesson is booked at once. |

Bookings at once, free for one person:

1. Open https://cal.com/signup and sign in with Mariko's Google account.
2. Connect Google Calendar: https://app.cal.com/apps/google-calendar. Times with an appointment are then no longer offered.
3. Write the teaching hours: https://app.cal.com/availability
4. Make one event type of 30 minutes with Google Meet: https://app.cal.com/event-types. Turn "Requires confirmation" off.
5. Open https://github.com/joel-christoph/mariko-furuya/edit/main/settings.json and write the user name between the quotation marks of `cal`. For the page cal.com/mariko it is `mariko`. Click "Commit changes".

If Cal.com does not answer, the site goes back to the request by message. If the form cannot run at all, a WhatsApp link and the email address take its place, so nothing a visitor types is ever sent by itself.

## Take payments

Every language has a payment page, for example https://joelchristoph.org/mariko-furuya/es/pagar/. Search engines do not list it. The end of the address chooses what is paid: `#twoMonth` for the monthly plan for two, `#85` for 85 euros.

Without an account, the page asks Mariko for the bank details by WhatsApp or email. She sends them herself, so no account number is on the site. The other ways appear as soon as they are set:

| Setting in `payments` | Effect |
|---|---|
| `bizum` | Phone number for Bizum |
| `paypal` | Name at PayPal.Me. For paypal.me/mariko it is `mariko`. |
| `portal` | Address of the Stripe customer portal, where students stop a monthly plan |
| `stripe` | Own payment links, only if you do not use the steps below. Example: `{"oneMonth": "https://buy.stripe.com/…"}` |

Cards, Apple Pay and Google Pay through Stripe:

1. Mariko opens an account herself: https://dashboard.stripe.com/register. Stripe asks for her identity document, tax number, address and bank account. Nobody else types these.
2. She writes her tax number and address under `legal` in `settings.json`, or sends them to Joel. Spanish law asks for both on a site that sells.
3. She invites Joel as a developer: https://dashboard.stripe.com/settings/team
4. Make a key at https://dashboard.stripe.com/apikeys. Allow "Write" for Products, Prices and Payment Links, and "None" for all the rest.
5. Paste the key at https://github.com/joel-christoph/mariko-furuya/settings/secrets/actions/new with the name `STRIPE_KEY`. GitHub hides it from everyone. Never write it into a file.
6. Open https://github.com/joel-christoph/mariko-furuya/actions/workflows/payments.yml and click "Run workflow". It makes one payment link for every price and puts the card button on the payment pages. Do this again after a change of prices.
7. Turn on the customer portal: https://dashboard.stripe.com/settings/billing/portal. Copy its link into `portal`.

## Mariko's own page

https://joelchristoph.org/mariko-furuya/sensei/ is in Japanese. It writes messages to students in all twenty languages: confirm a lesson, offer another time, propose the plan, ask for a payment, remind, announce a new price, ask for a review, offer a gift card. The texts are in https://github.com/joel-christoph/mariko-furuya/edit/main/src/replies.mjs. The page stores nothing except the link for the video call, and only in Mariko's browser.

## Correct the texts on the page

Add `?fix` to the address of any page, for example https://joelchristoph.org/mariko-furuya/ja/?fix. Tap a text, write the right one and go on to the next page. "Joelに送る" shares the whole list.

## Use an own domain

1. Buy the domain. Then make these records at the seller: four A records for `@` with 185.199.108.153, 185.199.109.153, 185.199.110.153 and 185.199.111.153, and one CNAME record for `www` with joel-christoph.github.io
2. Open https://github.com/joel-christoph/mariko-furuya/settings/pages, write the domain under "Custom domain" and click "Save". Tick "Enforce HTTPS" as soon as it can be ticked.
3. Change `siteUrl` in `settings.json` to the new address, with `https://` and a `/` at the end.
4. Take the second "Sitemap" line out of https://github.com/joel-christoph/joel-christoph.github.io/edit/main/robots.txt and add the new address to Search Console.

The old address then leads to the new one, so printed QR codes go on working.

## Receive every message in Japanese

The form already adds a summary in Japanese to every message: goal, level, number of people, hours in Spanish time. The last link opens Mariko's page. There she can paste the visitor's own words and read them in Japanese.

One free step makes this automatic. A small script in Mariko's Google account then translates each message and sends it to her Gmail, Japanese first. Visitors no longer need an email program.

1. Sign in to Mariko's Google account and open https://script.new
2. Delete the sample text. Paste the text of this file: https://raw.githubusercontent.com/joel-christoph/mariko-furuya/main/service/form.gs
3. Save. Choose the function `test` at the top and click "Run". Google asks for permission. It also warns that the app is not verified, because the script is your own. Continue with "Advanced". A sample message arrives in Gmail.
4. Click "Deploy", "New deployment", type "Web app". Execute as "Me". Access: "Anyone". Click "Deploy" and copy the web address that ends in `/exec`.
5. Open https://github.com/joel-christoph/mariko-furuya/edit/main/settings.json and paste the address between the quotation marks of `formEndpoint`. Click "Commit changes".

Google allows 100 emails a day and 5,000 translations a day in a free account: https://developers.google.com/apps-script/guides/services/quotas

For messages that people write directly to Gmail, choose Japanese as the display language: https://mail.google.com/mail/u/0/#settings/general. Gmail then offers a translation above each message in another language and can always translate that language.

## Let Google list the site

Search engines may list the site since 30 December 2026 (`public` is `true`). Bing and other search engines hear about each change by themselves. Google finds the list of all pages through the second "Sitemap" line in https://joelchristoph.org/robots.txt. After a change of address, correct that line: https://github.com/joel-christoph/joel-christoph.github.io/edit/main/robots.txt

Search Console is faster. It also shows which pages Google lists and which searches bring visitors. Set it up once:

1. Open https://search.google.com/search-console and sign in.
2. Choose "URL prefix", type `https://joelchristoph.org/mariko-furuya/` and click "Continue".
3. Google may ask for a proof of ownership. Choose "HTML tag" and copy the code between the quotation marks after `content=`. Open https://github.com/joel-christoph/mariko-furuya/edit/main/settings.json, paste the code between the quotation marks of `googleVerification` and click "Commit changes". Wait two minutes, then click "Verify".
4. Open "Sitemaps" on the left, type `sitemap.xml` and click "Submit".

## Make a gift card

A request for a gift says what is given, to whom and by which day. Its last link opens Mariko's page with the request for payment. After the payment, a second link there opens the card with the names filled in.

Without a request, open https://joelchristoph.org/mariko-furuya/card/. Write the names, choose the gift and the language, and save the card as a PDF. The page is in Japanese. Nobody finds it through a search engine, and it stores nothing. Keep a list of the card numbers.

## Names in katakana

The page "Your name in Japanese" takes its names from one list: https://github.com/joel-christoph/mariko-furuya/edit/main/src/names.mjs. Each entry is a name and its katakana. In Spanish and Catalan, a name that is not on the list is written by its sound. In the other languages, the page then offers to ask Mariko.

## Print the hand-outs and the poster

Each sheet ends with the free lesson and a QR code that opens the site.

| Sheet | Ready PDF |
|---|---|
| Twelve travel phrases, for travel agencies | https://joelchristoph.org/mariko-furuya/es/japones-para-viajar.pdf |
| Hiragana and katakana, for schools and libraries | https://joelchristoph.org/mariko-furuya/es/tabla-hiragana-katakana.pdf |
| Poster in Spanish, A4 | https://joelchristoph.org/mariko-furuya/es/poster.pdf |
| Poster in Valencian, A4 | https://joelchristoph.org/mariko-furuya/ca/poster.pdf |

The two sheets also exist in Valencian, English, German, French and Dutch. The button "PDF" on their pages opens them.

The files are in the folder `handouts`. They contain the web address. After a change of address, open the page of the sheet, or https://joelchristoph.org/mariko-furuya/es/poster/ for the poster. Print it as a PDF and replace the file with the same name: https://github.com/joel-christoph/mariko-furuya/upload/main/handouts

## Add your voice

The site uses the automatic voice of the visitor's device. Some devices have no Japanese voice. A recording works on all of them. Upload the files with these names to https://github.com/joel-christoph/mariko-furuya/upload/main/media (MP3, M4A or WAV).

| File | Sentence |
|---|---|
| `ramen.mp3` | ラーメンはおいしかったです。 |
| `ramen1.mp3` | ラーメンはからかったです。 |
| `ramen2.mp3` | ラーメンはからくなかったです。 |
| `ramen3.mp3` | ラーメンはおいしくなかったです。 |
| `kyoto-1.mp3` | この電車は京都に行きますか。 |
| `kyoto-2.mp3` | いいえ、次の電車です。 |
| `phrase-1.mp3` to `phrase-12.mp3` | The twelve travel phrases, in the order of the page |
| `work-1.mp3` to `work-4.mp3` | The four phrases on the page for companies |
| `live-1.mp3` to `live-4.mp3` | The four phrases on the page about living in Japan |

## Languages and texts

Spanish, Valencian/Catalan, English, German, French, Dutch and Japanese have the full site. Thirteen more languages have a shorter one: Italian, Portuguese, Polish, Romanian, Czech, Hungarian, Swedish, Danish, Norwegian, Finnish, Greek, Ukrainian, Russian. Corrections by native speakers are welcome.

Each language has one file: https://github.com/joel-christoph/mariko-furuya/tree/main/src/content

Words in braces such as `{oneMonth}` take their value from `settings.json`.

## Build the site on a computer

You need Node 20 or later and Python 3 with `fonttools` and `brotli`.

```
pip install fonttools brotli
node build.mjs
```

The result is in the folder `docs`. `node rates.mjs` reads the exchange rates of the European Central Bank into `rates.json`. GitHub does this at each change and every Monday. Visitors outside the euro area see the approximate price in their currency. The folder `share` holds the pictures that appear when someone shares a link (1200 by 630 pixels).

## Fonts and pictures

TeX Gyre Schola (GUST Font License), C059 for Greek and Cyrillic (AGPL with font exception), Klee One and Zen Kaku Gothic New (SIL Open Font License). The licence texts are in the folder `fonts`.

Joel Christoph supplied the prints, the drawings and the portrait.

## 日本語の説明

### 料金・連絡先・写真の変え方

1. https://github.com/joel-christoph/mariko-furuya/edit/main/settings.json を開きます。
2. 数字、または引用符の中の文字を変えます。
3. 「Commit changes」を押します。2分ほどでサイトに反映されます。

変更には、GitHub の無料アカウントと、このサイトへの招待が必要です。招待がないときは、変えたい内容を Joel に伝えてください。

2026年12月30日から、Google などの検索に表示される設定です（`public` が `true`）。税番号（NIF）と住所は、`legal` に入れるとプライバシーのページに表示されます。

### 生徒さんへの文章を作る

https://joelchristoph.org/mariko-furuya/sensei/ を開くと、予約の返事、お支払いのお願い、値上げのお知らせなどを20の言葉で作れます。サイトから届くメッセージの最後のリンクからも開きます。

### サイトの文章を直す

https://joelchristoph.org/mariko-furuya/ja/?fix を開き、直したい文を押して、正しい文を書きます。最後に「Joelに送る」を押します。ほかの言葉のページでも、アドレスの最後に `?fix` を付けると使えます。

### 予約できる時間

`settings.json` の `booking` の `hours` が、曜日ごとの時間（スペイン時間）です。お休みの日は `closed` に入れます。変えたいときは Joel に伝えてください。

### カード払いと自動の予約

https://joelchristoph.org/mariko-furuya/sensei/ の下に手順があります。身分証、NIF、口座の番号は、ご自分で Stripe の画面に入れてください。

### ギフト券を作る

お支払いを確認したあと、https://joelchristoph.org/mariko-furuya/card/ を開き、お名前と贈るものを入れて、PDFで保存します。この画面は検索に出ません。入力した内容も保存されません。番号とお名前は、ノートに控えておいてください。

### 名前のカタカナを直す

「あなたの名前を日本語で」のページの一覧は、https://github.com/joel-christoph/mariko-furuya/edit/main/src/names.mjs で直せます。

### お問い合わせを日本語で受け取る

どの言語で書かれたメッセージにも、日本語のまとめ（ご用件、レベル、人数、スペイン時間での希望の日時）が付きます。最後のリンクを開いて本文を貼り付けると、日本語で読めます。

次の設定を一度だけ行うと、日本語訳が先に書かれたメールが Gmail に自動で届きます。無料です。

1. ご自分の Google アカウントで https://script.new を開きます。
2. 初めから入っている文字を消し、https://raw.githubusercontent.com/joel-christoph/mariko-furuya/main/service/form.gs の内容を貼り付けて保存します。
3. 上の関数の欄で「test」を選び、「実行」を押します。許可の画面では「詳細」から進みます。自作のスクリプトなので「確認されていません」と表示されます。見本のメールが届けば成功です。
4. 「デプロイ」、「新しいデプロイ」、「ウェブアプリ」の順に選びます。実行するユーザーは「自分」、アクセスできるユーザーは「全員」にして「デプロイ」を押し、`/exec` で終わるアドレスをコピーします。
5. `settings.json` の `formEndpoint` の引用符の中にそのアドレスを貼り付け、「Commit changes」を押します。招待がないときは、アドレスを Joel に送ります。

Gmail に直接届くメールについては、表示言語を日本語にしておくと、外国語のメールの上に翻訳の案内が出ます。設定は https://mail.google.com/mail/u/0/#settings/general です。

### 印刷物

どの紙にも、無料レッスンの案内とQRコードが入っています。

- 旅行フレーズ（旅行会社向け）：https://joelchristoph.org/mariko-furuya/es/japones-para-viajar.pdf
- ひらがなとカタカナの表（学校、図書館向け）：https://joelchristoph.org/mariko-furuya/es/tabla-hiragana-katakana.pdf
- ポスター（スペイン語）：https://joelchristoph.org/mariko-furuya/es/poster.pdf
- ポスター（バレンシア語）：https://joelchristoph.org/mariko-furuya/ca/poster.pdf

### 声を入れる

上の表のファイル名で録音を `media` に入れると、自動音声からご本人の声に替わります。
