// Safari plays a recording only from a server that can send a part of a file. Cloudflare's file server always sends the whole file, so this program cuts out the part.
export default {
  async fetch(request, env) {
    const file = await env.ASSETS.fetch(request), headers = new Headers(file.headers), mark = request.headers.get('If-Range');
    const part = /^bytes=(\d*)-(\d*)$/.exec(request.headers.get('Range') || '');
    headers.set('Accept-Ranges', 'bytes');
    if (file.status !== 200 || request.method !== 'GET' || !part || !(part[1] || part[2]) || mark && mark !== file.headers.get('ETag')) return new Response(file.body, { status: file.status, headers });
    const all = await file.blob(), last = all.size - 1, from = part[1] ? +part[1] : Math.max(0, all.size - part[2]), to = part[1] && part[2] ? Math.min(+part[2], last) : last;
    if (from > to) return new Response(null, { status: 416, headers: { 'Content-Range': `bytes */${all.size}` } });
    headers.set('Content-Range', `bytes ${from}-${to}/${all.size}`);
    return new Response(all.slice(from, to + 1), { status: 206, headers });
  }
};
