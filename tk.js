module.exports = async (req, res) => {
  try {
    const region = ['GB','US','CA','AU'][Math.floor(Math.random() * 4)];
    const b = await (await fetch('https://www.tikwm.com/api/feed/list?count=30&region=' + region, { signal: AbortSignal.timeout(8000) })).json();
    if (b.code !== 0) throw new Error(b.msg || 'TikWM error');
    res.status(200).json(b.data.filter(v => v.play || (v.images && v.images.length)));
  } catch (e) { res.status(502).json({ error: e.message }); }
};
