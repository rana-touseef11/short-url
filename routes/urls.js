const router = require('express').Router();
const URL = require('../models/url');

router.post('/', async (req, res) => {
  try {
    const b = req.body;
    let data = new URL(b);
    data = await data.save();

    const baseUrl = `${req.protocol}://${req.host}`;
    const url = `${baseUrl}/${data.shortId}`;
    res.json({ ok: true, url });
  } catch (error) {
    res.status(500).json({ ok: false, message: error.message });
  }
});

router.get('/:shortId', async (req, res) => {
  try {
    const p = req.params;
    const data = await URL.findOneAndUpdate({ shortId: p.shortId },
      { $push: { visitHistory: new Date() } }, { new: true });
    if (!data || !data.redirectURL) return res.sendStatus(404);

    res.redirect(data.redirectURL);
  } catch (error) {
    res.status(500).json({ ok: false, message: error.message });
  }
});

module.exports = router;