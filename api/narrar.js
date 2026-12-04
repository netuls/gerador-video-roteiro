// Recebe {text} e devolve o mp3 da Fish Audio.
// Variáveis de ambiente na Vercel: FISH_API_KEY, FISH_MODEL (ex.: s2.1-pro-free), FISH_VOICE_ID
module.exports = async (req, res) => {
  if (req.method !== 'POST') return res.status(405).end();
  const text = ((req.body && req.body.text) || '').trim();
  if (!text) return res.status(400).json({ erro: 'sem texto' });
  const body = { text, format: 'mp3' };
  if (process.env.FISH_VOICE_ID) body.reference_id = process.env.FISH_VOICE_ID;
  const r = await fetch('https://api.fish.audio/v1/tts', {
    method: 'POST',
    headers: {
      Authorization: 'Bearer ' + process.env.FISH_API_KEY,
      'Content-Type': 'application/json',
      model: process.env.FISH_MODEL || 's2.1-pro-free'
    },
    body: JSON.stringify(body)
  });
  if (!r.ok) return res.status(r.status).send(await r.text());
  res.setHeader('Content-Type', 'audio/mpeg');
  res.send(Buffer.from(await r.arrayBuffer()));
};
