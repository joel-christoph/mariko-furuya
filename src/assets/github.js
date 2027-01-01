/* Mariko's way into the site. Her editing page (edit/) and the correction mode (fix.js) use this file.
   Every change becomes one commit in the repository. GitHub then builds the site again, which takes about a minute.
   The key is a GitHub token that Joel makes for this one repository. The repository holds it only in encrypted form (key.json).
   After the sign-in with the password it stays in this browser. */
window.Site = (() => {
  const REPO = atob('/*REPO*/'), API = `https://api.github.com/repos/${REPO}/`, up = new URL(document.currentScript.dataset.up || '../', location.href).href;
  const store = (k, v) => { try { return v === undefined ? JSON.parse(localStorage.getItem(k)) : v === null ? localStorage.removeItem(k) : localStorage.setItem(k, JSON.stringify(v)); } catch { return null; } };
  const wait = ms => new Promise(r => setTimeout(r, ms));
  const bytes = s => Uint8Array.from(atob(s.replace(/\s/g, '')), c => c.charCodeAt(0));
  const base64 = b => { let s = ''; const a = new Uint8Array(b); for (let i = 0; i < a.length; i += 8192) s += String.fromCharCode(...a.subarray(i, i + 8192)); return btoa(s); };

  /* ---------- GitHub ---------- */
  /* Another site could show this page in a frame and lead a press to the wrong button. Inside a frame there is no key. */
  const key = () => window.top === window.self && store('site-key') || '';
  const call = async (path, body, method = body ? 'POST' : 'GET') => {
    const r = await fetch(API + path, { method, cache: 'no-store', headers: { Accept: 'application/vnd.github+json', ...(key() ? { Authorization: `Bearer ${key()}` } : {}), ...(body ? { 'Content-Type': 'application/json' } : {}) }, ...(body ? { body: JSON.stringify(body) } : {}) });
    const j = await r.json().catch(() => ({}));
    if (!r.ok) throw Object.assign(new Error(j.message || String(r.status)), { status: r.status });
    return j;
  };
  const head = async () => (await call('git/ref/heads/main')).object.sha;
  const text = async (file, at) => { try { return new TextDecoder().decode(bytes((await call(`contents/${file}?ref=${at || 'main'}`)).content)); } catch (e) { if (e.status === 404) return null; throw e; } };
  const json = async (file, empty, at) => { const s = await text(file, at); return s === null ? empty : JSON.parse(s); };
  /* All files at one commit: path and mark of the content */
  const files = async at => Object.fromEntries((await call(`git/trees/${at}?recursive=1`)).tree.filter(x => x.type === 'blob').map(x => [x.path, x.sha]));

  /* "work" gets the newest files and gives back the new ones: { path: text, or { base64 }, or { sha }, or null to delete }.
     If somebody else has changed the site in the meantime, it runs again with the newer files, so no change is lost. */
  const save = async (title, note, work) => {
    const sent = {};
    for (let n = 1; ; n++) {
      const at = await head(), base = (await call(`git/commits/${at}`)).tree.sha, now = await work({ at, json: (f, empty) => json(f, empty, at), files: () => files(at) }), tree = [];
      for (const [path, v] of Object.entries(now)) {
        const x = { path, mode: '100644', type: 'blob' };
        if (v === null) x.sha = null; else if (typeof v === 'string') x.content = v; else x.sha = v.sha || (sent[path] ||= (await call('git/blobs', { content: v.base64, encoding: 'base64' })).sha);
        tree.push(x);
      }
      if (!tree.length) return at;
      const t = await call('git/trees', { base_tree: base, tree });
      if (t.sha === base) return at;
      const c = await call('git/commits', { message: `Mariko: ${title}\n\n${note}`, tree: t.sha, parents: [at] });
      try { await call('git/refs/heads/main', { sha: c.sha }, 'PATCH'); store('site-wait', { sha: c.sha, at: Date.now() }); return c.sha; }
      catch (e) { if (n > 4 || ![409, 422].includes(e.status)) throw e; await wait(600 * n); }
    }
  };
  /* A readable file, so that a person can also change it by hand */
  const write = o => JSON.stringify(o, null, 2) + '\n';

  /* ---------- Is the change online? The build writes the number of its commit into edit/version.json. ---------- */
  const online = async w => { try { const v = await (await fetch(`${up}edit/version.json?${Date.now()}`, { cache: 'no-store' })).json(); return v.commit === w.sha || v.time > w.at + 45000; } catch { return false; } };
  const failed = async w => { try { const r = (await call(`actions/runs?head_sha=${w.sha}&per_page=5`)).workflow_runs.find(x => x.name === 'Site'); return r?.conclusion === 'failure'; } catch { return false; } };
  let busy = false;
  /* Tells "show" how it goes: wait, done, late or failed */
  const watch = async show => {
    if (busy) return; busy = true;
    for (let w = store('site-wait'); w; w = store('site-wait')) {
      if (await online(w)) { store('site-wait', null); show('done'); break; }
      const age = Date.now() - w.at;
      if (age > 90000 && await failed(w)) { store('site-wait', null); show('failed'); break; }
      if (age > 1200000) { store('site-wait', null); show('late'); break; }
      show(age > 240000 ? 'late' : 'wait', age); await wait(age < 30000 ? 8000 : 5000);
    }
    busy = false;
  };

  /* ---------- What to say when something does not work ---------- */
  const why = e => e.status === 401 ? 'この端末の鍵が使えなくなりました。「サイトの編集」のページで、もう一度サインインしてください。' : [403, 404].includes(e.status) ? 'サイトが変更を受け付けませんでした。Joelに知らせてください。' : e.status ? `うまくいきませんでした（${e.status}）。少し待って、もう一度押してください。` : 'つながりません。電波のよい所で、もう一度押してください。変えた内容は消えていません。';

  /* ---------- Corrections of texts: [the text that is there now, the new text] for every language ---------- */
  const merge = (list, [was, now]) => {
    const same = list.filter(e => e[1] === was);
    if (same.length) same.forEach(e => { e[1] = now; }); else list.push([was, now]);
    return list.filter(e => e[0] !== e[1]);
  };
  const add = (all, code, pair) => { all[code] = merge(all[code] || [], pair); if (!all[code].length) delete all[code]; return all; };
  const drafts = v => v === undefined ? store('site-texts') || {} : store('site-texts', Object.keys(v).length ? v : null);
  const publishTexts = async () => {
    const mine = drafts(), n = Object.values(mine).flat().length;
    if (!n) return;
    await save('texts', `文を直した（${n}か所）`, async f => { const all = await f.json('edits.json', {}); for (const [code, list] of Object.entries(mine)) for (const pair of list) add(all, code, pair); return { 'edits.json': write(all) }; });
    /* The new pages need a minute, and a browser may show an old copy for ten more. Until then, the correction mode puts the new texts into the page.
       Every earlier version of a text points to the newest one. */
    const seen = recent();
    for (const [code, list] of Object.entries(mine)) for (const [was, now] of list) { const l = seen[code] ||= []; l.forEach(e => { if (e[1] === was) e[1] = now; }); l.push([was, now, Date.now()]); }
    store('site-new', seen); drafts({});
  };
  const recent = () => Object.fromEntries(Object.entries(store('site-new') || {}).map(([code, l]) => [code, l.filter(e => Date.now() - e[2] < 3600000 && e[0] !== e[1])]));

  return { REPO, up, key, store, call, head, text, json, files, save, write, watch, why, add, drafts, recent, publishTexts, bytes, base64, signOut: () => { store('site-key', null); } };
})();
