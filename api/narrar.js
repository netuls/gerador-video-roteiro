// Recebe {text} e devolve o mp3 da Fish Audio.
// Variáveis de ambiente na Vercel: FISH_API_KEY, FISH_MODEL (ex.: s2.1-pro-free), FISH_VOICE_ID
module.exports = async (req, res) => {
  if (req.method !== 'POST') return res.status(405).end();
  const text = ((req.body && req.body.text) || '').trim();
  if (!text) return res.status(400).json({ erro: 'sem texto' });
  // latency normal = melhor qualidade (o padrão 'balanced' troca qualidade por velocidade); language fixa o português do Brasil
  const body = { text, format: 'mp3', latency: 'normal', language: 'pt-BR', mp3_bitrate: 192 };
  if (process.env.FISH_VOICE_ID) body.reference_id = process.env.FISH_VOICE_ID;
  const chamar = b => fetch('https://api.fish.audio/v1/tts', {
    method: 'POST',
    headers: {
      Authorization: 'Bearer ' + process.env.FISH_API_KEY,
      'Content-Type': 'application/json',
      model: process.env.FISH_MODEL || 's2.1-pro-free'
    },
    body: JSON.stringify(b)
  });
  let r = await chamar(body);
  // se o modelo recusar algum ajuste de qualidade, tenta de novo só com o texto (a narração nunca para)
  if (!r.ok && (r.status === 400 || r.status === 422)) {
    const simples = { text, format: 'mp3' };
    if (process.env.FISH_VOICE_ID) simples.reference_id = process.env.FISH_VOICE_ID;
    r = await chamar(simples);
  }
  if (!r.ok) return res.status(r.status).send(await r.text());
  res.setHeader('Content-Type', 'audio/mpeg');
  res.send(Buffer.from(await r.arrayBuffer()));
};
