// The address without www, with the same page and the same choice behind the question mark
export default {
  fetch(request) {
    const u = new URL(request.url);
    return Response.redirect(`https://${u.hostname.replace(/^www\./, '')}${u.pathname}${u.search}`, 301);
  }
};
