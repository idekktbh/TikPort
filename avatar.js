module.exports = async (req, res) => {
  const user = String(req.query.u || '').replace(/^@/, '');
  if (!/^[a-z0-9._]{2,24}$/i.test(user)) return res.status(400).end();
  // profile page first: it has the large picture
  for (const page of ['https://www.tiktok.com/@' + user, 'https://www.tiktok.com/embed/@' + user]) {
    try {
      const r = await fetch(page, { headers: { 'user-agent': 'Mozilla/5.0 (compatible; Loopfeed/1.0)', 'accept-language': 'en' }, signal: AbortSignal.timeout(6000) });
      const html = await r.text();
      const m = html.match(/"(?:avatarLarger|avatarMedium|avatarThumbUrl|avatarThumb)":"(https[^"]+)"/);
      if (!m) continue;
      res.setHeader('cache-control', 'public, s-maxage=3600');
      res.statusCode = 302;
      res.setHeader('location', JSON.parse('"' + m[1] + '"'));
      return res.end();
    } catch (e) {}
  }
  res.status(404).end();
};
