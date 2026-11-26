// Recebe {texto} (roteiro corrido) e devolve as cenas no formato do gerador.
// Variáveis de ambiente na Vercel: GROQ_API_KEY, GROQ_MODEL (opcional, padrão openai/gpt-oss-120b)
const SYS = `Você transforma um roteiro em texto corrido em cenas de vídeo animado, usando EXATAMENTE este formato e nada além dele (sem markdown, sem explicações).
Topo: "nome: título curto do vídeo" e "tag: palavra-chave curta".
Cada cena começa com [tipo] sozinho na linha. Campos: titulo:, sub:, cor: (vermelho, amarelo, verde ou azul), fala:, e itens em linhas começando com "- " separados por " | ".
Tipos:
[destaque] titulo, sub, cor - frase de impacto.
[titulo] titulo, sub - abertura.
[cards] titulo, cor, itens "- número | título | detalhe" (3 a 6 itens).
[fluxo] titulo, layout: (horizontal, vertical ou escada; varie entre os fluxos), itens "- passo | detalhe" (3 a 6).
[barras] titulo, sub, cor, valores: números separados por espaço (o último pode destoar), legenda: - só se o roteiro falar de números ou comparação.
[linha] titulo, sub, cor, faixa: HH:MM - HH:MM, itens "- evento | hora" - só se o roteiro tiver horários.
[colunas] itens "- TÍTULO | frase | cor" (2 ou 3) - para comparações.
Regras: fala: é o trecho do roteiro daquela cena, nas palavras do autor, com números e siglas escritos como se fala. Toda cena tem fala. Escolha o tipo que melhor mostra aquele trecho e varie os tipos. Use {palavra} em uma palavra-chave do titulo. Não invente fatos que não estejam no roteiro. Títulos com até 6 palavras, detalhes com até 8. Primeira cena [titulo], última [destaque] ou [colunas]. Tudo em português.`;

module.exports = async (req, res) => {
  if (req.method !== 'POST') return res.status(405).end();
  const texto = ((req.body && req.body.texto) || '').trim();
  if (!texto) return res.status(400).json({ erro: 'sem texto' });
  const r = await fetch('https://api.groq.com/openai/v1/chat/completions', {
    method: 'POST',
    headers: { Authorization: 'Bearer ' + process.env.GROQ_API_KEY, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      model: process.env.GROQ_MODEL || 'openai/gpt-oss-120b',
      temperature: 0.3,
      messages: [{ role: 'system', content: SYS }, { role: 'user', content: texto }]
    })
  });
  if (!r.ok) return res.status(r.status).send(await r.text());
  const j = await r.json();
  res.json({ texto: j.choices[0].message.content.replace(/```\w*/g, '').trim() });
};
module.exports.config = { maxDuration: 60 };
