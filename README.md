# Website of Mariko Furuya

Japanese teacher, 古屋まり子. Twenty languages, 192 pages. No cookies, no paid service.

Address: https://marikofuruya.com/

日本語の説明は[下](#日本語の説明)にあります。

## Mariko's editing page

https://marikofuruya.com/edit/ is in Japanese and made for a phone. Mariko signs in with a link or with a password of six words. There she changes texts, prices, teaching hours, days off, group dates, photos, reviews, contact details and ways to pay. A press on a day in the month makes it a day off. She records her voice, switches offers off and on, and goes back to an earlier state. A change is online after about a minute.

Set it up once:

1. Open https://marikofuruya.com/edit/#setup. The first link there opens GitHub with a form for a new token. Name, expiry and permissions are filled in. Under "Repository access", choose "Only select repositories" and then `mariko-furuya`. Click "Generate token" and copy it.
2. Go back, paste the token and click "Create the link for Mariko". Send her the message that appears.

The page encrypts the token with the password and stores only the encrypted form (`key.json`). Whoever has the password can change this website and nothing else in the account. To lock everyone out, delete the token: https://github.com/settings/personal-access-tokens. To make a new password, repeat both steps. GitHub deletes a token that nobody has used for a year.

What the page writes: `settings.json`, `edits.json` (corrected texts), `photo/` and `media/`. Each change is one commit that begins with "Mariko:". So before you change files on a computer, always run `git pull`.

A corrected text is stored next to the text it replaces. If somebody later changes that text in `src/content`, the correction has no place any more, and the build says so.

## Change a setting by hand

1. Open https://github.com/joel-christoph/mariko-furuya/edit/main/settings.json
2. Change the number, or the text between the quotation marks.
3. Click "Commit changes". The site rebuilds itself in about a minute.

| Setting | Effect |
|---|---|
| `public` | `false` asks search engines to stay away. `true` lets them list the site. |
| `searchLanguages` | Languages that search engines may list. All twenty are in the list. Take out a code such as `"it"` to hide that language from them. |
| `siteUrl` | Web address of the site. As long as the site is at GitHub Pages, the build there takes the address from the settings of GitHub Pages. |
| `host` | Where the site goes: `"github"` or `"firebase"`, see "Where the site is published". |
| `indexNowKey` | After each change, Bing and other search engines hear which pages are new (https://www.indexnow.org). This key proves that the message comes from the site. |
| `googleVerification` | Code from Google Search Console that proves the ownership of the site, see "Let Google list the site". |
| `contact.whatsapp` | Number of the WhatsApp buttons, with the country code, or Mariko's user name in WhatsApp, for example `"mariko.furuya"`. A number is visible to everybody who presses the button. A [user name](https://faq.whatsapp.com/2535820043482794) keeps it private. Try the button on another phone after the change. Empty: an email button takes the place of each WhatsApp button. |
| `contact.email` | The form writes a finished email to this address. You can write the address as usual. The stored one is encoded, because this repository is public. |
| `contact.formEndpoint` | Address of the free translation service, see "Receive every message in Japanese". The form then sends the message by itself. |
| `contact.bookingUrl` | Address of an outside calendar. The red buttons then open it in place of the calendar on the site. |
| `booking` | The calendar on the site, see "Bookings". |
| `payments` | Ways to pay, see "Take payments". |
| `photo` | File name of the portrait. Upload the file first: https://github.com/joel-christoph/mariko-furuya/upload/main/photo |
| `hero` | Mariko's own photo in place of the print on the first page. The editing page writes it. |
| `hide` | Offers that are switched off, for example `["club", "languages"]`. The page of the offer goes away, and with it every link, price and choice in the form. |
| `video` | File name of a short film. Upload the file first (25 MB at most): https://github.com/joel-christoph/mariko-furuya/upload/main/media |
| `availability` | One line about free places, per language. Example: `{"es": "Quedan dos horas libres los martes."}` |
| `prices` | All prices on all pages, in euros. `oneTrip` and `twoTrip` are the six travel lessons, `oneLive` and `twoLive` the twelve lessons before a move to Japan, `kidsTwo` two siblings, `textHour` the correction of texts. |
| `rules` | Two rules of the weekly plan. Mariko sets both on her price page. `fifthLessonForTwo`: `"month"` writes on all pages that a fifth lesson costs two people a quarter of the month, `"single"` the price of a single lesson. `makeUpDays`: `30` writes that a lesson cancelled in time takes place on another day within 30 days. As long as they are empty and `0`, the site does not mention them. |
| `groups` | Groups with a date. After the first day, a group leaves the site by itself. Example: `[{"level": "zero", "start": "2027-02-02", "time": "19:00", "places": 4}]`. Empty: the site offers a waiting list. |
| `reviews` | Rating and number of reviews on Superprof and Tusclasesparticulares. `linkPlatforms`: `true` links both names to her profiles, in every language. The addresses are in `LINKS` at the top of `src/templates.mjs`. Prices and facts in the profiles should match the site. |
| `testimonials` | Quotes that students have allowed. Example: `[{"name": "Ana, Valencia", "text": {"es": "…", "en": "…"}}]`. A page in another language shows the first one. |
| `legal` | Tax number and address for the privacy page. The name and the email address are always there. |

## Bookings

Visitors choose up to three times on the site, in their own time zone. The message to Mariko contains the times in Spanish time and a link. The link opens a page that writes the answer in the visitor's language: Mariko chooses one time and sends the text. This works without any account.

The times come from `booking` in `settings.json`:

| Setting | Effect |
|---|---|
| `hours` | Teaching hours of each day in Spanish time. Example: `"tue": "10:00-13:00 16:00-21:00"`. Empty: no lessons on that day. |
| `periods` | Other hours for some days. Example: `[{"from": "2027-03-01", "to": "2027-03-20", "utc": [420, 780]}]`. The two numbers are minutes after midnight in UTC, here 7:00 to 13:00. On these days the calendar offers these hours in place of the usual ones. A weekday without lessons stays free. The editing page writes this list from the times that Mariko enters. |
| `closed` | Days without lessons. Example: `["2027-04-02"]` |
| `yearly` | Holidays that return every year, month and day. Example: `["01-01", "01-06", "12-25"]` |
| `noticeHours` | Hours between the request and the earliest lesson |
| `days` | How far the calendar goes, in whole weeks: `28` shows four weeks. The first is the week of the first free time. |
| `cal` | User name at Cal.com. With it, the free times come from Mariko's calendar and a lesson is booked at once. |

Bookings at once, free for one person:

1. Open https://cal.com/signup and sign in with Mariko's Google account.
2. Connect Google Calendar: https://app.cal.com/apps/google-calendar. Times with an appointment are then no longer offered.
3. Write the teaching hours: https://app.cal.com/availability
4. Make one event type of 30 minutes with Google Meet: https://app.cal.com/event-types. Turn "Requires confirmation" off.
5. Open https://github.com/joel-christoph/mariko-furuya/edit/main/settings.json and write the user name between the quotation marks of `cal`. For the page cal.com/mariko it is `mariko`. Click "Commit changes".

If Cal.com does not answer, the site goes back to the request by message. If the form cannot run at all, a WhatsApp link and the email address take its place, so nothing a visitor types is ever sent by itself.

## Take payments

Every language has a payment page, for example https://marikofuruya.com/es/pagar/. Search engines do not list it. The end of the address chooses what is paid: `#twoMonth` for the monthly plan for two, `#85` for 85 euros. The address follows the choice on the page. So a reload and a copied link keep it. A code that the page does not know, such as `#twomonth`, shows a sentence and no total. The buttons work as soon as the visitor chooses a lesson. The sentence is in `src/content` under `pay.badLink`.

At the end of the page, students stop a plan or withdraw from the contract. What is paid every month (weekly plan, children, group) has both choices and an example with its own price (`pay.stopP`, `pay.stopEx`). For a single lesson, a course, the reading club and another amount, only the withdrawal in the first 14 days is left (`pay.withdrawP`).

The site gives only the names of the ways to pay. Mariko's phone number for Bizum, her PayPal address and her account number are private. They must never stand in this repository. `contact.whatsapp` stays empty until she has a user name there. A visitor asks for the details by message. The link in the message opens Mariko's own page with the finished reply. She writes her details there once, and only her own device keeps them.

The other ways appear as soon as they are set:

| Setting in `payments` | Effect |
|---|---|
| `ways` | What the site says besides bank transfer: `["bizum", "paypal"]`. Mariko ticks both on her editing page. |
| `bizum` | A phone number for Bizum that everybody may see. Leave it empty for a private number. |
| `paypal` | Name at PayPal.Me, visible to everybody. For paypal.me/mariko it is `mariko`. |
| `card` | One payment link of Stripe for all prices. The payment page adds the amount, so a new price needs no new link. |
| `stripe` | Payment links for single prices, for example a subscription for the monthly plan: `{"oneMonth": "https://buy.stripe.com/…"}`. Such a link has a fixed amount. After a change of the price, make a new one. |
| `portal` | Address of the Stripe customer portal, where students stop a subscription. Only together with `stripe`. |

The build checks the form of each address and leaves out a wrong one, also test links.

Cards, Apple Pay, Google Pay and Bizum through Stripe. Mariko does this herself, the same steps are on her editing page. Nobody else types her documents, tax number or bank account.

1. She opens an account with the address of the site: https://dashboard.stripe.com/register
2. She sets what students may see: the address of the site, no phone number, and a postal address that may be public, because receipts show it. https://dashboard.stripe.com/settings/public
3. She switches on Bizum: https://dashboard.stripe.com/settings/payment_methods
4. She makes one link where customers choose what to pay, in euros and without a fixed amount: https://dashboard.stripe.com/payment-links/create/customer-chooses-pricing
5. She pastes the link on her editing page. The card button is online after about a minute.

No key of her Stripe account is stored here. Whoever can change this website cannot reach her money. Nobody needs such a key for the site, so never paste one into a file or into the settings of GitHub.

## Mariko's own page

https://marikofuruya.com/sensei/ is in Japanese. It writes messages to students in all twenty languages: confirm a lesson, offer another time, propose the plan, ask for a payment, remind, ask for a review, offer a gift card, invite to a group. In the languages that Mariko speaks, it also writes an offer for a company. The texts are in https://github.com/joel-christoph/mariko-furuya/edit/main/src/replies.mjs. The page stores the link for the video call and Mariko's payment details, and only in her own browser.

## Correct the texts without the password

Add `?fix` to the address of any page, for example https://marikofuruya.com/ja/?fix. Tap a text, write the right one and go on to the next page. A browser that is signed in to the editing page shows the button このページを直す on every page, which does the same. There, the button at the bottom publishes the corrections. In any other browser it shares the list with Joel.

## The domain

marikofuruya.com is registered at Spaceship since 30 December 2026, with automatic renewal and private owner data. The old address joelchristoph.org/mariko-furuya leads to it, so older links and printed QR codes go on working.

| Where | What is set |
|---|---|
| https://console.firebase.google.com/project/hanamaru-web/hosting/sites | The site `hanamaru-web` with the addresses `marikofuruya.com` and `www.marikofuruya.com`. The second one leads to the first |
| https://www.spaceship.com/application/advanced-dns-application/ | One A record for `@`: 199.36.158.100. One CNAME record for `www`: `hanamaru-web.web.app`. TXT records: the proof for Firebase (`@`, `hosting-site=hanamaru-web`), the proof for Google Search (`@`) and `_dmarc` with `v=DMARC1; p=reject` |
| https://www.spaceship.com/application/domain-list-application/ | "Email Forwarding": every message to an address that ends in @marikofuruya.com goes to Mariko's Gmail |

The build writes the address on all pages, in the QR codes and in the PDFs. After another change of the domain, write the new address as `siteUrl` in `settings.json` and as `DOMAIN` in `.github/workflows/site.yml`. Then connect it as in steps 6, 7 and 9 of the next section.

A browser keeps the key of the editing page for each address separately. So Mariko signs in once more after a change of the domain.

## Where the site is published

`host` in `settings.json` decides it. The workflow "Site" does the rest after each change.

| `host` | Effect |
|---|---|
| `"github"` | The site goes to GitHub Pages. As soon as the secret `FIREBASE_KEY` exists, a test copy also goes to Firebase, at an address that ends in `web.app`. Search engines leave the copy out. |
| `"firebase"` | The site goes to Firebase Hosting, a service of Google, and there to the domain itself. `www` leads there too. The page about privacy says that the site is on Google's servers. The repository can be private. As long as it is public, GitHub Pages still gets each version, for the way back. |

The program is `firebase/publish.mjs`. Its first lines hold the rules for the server: what it sends with each file, and how long a browser may keep the file. Google stores the last ten versions. The workflow knows the mark of the program and stops if it is different. After a change in the program, write the new mark into the workflow: `sha256sum firebase/publish.mjs`.

Why Firebase: GitHub Pages is [not meant for a business](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits), and without a paid plan it needs a public repository. Cloudflare is free too, but internet providers in Spain [block many of its addresses during football matches](https://ooni.org/post/2026-laliga-collateral/).

The way to Firebase, free of charge. The site went it on 1 January 2027 and stayed online during all steps.

1. Open https://console.firebase.google.com/ and create a project. It needs no Google Analytics, no Gemini and no payment card.
2. Open https://console.firebase.google.com/project/_/hosting, choose the project, click "Get started" and go through to the end. Nobody has to run the commands that Google shows there.
3. Open https://console.firebase.google.com/project/_/settings/serviceaccounts/adminsdk and click "Generate new private key". The browser saves a file.
4. Paste the whole text of this file at https://github.com/joel-christoph/mariko-furuya/settings/secrets/actions/new with the name `FIREBASE_KEY`. Then delete the file, because whoever has it can change the site.
5. Run the workflow: https://github.com/joel-christoph/mariko-furuya/actions/workflows/site.yml. The step "Publish at Firebase" shows the address of the test copy.
6. Run it again with a tick at "Connect the domain at Firebase". The same step now lists the records that the domain needs.
7. Add only the TXT records of the list at https://www.spaceship.com/application/advanced-dns-application/. They prove the ownership and prepare the certificate. Repeat step 6 until it shows `OWNERSHIP_ACTIVE` and `CERT_ACTIVE` for marikofuruya.com, and until Google's server answers for it with 200.
8. Write `"firebase"` as `host` in `settings.json` and wait until the workflow is done. Visitors still see the site at GitHub.
9. At Spaceship, replace the four A records and the CNAME record with the ones of the list. Now the visitors come to Firebase. Repeat step 6 after an hour: it shows `HOST_ACTIVE`.
10. Take the custom domain out of https://github.com/joel-christoph/mariko-furuya/settings/pages, and delete the TXT record that begins with `_github-pages-challenge`. The one that begins with `hosting-site` stays for ever.

Google deletes a connected domain that does not lead to Firebase within 30 days. Step 6 connects it again.

The way back: keep the repository public, enter the domain at https://github.com/joel-christoph/mariko-furuya/settings/pages again and write `"github"` as `host`. Then replace the A record of `@` with four: 185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153. The CNAME record of `www` becomes `joel-christoph.github.io`.

In a private repository, the key of the editing page needs one more right to see whether a publication has failed. Open https://github.com/settings/personal-access-tokens, choose the token, click "Edit" and add "Actions: Read-only".

## What protects the site

- Every page begins with rules for the browser. It runs only scripts from this site and the ones that the build has written into the page. Foreign code cannot run, so it cannot read the key of the editing page or change an amount. `guard` in `build.mjs` writes the rules. The addresses of Cal.com and of the form service go in by themselves when they are switched on in `settings.json`. Any other outside service needs its address there, or the browser blocks it.
- The editing page does not use its key inside a frame of another site.
- The key of the editing page can change files in this repository only. It cannot change the workflows or the settings of GitHub.
- The workflow builds the site in a job that sees no secret and may not change anything. The publication runs in a job of its own. There, the key of Firebase meets only one program, and the workflow knows its mark. So nobody can take that key with a changed file.
- Every building block of GitHub in the workflow has its exact mark. An update happens only when somebody writes a new mark.
- No key of a payment account is stored here. Mariko's account at Stripe or PayPal stays hers alone.
- When a payment link, the PayPal name or a contact detail in `settings.json` changes, the workflow "Payment details" opens an issue that mentions Joel, and GitHub sends it to him. So nobody can lead payments to another account unnoticed.
- The rule "Keep main" stops everyone from deleting the branch `main` or overwriting its history, so every change can be undone: https://github.com/joel-christoph/mariko-furuya/settings/rules. In a private repository, GitHub applies such rules only with a paid plan.
- The build checks the settings. It leaves out a value that could become code on a page, and its log says which one.
- The record `_dmarc` tells mail programs to reject emails that only pretend to come from the domain. A service that sends emails from @marikofuruya.com, for example a mailbox at Spaceship, needs its own SPF and DKIM records first. Without them, its emails are rejected as well.
- The publication installs two programs for the fonts. `fonts/requirements.txt` fixes their versions and marks, so a changed copy is refused.
- The site has no server and no database. A message goes from the visitor's own email or WhatsApp to Mariko.

## What the form asks

The form asks for what the request needs. The first question is what the visitor is interested in (`contact.goal` and `contact.goals`). The end of the address chooses it, and the links to the other languages keep that choice. When the visitor chooses something else on the contact page, the address changes with it. So a reload and a copied link keep the choice. Names and texts never go into an address.

| Request | Address | Questions |
|---|---|---|
| Lesson | `contact/?goal=1` | Times, level, number of people. For children, the name of a parent or guardian |
| Company or school | online course `contact/?goal=6`, workshop `contact/?goal=6&what=workshop` | Number of people, name and company, day, purpose |
| Gift | `contact/?goal=9&gift=1` | Gift, for whom, from whom, day |
| Waiting list | `contact/?wait=group` or `contact/?wait=club` | Level, number of people |
| Another language | `contact/?goal=10`, with a choice `contact/?goal=10&language=fr` | Times, language, level from A1 to B2, number of people |

A waiting list, an online course or a workshop appears at the top of the form, with its price. In the message it is a line of its own, in the visitor's language and in Japanese: `Waiting list: Group of 3 to 6` and `順番待ち：グループ`. The note belongs to the visitor alone. So a deleted or changed note takes nothing away from the request.

Next to this line stands a link to the other way: a private lesson in the place of a waiting list, a workshop in the place of an online course, and back. Not every answer goes with a waiting list. The reading club is for people from N2, children have lessons of their own, and both lists are for Japanese. So the list ends when a visitor chooses "from zero", "for my children" or a level below N2 in the form of the club, "for my children" in the form of the group, or a gift, a company or another language in either of them. The address, the heading, the calendar, the subject and the text change with it, and everything else stays. Under the answer, a line says why and offers a free first lesson. Its words are in `src/content` under `contact.instead`, the rule is `APART` in `src/templates.mjs`. When the visitor corrects the answer, the list comes back. It stays away after the link to a private lesson and after a time in the calendar.

The subject of an email from a company says `Online course for a company or school（法人オンライン講座の問い合わせ）` or `Workshop in Valencia（ワークショップの問い合わせ）`. The words are under `contact.ask` (the two buttons) and `contact.subjectCourse`.

The heading, the browser title and the three steps change with the request. The texts of the steps are in `src/content` under `contact.next`, the headings under `contact.heads`. If `company` is missing there, the heading takes the words of the button in the price list.

The WhatsApp or email link without a form says what the visitor wants too: a gift with its price, lessons for a company or for children, a waiting list. The sentences are under `contact.hello`, `contact.hellos` and `contact.waits`.

## Lessons in Spanish, French and German

Japanese is the main offer. The page about other languages exists in Spanish (French and German), Valencian (French and German), English, German (Spanish and French), French (Spanish and German), Dutch and Japanese. The thirteen shorter versions have a row in the price list. The price is the one of the weekly plan. Mariko can switch the whole offer off on her editing page, under サービスを出す・休む.

## Which language a visitor sees

The address https://marikofuruya.com/ opens the language of the browser. A page that somebody opens from a search engine stays as it is, and its first line offers the site in the language of the browser. A language chosen in the menu counts from then on. The menu leads to the same page. The thirteen shorter versions have no page for some subjects, so there it leads to the section about the subject, for example from `en/lessons/` to `it/#prices`. The site does not look up where an IP address is, because a German in Spain has a Spanish address, and because Google advises against sending visitors to another language by force: https://developers.google.com/search/docs/specialty/international/managing-multi-regional-sites

## What stays up to date by itself

- The year in "Prices for 2027". From December on, it is the next year.
- The holidays in the calendar, the date on the sample gift card, the groups whose first day is over.
- The exchange rates, every Monday.

GitHub stops the weekly run of a public repository after 60 days without a change. The run therefore switches itself on again each time (job `weekly` in `.github/workflows/site.yml`). If it ever stops, open https://github.com/joel-christoph/mariko-furuya/actions/workflows/site.yml and click "Enable workflow".

## Receive every message in Japanese

The form already adds a summary in Japanese to every message: goal, level, number of people, hours in Spanish time. The last link opens Mariko's page. There she can paste the visitor's own words and read them in Japanese.

One free step makes this automatic. A small script in Mariko's Google account then translates each message and sends it to her Gmail, Japanese first. Visitors no longer need an email program.

Mariko does it herself on her editing page, on a computer: https://marikofuruya.com/edit/#contact. The part お問い合わせを日本語で受け取る has the five steps, a button that copies the script (`service/form.gs`) and the field for its address. An address that stands by hand under `formEndpoint` in `settings.json` has the same effect.

Google allows 100 emails a day and 5,000 translations a day in a free account: https://developers.google.com/apps-script/guides/services/quotas

For messages that people write directly to Gmail, choose Japanese as the display language: https://mail.google.com/mail/u/0/#settings/general. Gmail then offers a translation above each message in another language and can always translate that language.

## Let Google list the site

Search engines may list the site since 30 December 2026 (`public` is `true`). Bing and other search engines hear about each change by themselves. Google finds the list of all pages through https://marikofuruya.com/robots.txt.

Search Console is faster. It also shows which pages Google lists and which searches bring visitors. Set it up once:

1. Open https://search.google.com/search-console/welcome and sign in.
2. Under "Domain", type `marikofuruya.com` and click "Continue". Google shows a text that begins with `google-site-verification=`. Copy it.
3. Open https://www.spaceship.com/application/advanced-dns-application/ and choose the domain. Click "Add record", choose TXT, write `@` as the host and paste the text as the value. Save.
4. Go back to Google and click "Verify". If Google does not find the record yet, try again after half an hour.
5. Open "Sitemaps" on the left, type `https://marikofuruya.com/sitemap.xml` and click "Submit".

The build writes the day of the last change of every page into `sitemap.xml`. It compares the texts with the site that is online. So Google reads changed pages first.

## Make a gift card

A request for a gift says what is given, to whom and by which day. Its last link opens Mariko's page with the request for payment. After the payment, a second link there opens the card with the names filled in.

Without a request, open https://marikofuruya.com/card/. Write the names, choose the gift and the language, and save the card as a PDF. The page is in Japanese. Nobody finds it through a search engine, and it stores nothing. Keep a list of the card numbers.

## Names in katakana

The page "Your name in Japanese" takes its names from one list: https://github.com/joel-christoph/mariko-furuya/edit/main/src/names.mjs. Each entry is a name and its katakana. In Spanish and Catalan, a name that is not on the list is written by its sound. In the other languages, the page then offers to ask Mariko.

## Print the hand-outs and the poster

Each sheet ends with a QR code that opens the site.

| Sheet | Ready PDF |
|---|---|
| Twelve travel phrases, for travel agencies | https://marikofuruya.com/es/japones-para-viajar.pdf |
| Hiragana and katakana, for schools and libraries | https://marikofuruya.com/es/tabla-hiragana-katakana.pdf |
| Japanese for companies and schools, one page to forward to a colleague | https://marikofuruya.com/es/empresas.pdf |
| Poster in Spanish, A4 | https://marikofuruya.com/es/poster.pdf |
| Poster in Valencian, A4 | https://marikofuruya.com/ca/poster.pdf |

The first two sheets also exist in Valencian, English, German, French and Dutch, the one for companies in Japanese as well. The buttons on their pages open them. The sheet for companies shows the email address as soon as that address belongs to the domain of the site, for example hola@marikofuruya.com.

The files are in the folder `handouts`. When a text, the portrait or the web address has changed, the build prints them again (`render.mjs`).

## Add your voice

The site uses the automatic voice of the visitor's device. Some devices have no Japanese voice, and the button "Listen" is then missing. A recording works on all of them. The editing page records every sentence with the phone. By hand, upload the files with these names to https://github.com/joel-christoph/mariko-furuya/upload/main/media (MP3, M4A or WAV).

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

In the Japanese pages, a heading, a button or a question ends a line only between two phrases, never inside a word. The build finds these places by itself, also in texts that Mariko has corrected.

Each language has one file: https://github.com/joel-christoph/mariko-furuya/tree/main/src/content

Words in braces such as `{oneMonth}` take their value from `settings.json`.

## Build the site on a computer

You need Node 20 or later and Python 3 with `fonttools` and `brotli`.

```
git pull
pip install fonttools brotli
node build.mjs
node render.mjs --keep
```

The result is in the folder `docs`. `render.mjs` needs Google Chrome. It makes the PDFs, the posters and the pictures that appear when someone shares a link (1200 by 630 pixels), but only those in which something has changed. `node rates.mjs` reads the exchange rates of the European Central Bank into `rates.json`. GitHub does this at each change and every Monday. Visitors outside the euro area see the approximate price in their currency.

## Fonts and pictures

TeX Gyre Schola (GUST Font License), C059 for Greek and Cyrillic (AGPL with font exception), Klee One and Zen Kaku Gothic New (SIL Open Font License). The licence texts are in the folder `fonts`.

Joel supplied the prints, the drawings and the portrait.

## 日本語の説明

### サイトを自分で変える

https://marikofuruya.com/edit/ を開きます。初めての端末では、Joelから届いたリンクを開くか、合言葉（六つの言葉）を入れます。

- 文を直す：ページを開き、直したい文を押して書きかえます。最後に「公開する」を押します。
- いつもと違う時間に教える期間は、「教える時間と休みの日」に入れます。その期間は、予約カレンダーにその時間が出ます。
- 料金、教える時間、休みの日、グループの日程、写真、声、感想、連絡先、支払い方法も、同じ画面で変えられます。
- 受けたくないレッスンは「サービスを出す・休む」で外せます。
- 変えたものは、約1分でサイトに出ます。
- まちがえたときは「前の状態に戻す」を押します。

リンクと合言葉は、ほかの人に送らないでください。

2026年12月30日から、Google などの検索に表示される設定です。税番号（NIF）と住所は、「連絡先と支払い方法」に入れるとプライバシーのページに表示されます。

### 生徒さんへの文章を作る

https://marikofuruya.com/sensei/ を開くと、予約の返事、お支払いのお願い、グループへのお誘いなどを20の言葉で作れます。サイトから届くメッセージの最後のリンクからも開きます。

### カード払いと自動の予約

カード払いの手順は https://marikofuruya.com/edit/#contact に、自動の予約の手順は https://marikofuruya.com/sensei/ の下にあります。身分証、NIF、口座の番号は、ご自分で Stripe の画面に入れてください。

### ギフト券を作る

お支払いを確認したあと、https://marikofuruya.com/card/ を開き、お名前と贈るものを入れて、PDFで保存します。この画面は検索に出ません。入力した内容も保存されません。番号とお名前は、ノートに控えておいてください。

### 名前のカタカナを直す

「あなたの名前を日本語で」のページの一覧は、https://github.com/joel-christoph/mariko-furuya/edit/main/src/names.mjs で直せます。

### お問い合わせを日本語で受け取る

どの言語で書かれたメッセージにも、日本語のまとめ（ご用件、レベル、人数、スペイン時間での希望の日時）が付きます。最後のリンクを開いて本文を貼り付けると、日本語で読めます。

日本語訳が先に書かれたメールを Gmail に自動で届けることもできます。無料です。パソコンで https://marikofuruya.com/edit/#contact を開き、「お問い合わせを日本語で受け取る」の手順に沿って、一度だけ設定してください。

Gmail に直接届くメールについては、表示言語を日本語にしておくと、外国語のメールの上に翻訳の案内が出ます。設定は https://mail.google.com/mail/u/0/#settings/general です。

### 印刷物

どの紙にも、サイトのQRコードが入っています。

- 旅行フレーズ（旅行会社向け）：https://marikofuruya.com/es/japones-para-viajar.pdf
- ひらがなとカタカナの表（学校、図書館向け）：https://marikofuruya.com/es/tabla-hiragana-katakana.pdf
- 会社・学校向けの資料（1枚）：https://marikofuruya.com/es/empresas.pdf 、日本語は https://marikofuruya.com/ja/companies.pdf
- ポスター（スペイン語）：https://marikofuruya.com/es/poster.pdf
- ポスター（バレンシア語）：https://marikofuruya.com/ca/poster.pdf

### 声を入れる

編集のページの「声の録音」で、文を読んで録音します。公開すると、自動音声からご本人の声に替わります。
