
const { ask } = require('../ai.js');

module.exports = async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({
      error: 'Metode tidak diizinkan.'
    });
  }

  try {
    const { messages, context } = req.body || {};

    const clientId =
      req.headers['x-forwarded-for'] ||
      req.socket?.remoteAddress ||
      'unknown';

    const reply = await ask(messages, context, clientId);

    return res.status(200).json({ reply });

  } catch (error) {
    console.error('[Snifox AI]', error.message);

    return res.status(error.publicMessage ? 400 : 500).json({
      error: error.message ||
        'Snifox gagal menghubungi SnifoxAI.'
    });
  }
};
