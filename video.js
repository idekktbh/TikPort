const { Readable } = require('stream');
module.exports = async (req, res) => {
  try {
    const url = new URL(String(req.query.u || ''));
    if (url.protocol !== 'https:' || !/[.](tiktokcdn|tiktokcdn-us|tiktokcdn-eu|tiktokv)[.](com|us|eu)$/.test(url.hostname)) return res.status(400).send('link host not allowed');
    const headers = req.headers.range ? { range: req.headers.range } : {};
    const r = await fetch(url, { headers });
    if (!r.ok) return res.status(502).send('video host said ' + r.status);
    res.statusCode = r.status;
    res.setHeader('content-type', 'video/mp4');
    for (const h of ['content-length', 'content-range', 'accept-ranges']) if (r.headers.has(h)) res.setHeader(h, r.headers.get(h));
    Readable.fromWeb(r.body).on('error', () => res.destroy()).pipe(res);
  } catch (e) {
    if (res.headersSent) return res.destroy();
    res.status(502).send(e.message);
  }
};
