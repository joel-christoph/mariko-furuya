/**
 * ホームページのお問い合わせを日本語に訳して、自分の Gmail に届けるスクリプトです。
 * 相手が何語で書いても、日本語訳が先、原文が後に並びます。返信すると相手に届きます。
 *
 * Google Apps Script. Free. It receives the contact form of the website, translates the message
 * into Japanese and mails it to the Google account that owns this script. Set-up: https://marikofuruya.com/edit/#contact
 */
const MAX_PER_DAY = 60; // 迷惑メール対策。1日の上限。

function doPost(e) {
  const reply = ok => ContentService.createTextOutput(JSON.stringify({ ok: ok })).setMimeType(ContentService.MimeType.JSON);
  try {
    const d = JSON.parse(e.postData.contents);
    const read = (k, max) => String(d[k] || '').trim().slice(0, max);
    const name = read('name', 120), email = read('email', 200), text = read('text', 5000);
    if (!name || !/^\S+@\S+\.\S{2,}$/.test(email) || !underLimit()) return reply(false);

    const japanese = text ? LanguageApp.translate(text, '', 'ja') : '（本文なし）';
    MailApp.sendEmail({
      to: Session.getEffectiveUser().getEmail(),
      replyTo: email,
      name: 'ホームページ',
      subject: '【' + (read('kind', 40) || 'お問い合わせ') + '】' + name,
      body: [japanese, read('facts', 3000), '―――― 原文 ――――', read('original', 9000)].filter(String).join('\n\n')
    });
    return reply(true);
  } catch (error) {
    console.error(error);
    return reply(false);
  }
}

function underLimit() {
  const store = PropertiesService.getScriptProperties();
  const today = Utilities.formatDate(new Date(), 'Europe/Madrid', 'yyyy-MM-dd');
  const count = store.getProperty('day') === today ? Number(store.getProperty('count')) : 0;
  store.setProperties({ day: today, count: String(count + 1) });
  return count < MAX_PER_DAY;
}

/** エディタで一度実行すると、許可の画面が出て、見本のメールが自分に届きます。 */
function test() {
  const sample = { name: 'Ana', email: 'ana@example.com', kind: '見本', text: 'Hola, Mariko. Viajo a Japón en abril con mi hermana. ¿Tienes hora los jueves por la tarde?', facts: '相手の言語：スペイン語', original: 'Viajo a Japón en abril con mi hermana.' };
  console.log(doPost({ postData: { contents: JSON.stringify(sample) } }).getContent());
}
