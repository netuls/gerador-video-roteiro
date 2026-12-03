// Recebe {texto} (a pessoa explicando o que fez, do jeito dela) e devolve os campos do Modo simples, via Groq.
// Variáveis de ambiente na Vercel: GROQ_API_KEY, GROQ_MODEL (opcional, padrão openai/gpt-oss-120b, o mesmo do cenas.js)
const INSTRUCOES = `Você ajuda o time de Growth da Cardápio Web a transformar uma explicação solta em roteiro de vídeo curto.
A pessoa explica o que fez. Você devolve SÓ um JSON com estes campos, todos em português do Brasil:
- nome: nome do vídeo (curto, até 6 palavras)
- tag: código do card do Jira se a pessoa citar (ex.: GWT-4409), senão ""
- dor: a dor em poucas palavras, até 4 palavras, minúsculas (ex.: "ninguém avisa")
- dor2: a dor explicada em 1 ou 2 frases curtas, do ponto de vista de quem sofre o problema
- sol: nome da solução (curto)
- sol2: o que a solução faz, em 1 frase; coloque entre {chaves} UMA palavra ou número que mereça destaque
- passos: OBRIGATÓRIO, de 3 a 5 etapas do fluxo (como a solução funciona, na ordem em que acontece), uma por linha, no formato "Etapa curta - detalhe curto". Tire as etapas do que a pessoa contou; não descreva como o projeto foi testado ou feito, e sim como a solução funciona no dia a dia
- num: um número que prove o resultado, só se a pessoa der um número (ex.: "55 minutos"), senão ""
- num2: o que esse número quer dizer, senão ""
- fim: uma frase final curta que fica na cabeça (o título do fechamento)
- fim2: a fala do fechamento, 1 ou 2 frases curtas que voltam à dor: "Antes, ... Agora, ...". Use só fatos que a pessoa contou
Regras: a ordem é sempre DOR, depois SOLUÇÃO, depois FLUXO (como funciona); o fluxo nunca fica vazio. Não invente fatos, números nem nomes que a pessoa não disse.
Frases curtas, linguagem simples, sem jargão desnecessário, sem travessão. Escreva números por extenso só em "dor2", "sol2" e "fim" se ficar mais natural de ler em voz alta.`;
const CAMPOS = ['nome', 'tag', 'dor', 'dor2', 'sol', 'sol2', 'passos', 'num', 'num2', 'fim', 'fim2'];

module.exports = async (req, res) => {
  if (req.method !== 'POST') return res.status(405).end();
  const texto = ((req.body && req.body.texto) || '').trim();
  if (!texto) return res.status(400).json({ erro: 'Escreva a explicação antes de pedir para preencher.' });
  if (texto.length > 8000) return res.status(400).json({ erro: 'Texto longo demais: resuma em até 8 mil caracteres.' });
  if (!process.env.GROQ_API_KEY) return res.status(500).json({ erro: 'Falta a variável GROQ_API_KEY na Vercel.' });
  const r = await fetch('https://api.groq.com/openai/v1/chat/completions', {
    method: 'POST',
    headers: { Authorization: 'Bearer ' + process.env.GROQ_API_KEY, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      model: process.env.GROQ_MODEL || 'openai/gpt-oss-120b',
      temperature: 0.3,
      messages: [{ role: 'system', content: INSTRUCOES }, { role: 'user', content: texto }]
    })
  });
  if (!r.ok) return res.status(502).json({ erro: 'A Groq recusou (' + r.status + '): ' + (await r.text()).slice(0, 200) });
  let dados;
  try {
    const txt = (await r.json()).choices[0].message.content || '';
    dados = JSON.parse(txt.slice(txt.indexOf('{'), txt.lastIndexOf('}') + 1));
  }
  catch (e) { return res.status(502).json({ erro: 'A resposta da Groq não veio em JSON. Tente de novo.' }); }
  const out = {};
  for (const k of CAMPOS) {
    let v = dados[k];
    if (Array.isArray(v)) v = v.join('\n');
    out[k] = typeof v === 'string' ? v.trim() : (v == null ? '' : String(v));
  }
  res.json(out);
};
module.exports.config = { maxDuration: 60 };
