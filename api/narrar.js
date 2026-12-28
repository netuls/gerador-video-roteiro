// Recebe {text} e devolve o mp3 da Fish Audio.
// Variáveis de ambiente na Vercel: FISH_API_KEY, FISH_MODEL (ex.: s2.1-pro-free), FISH_VOICE_ID
// FISH_SPEED (opcional): velocidade da fala, 1 = normal da Fish. Padrão 0.9, porque a normal soa corrida.
module.exports = async (req, res) => {
  if (req.method !== 'POST') return res.status(405).end();
  const text = ((req.body && req.body.text) || '').trim();
  if (!text) return res.status(400).json({ erro: 'sem texto' });
  const speed = parseFloat(process.env.FISH_SPEED || '0.9');
  const body = { text, format: 'mp3' };
  if (speed > 0 && speed !== 1) body.prosody = { speed };
  if (process.env.FISH_VOICE_ID) body.reference_id = process.env.FISH_VOICE_ID;
  const pede = () => fetch('https://api.fish.audio/v1/tts', {
    method: 'POST',
    headers: {
      Authorization: 'Bearer ' + process.env.FISH_API_KEY,
      'Content-Type': 'application/json',
      model: process.env.FISH_MODEL || 's2.1-pro-free'
    },
    body: JSON.stringify(body)
  });
  let r = await pede();
  if (!r.ok) {
    const erro = await r.text();
    // o modelo gratuito passou a recusar prosody.speed (28/12/2026): repete sem ele, na velocidade normal
    if (r.status !== 400 || !body.prosody || !/prosody/i.test(erro)) return res.status(r.status).send(erro);
    delete body.prosody;
    r = await pede();
    if (!r.ok) return res.status(r.status).send(await r.text());
  }
  res.setHeader('Content-Type', 'audio/mpeg');
  res.send(Buffer.from(await r.arrayBuffer()));
};
