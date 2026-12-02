// Recebe {texto} (roteiro corrido) e devolve as cenas no formato do gerador.
// Variáveis de ambiente na Vercel: GROQ_API_KEY, GROQ_MODEL (opcional, padrão openai/gpt-oss-120b)
const SYS = `Você transforma um roteiro em texto corrido em cenas de vídeo animado, usando EXATAMENTE este formato e nada além dele (sem markdown, sem explicações).
Topo: "nome: título curto do vídeo" e "tag: palavra-chave curta".
Cada cena começa com [tipo] sozinho na linha. Campos: titulo:, sub:, cor: (vermelho, amarelo, verde ou azul), fala:, e itens em linhas começando com "- " separados por " | ".
Tipos:
[destaque] titulo, sub, cor - frase de impacto.
[titulo] titulo, sub - abertura com o tema do vídeo.
[numero] titulo (só o número com a unidade, ex.: "55 min", "30%", "R$ 2.000"), sub (o que o número significa), cor - só se o roteiro tiver esse número.
[citacao] titulo (frase marcante tirada do roteiro, nas palavras do autor), sub (quem disse ou o contexto) - frase que merece ser lida inteira.
[lista] titulo, cor, itens "- frase curta | detalhe opcional" (3 a 5) - ganhos, regras, passos sem ordem.
[cards] titulo, cor, itens "- número | título | detalhe" (3 a 6 itens).
[fluxo] titulo, itens "- passo | detalhe" (3 a 6) - processo em ordem.
[barras] titulo, sub, cor, valores: números separados por espaço (o último pode destoar), legenda: - só se o roteiro falar de números ou comparação.
[linha] titulo, sub, cor, faixa: HH:MM - HH:MM, itens "- evento | hora" - só se o roteiro tiver horários.
[colunas] itens "- TÍTULO | frase | cor" (2 ou 3) - para comparações.
Regras: fala: é o trecho do roteiro daquela cena, nas palavras do autor, com números e siglas escritos como se fala. Toda cena tem fala. Escolha o tipo que melhor mostra aquele trecho. Nunca repita o mesmo tipo em duas cenas seguidas; com 5 cenas ou mais, use pelo menos 4 tipos diferentes. Use {palavra} em uma palavra-chave do titulo. Não invente fatos nem números que não estejam no roteiro. Títulos com até 6 palavras, detalhes com até 8. Primeira cena: [titulo], [destaque], [numero] ou [citacao], conforme a abordagem. Última cena: [destaque], [colunas] ou [lista]. Tudo em português.`;

// uma abordagem sorteada por vez, para o mesmo tipo de roteiro não virar sempre o mesmo vídeo
const ABORDAGENS = [
  'Problema → solução → resultado: abra pela dor, mostre como resolve e feche com o ganho.',
  'Número primeiro: se o roteiro tiver um número forte, abra com ele em [numero] e explique depois; se não tiver, abra com [destaque].',
  'Pergunta: abra com um [destaque] em forma de pergunta que o roteiro responde e vá respondendo nas cenas seguintes.',
  'História curta: antes, virada e depois, com o momento da virada bem marcado.',
  'Frase marcante: abra com a frase mais forte do roteiro em [citacao] e detalhe em seguida.',
  'Direto ao ponto: abra com [titulo] e organize o resto como os ganhos ou passos, fechando com [lista].',
  'Contraste: monte o vídeo em torno de "como era" contra "como fica", fechando com [colunas].'
];

module.exports = async (req, res) => {
  if (req.method !== 'POST') return res.status(405).end();
  const texto = ((req.body && req.body.texto) || '').trim();
  if (!texto) return res.status(400).json({ erro: 'sem texto' });
  const abordagem = ABORDAGENS[Math.floor(Math.random() * ABORDAGENS.length)];
  const r = await fetch('https://api.groq.com/openai/v1/chat/completions', {
    method: 'POST',
    headers: { Authorization: 'Bearer ' + process.env.GROQ_API_KEY, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      model: process.env.GROQ_MODEL || 'openai/gpt-oss-120b',
      temperature: 0.85,
      messages: [
        { role: 'system', content: SYS + '\nAbordagem deste vídeo: ' + abordagem },
        { role: 'user', content: texto }
      ]
    })
  });
  if (!r.ok) return res.status(r.status).send(await r.text());
  const j = await r.json();
  res.json({ texto: j.choices[0].message.content.replace(/```\w*/g, '').trim(), abordagem: abordagem.split(':')[0] });
};
module.exports.config = { maxDuration: 60 };
