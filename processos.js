// Processos da Cardápio Web prontos para virar vídeo (Modo simples > "Processos da Cardápio Web").
// Escritos para quem não é do time: termos da casa (tier, MQL, CAC, C16...) com explicação curta, cada um na ordem dor → solução → fluxo.
// Para incluir um processo novo, copie um bloco e troque os campos.
// Campos: grupo, rotulo (o que aparece na lista), nome, tag, dor (até 4 palavras), dor2, sol,
// sol2 ({chaves} em UMA palavra), passos (3 a 5, "Etapa - detalhe", um por linha), num, num2, fim.
// extra (opcional): cenas a mais no formato da aba Texto, entram depois do fluxo.
const PROCESSOS = [
// ── Vendas ──────────────────────────────────────────────────────
{grupo:'Caminho do lead',rotulo:'Caminho do lead: o que mudou no tier (dez/2026)',
 nome:'O novo tier dos leads',tag:'',
 dor:'tier que não acertava',
 dor2:'Todo lead que chega recebe um tier, que diz a chance de ele virar cliente. O tier antigo tinha seis níveis, e quatro deles vendiam bem menos do que o previsto.',
 sol:'Tier por pontos',
 sol2:'Agora cada lead ganha uma nota de 0 a 100 e cai em só {três} tiers.',
 passos:`Antes - seis tiers, pelo porte do restaurante e o canal de origem
Agora - nota de 0 a 100, somando faturamento, canal e segmento
Três tiers - Tier 1 com 64 ou mais, Tier 2 de 45 a 63, Tier 3 até 44
Cadência - cada tier tem a sua cadência de contato na Meetime
Venda - o SDR agenda, o closer faz a reunião e fecha no Pipedrive`,
 num:'3 vezes',num2:'mais vendas em cada tier do que no tier de baixo',
 fim:'Três tiers, previsão mais certa',
 fim2:'Antes eram seis tiers, e quatro vendiam menos do que o previsto. Agora são três, e cada um vende três vezes mais que o de baixo.',
 extra:`# Como a nota é feita
[lista]
titulo: {Faturamento} vale até 50
- De R$ 30 mil a mais de R$ 100 mil: 47 a 50 pontos
- De R$ 10 mil a R$ 30 mil: 39 a 43 pontos
- De R$ 5 mil a R$ 10 mil: 31 pontos
- Ainda não fatura: 20 pontos
- Até R$ 5 mil ou não sabe: 0 a 15 pontos
fala: O faturamento por mês vale até 50 pontos. De 30 mil a mais de 100 mil, o lead leva de 47 a 50. De 10 a 30 mil, de 39 a 43. De 5 a 10 mil, 31. Quem ainda não fatura leva 20. E até 5 mil, ou quem não sabe, leva de zero a 15.

[lista]
titulo: {Canal} vale até 30
- SEO, o Google sem anúncio: 30 pontos
- Link na bio do Instagram: 30 pontos
- Direto ou por IA: 26 pontos
- Google Ads: 21 pontos
- Meta Ads: 0 pontos
fala: O canal, que é por onde o lead chegou, vale até 30. SEO, que é o Google sem anúncio, e link na bio levam 30. Direto ou por IA, 26. Google Ads, 21. E Meta Ads, zero.

[lista]
titulo: {Segmento} vale até 20
- Pizzaria: 20 pontos
- Sushi: 17 pontos
- Marmitaria e hamburgueria: 12 pontos
- Confeitaria e restaurante: 7 pontos
- Pastelaria, lanchonete, açaí e outros: 0 a 5
fala: O segmento vale até 20. Pizzaria leva 20, sushi 17, marmitaria e hamburgueria 12, confeitaria e restaurante 7. Pastelaria, lanchonete, açaiteria e outros, de zero a 5.

[lista]
titulo: na {prática}
cor: verde
- Pizzaria de R$ 50 mil que veio do SEO | 50 + 30 + 20 = 100 pontos: Tier 1
- Hamburgueria de R$ 15 mil que veio do Meta Ads | 39 + 0 + 12 = 51 pontos: Tier 2
- Lanchonete de R$ 3 mil que veio do Meta Ads | 15 + 0 + 3 = 18 pontos: Tier 3
fala: Na prática: uma pizzaria que fatura 50 mil e chegou pelo SEO soma 100 pontos e é Tier 1. Uma hamburgueria de 15 mil que veio do Meta Ads soma 51, Tier 2. E uma lanchonete de 3 mil que veio do Meta Ads soma 18, Tier 3.`},
// ── Anúncios no Instagram e Facebook ────────────────────────────
{grupo:'Meta Ads (Instagram e Facebook)',rotulo:'Otimização diária dos anúncios',
 nome:'Anúncio caro pausado sozinho',tag:'',
 dor:'anúncio caro no ar',
 dor2:'Alguém precisava abrir anúncio por anúncio para ver qual estava caro. Cada dia era feito de um jeito, e anúncio ruim ficava rodando.',
 sol:'Revisão automática diária',
 sol2:'Todo dia de manhã, uma automação confere os anúncios e pausa os {caros}.',
 passos:`Ler - quanto cada anúncio gastou e quantos leads trouxe
Conferir - quantos viraram MQL, o lead qualificado, no CRM
Aplicar a regra - o mesmo limite de custo por MQL para todos
Pausar e avisar - pausa os caros e avisa o time no Slack às 8h
Revisar - o gestor de anúncios cuida do resto`,
 num:'R$ 360',num2:'de custo por MQL: passou disso, o anúncio para',
 fim:'Mesma regra, todo dia',
 fim2:'Antes, cada dia era feito de um jeito. Agora, todo anúncio passa pela mesma regra toda manhã, e o caro para sozinho.',
 extra:`# A régua
[lista]
titulo: a {régua} do custo por MQL
- Até R$ 180 por MQL | escalar: o anúncio ganha mais verba
- De R$ 180 a R$ 360 | revisar: o gestor de tráfego olha
- A partir de R$ 360 | pausar: a automação desliga sozinha
fala: A régua é o custo por MQL dos últimos 7 dias. Até 180 reais, o anúncio é escalado. Entre 180 e 360, o gestor de tráfego revisa. A partir de 360, a automação pausa sozinha.`},
{grupo:'Meta Ads (Instagram e Facebook)',rotulo:'Orçamento por conjunto de anúncios (em desenvolvimento)',
 nome:'Verba ajustada pela semana',tag:'',
 dor:'verba cortada no impulso',
 dor2:'A verba de cada conjunto de anúncios era ajustada na mão. Bastava um dia ruim para alguém cortar.',
 sol:'Ajuste semanal de verba',
 sol2:'Olha a semana inteira antes de aumentar ou diminuir a {verba}.',
 passos:`Ler - gasto e leads da última semana de cada conjunto
Comparar - custo por MQL do começo da semana contra o fim
Decidir - pausar, cortar 20%, aumentar 20% ou manter
Aprovar - o gestor de anúncios aprova antes de aplicar`,
 num:'20%',num2:'é o máximo que a verba muda de uma vez',
 fim:'Decisão pela semana',
 fim2:'Antes, um dia ruim bastava para cortar a verba. Agora a decisão olha a semana inteira, muda no máximo 20% e passa pelo gestor.'},
{grupo:'Meta Ads (Instagram e Facebook)',rotulo:'Campanhas de teste de criativos',
 nome:'Criativo novo passa por teste',tag:'',
 dor:'criativo novo sem prova',
 dor2:'Criativo novo entrava direto nas campanhas titulares, sem provar que funcionava. Muitas vezes o lead saía caro.',
 sol:'Campanha de teste',
 sol2:'Todo criativo novo é testado com a mesma {verba} e o mesmo prazo.',
 passos:`Receber - o time de conteúdo entrega o criativo novo
Testar - R$ 50 por dia, durante 7 dias
Cortar cedo - no quarto dia sai quem passou de R$ 52 por lead
Promover - os melhores vão para as campanhas titulares`,
 num:'40',num2:'criativos novos testados por mês',
 fim:'Só escala quem provou',
 fim2:'Antes, criativo novo entrava direto, sem prova. Agora todo criativo passa por 7 dias de teste, e só os melhores vão para as campanhas titulares.'},
{grupo:'Meta Ads (Instagram e Facebook)',rotulo:'Relatório semanal de CAC: quais anúncios viram venda',
 nome:'Anúncios que viram venda',tag:'',
 dor:'olhar só o MQL',
 dor2:'Os anúncios eram julgados só pelo custo por MQL. Ninguém via quais traziam reunião e venda.',
 sol:'Relatório de segunda',
 sol2:'Mostra os anúncios com o melhor e o pior {CAC}, o custo de cada venda.',
 passos:`Juntar - os números da semana que passou
Calcular - taxa de agendamento e CAC de cada anúncio
Filtrar - só anúncios com gasto relevante
Postar - os 5 melhores e os 5 piores no Slack, segunda às 8h`,
 num:'',num2:'',
 fim:'Anúncio bom vira venda',
 fim2:'Antes, o anúncio era julgado só pelo custo por MQL. Agora, toda segunda, o time vê os melhores e os piores pelo custo de cada venda.'},
{grupo:'Meta Ads (Instagram e Facebook)',rotulo:'Topo e meio de funil: anúncios que apresentam a marca',
 nome:'Topo e meio de funil',tag:'',
 dor:'anúncio sem avaliação',
 dor2:'Os anúncios de topo e meio de funil servem para a pessoa conhecer a marca, não para virar lead. Ficavam fora da régua de custo por MQL e ninguém avaliava.',
 sol:'Análise por etapa',
 sol2:'Mede cada anúncio pelo papel dele e decide manter ou {pausar}.',
 passos:`Levantar - os números de cada etapa
Comparar - com o normal daquela etapa
Achar - o anúncio que saiu do normal
Decidir - aumentar, manter, reduzir ou pausar`,
 num:'',num2:'',
 fim:'Cada anúncio, pelo seu papel',
 fim2:'Antes, esses anúncios ficavam sem avaliação. Agora cada um é medido pelo papel que tem, e o que sai do normal é revisto.'},
{grupo:'Meta Ads (Instagram e Facebook)',rotulo:'C46: anúncios que ajudam sem aparecer na conta',
 nome:'Anúncio que ajuda sem aparecer',tag:'',
 dor:'anúncio desligado injustamente',
 dor2:'Tem criativo que faz a pessoa conhecer a gente, mas ela vira lead por outro caminho. Na campanha de lead ele parecia caro e era desligado.',
 sol:'Automação da C46',
 sol2:'Uma automação acha esses criativos e leva para a {C46}, a campanha de meio de funil.',
 passos:`Olhar - 30 dias de gasto e leads de cada criativo
Cruzar - com quem virou lead e MQL no CRM
Mover - cria o anúncio na C46
Desligar o original - só depois que o novo funciona
Revisar - o gestor de anúncios confere`,
 num:'',num2:'',
 fim:'Anúncio bom, no lugar certo',
 fim2:'Antes, o criativo que ajudava sem aparecer na conta era desligado. Agora ele vai para a C46, e o original só sai quando o novo já funciona.'},
// ── Anúncios no Google ──────────────────────────────────────────
{grupo:'Google Ads',rotulo:'Recomendações semanais do Google Ads',
 nome:'Sugestões do Google no Slack',tag:'',
 dor:'revisão feita na mão',
 dor2:'Toda semana alguém revisava a conta do Google Ads item por item: termos de busca, negativas, verba e textos. Levava tempo e ficava coisa para trás.',
 sol:'Sugestões no Slack',
 sol2:'Toda segunda chegam sugestões no Slack, e só as {aprovadas} são aplicadas.',
 passos:`Analisar - uma automação lê a conta toda segunda
Sugerir - posta cada sugestão numerada no Slack
Aprovar - o gestor responde com o número da sugestão
Aplicar - a mudança é feita sozinha`,
 num:'',num2:'',
 fim:'Aprovar é responder no Slack',
 fim2:'Antes, alguém revisava a conta item por item, e ficava coisa para trás. Agora a sugestão chega pronta, e aprovar é responder com um número.'},
{grupo:'Google Ads',rotulo:'C16: shorts do YouTube viram anúncio',
 nome:'Shorts na C16',tag:'',
 dor:'anúncio montado à mão',
 dor2:'Cada short novo do nosso YouTube precisava virar anúncio na C16, a campanha de vídeo do Google. Alguém tinha que lembrar e montar um por um.',
 sol:'Shorts na C16',
 sol2:'Toda segunda, cada short {novo} vira anúncio na C16.',
 passos:`Ler - os shorts publicados no YouTube
Filtrar - tira os que já estão na C16
Criar - até 10 anúncios por vez
Avisar - o resultado no Slack às 8h
Conferir - o gestor vê se o Google aprovou`,
 num:'',num2:'',
 fim:'Vídeo publicado, anúncio no ar',
 fim2:'Antes, alguém tinha que lembrar e montar cada anúncio. Agora, todo short publicado vira anúncio na C16 toda segunda, sem ninguém montar.'},
{grupo:'Google Ads',rotulo:'C17: shorts novos no remarketing',
 nome:'Shorts no remarketing da C17',tag:'',
 dor:'remarketing sempre igual',
 dor2:'A C17 é o remarketing: mostra vídeos para quem já conhece a Cardápio Web. Sem atualizar, a pessoa via sempre os mesmos.',
 sol:'Shorts na C17',
 sol2:'Toda segunda, os shorts novos entram no {remarketing}.',
 passos:`Ler - os 15 shorts mais recentes
Filtrar - tira os que já estão na C17
Criar - até 5 anúncios por vez
Avisar - o resultado no Slack
Conferir - o gestor vê se o Google aprovou`,
 num:'',num2:'',
 fim:'Quem já nos viu, vê coisa nova',
 fim2:'Antes, o remarketing mostrava sempre os mesmos vídeos. Agora, toda segunda, os shorts novos entram, e quem já nos conhece sempre vê algo novo.'},
// ── Site e criação ──────────────────────────────────────────────
{grupo:'Site e criação',rotulo:'Criação de página: do Figma ao WordPress',
 nome:'Página nova sem depender de ninguém',tag:'',
 dor:'só uma pessoa sabia',
 dor2:'Só uma pessoa do time sabia colocar uma página nova no site. Quando ela não podia, tudo parava.',
 sol:'Página pelo Claude',
 sol2:'O frame do Figma vira página no {WordPress} com um pedido ao Claude.',
 passos:`Desenho - o designer passa o frame do Figma
Pedido - a pessoa pede a página ao Claude
Montagem - a página é criada e comparada com o desenho
Conferir - formulário, botões e versão de celular`,
 num:'',num2:'',
 fim:'Página no ar sem depender de uma pessoa',
 fim2:'Antes, só uma pessoa colocava página no ar, e tudo parava sem ela. Agora qualquer pessoa pede ao Claude, e a página sai conferida com o desenho.'},
{grupo:'Site e criação',rotulo:'Clarity: revisão semanal das páginas',
 nome:'Páginas no Clarity',tag:'',
 dor:'página piorando escondida',
 dor2:'O Clarity, que mostra como as pessoas usam o site, só era aberto quando alguém lembrava. Página ruim passava semanas sem ninguém ver.',
 sol:'Leitura semanal',
 sol2:'Toda semana compara como as pessoas usam as cinco {páginas} principais.',
 passos:`Abrir - os números da semana que passou
Comparar - até onde as pessoas rolam e quanto tempo ficam
Ver - os mapas de calor das páginas que pioraram
Decidir - o que muda em cada página`,
 num:'5',num2:'melhorias sugeridas já na primeira semana',
 fim:'Página que piora não passa despercebida',
 fim2:'Antes, a página ruim passava semanas escondida. Agora, toda semana, o time vê as que pioraram e decide o que muda.'},
{grupo:'Site e criação',rotulo:'Reunião de Análise de Criativos',
 nome:'Reunião de análise dos anúncios',tag:'',
 dor:'ideia solta',
 dor2:'Os resultados dos criativos só eram vistos no nível da campanha. As ideias novas surgiam soltas, sem hora para discutir.',
 sol:'Reunião de anúncios',
 sol2:'Um encontro fixo para ver os {resultados} e juntar ideias.',
 passos:`Preparar - o gestor de anúncios junta os resultados
Trazer - cada pessoa chega com ideias
Discutir - o que funcionou e por quê
Registrar - as melhores ideias viram hipóteses`,
 num:'',num2:'',
 fim:'Ideia boa vira teste',
 fim2:'Antes, as ideias surgiam soltas, sem hora para discutir. Agora há um encontro fixo, e as melhores viram hipóteses para testar.'},
{grupo:'Site e criação',rotulo:'Análise dos anúncios dos concorrentes',
 nome:'De olho nos concorrentes',tag:'',
 dor:'achismo sobre concorrente',
 dor2:'O que se sabia dos concorrentes vinha só do site e do título dos anúncios. Quando abrimos as imagens, três conclusões mudaram.',
 sol:'Análise dos concorrentes',
 sol2:'A cada sprint, olhamos cada {criativo} real dos concorrentes.',
 passos:`Contar - anúncios no ar de cada um na Biblioteca de Anúncios da Meta
Ler - texto, imagem e para onde o anúncio leva
Guardar - salva cada anúncio como prova
Comparar - o que mudou desde a última vez
Entregar - um documento para o time`,
 num:'7',num2:'concorrentes acompanhados',
 fim:'Conclusão com anúncio de verdade',
 fim2:'Antes, o que se sabia vinha só do site e do título. Agora cada conclusão vem do anúncio real, salvo como prova, de 7 concorrentes.'},
// ── Jeito de trabalhar do time ──────────────────────────────────
{grupo:'Jeito de trabalhar do time',rotulo:'Vigias do Growth: alertas que o time lê',
 nome:'Alertas que o time lê',tag:'',
 dor:'alerta que ninguém lê',
 dor2:'Os vigias, robôs que olham nossos sistemas, mandavam alerta demais, muitos sem importância. Em poucos dias, ninguém lia mais.',
 sol:'Filtro de alertas',
 sol2:'Só chega no Slack o alerta que é {urgente}.',
 passos:`Receber - o vigia manda o alerta
Filtrar - segura o que não é urgente
Avisar - o urgente vai para o canal vigias-growth
Ouvir - o time reage dizendo se ajudou
Revisar - a cada 15 dias, o vigia barulhento é ajustado`,
 num:'',num2:'',
 fim:'Menos alerta, mais atenção',
 fim2:'Antes, tinha tanto alerta que ninguém lia mais. Agora só chega o urgente, e o vigia barulhento é ajustado a cada 15 dias.'},
{grupo:'Jeito de trabalhar do time',rotulo:'Como criar um experimento de growth',
 nome:'Como criamos um teste',tag:'',
 dor:'teste sem controle',
 dor2:'Cada teste era acompanhado numa planilha, na mão. A ideia ia direto para a prática e a decisão saía com dado pela metade.',
 sol:'Máquina de Experimentos',
 sol2:'Toda ideia de teste é revisada antes e medida do mesmo {jeito}.',
 passos:`Escrever - contexto, hipótese e a métrica que vai medir
Aprovar - o coordenador valida a prioridade
Cadastrar - o teste entra na Máquina de Experimentos
Acompanhar - o número é registrado todo dia
Concluir - o resultado fica documentado`,
 num:'',num2:'',
 fim:'Teste organizado, decisão segura',
 fim2:'Antes, a ideia ia direto para a prática e a decisão saía com dado pela metade. Agora toda ideia é revisada, medida do mesmo jeito e documentada.'},
{grupo:'Jeito de trabalhar do time',rotulo:'Como nasce uma automação',
 nome:'Como nasce uma automação',tag:'',
 dor:'tarefa repetida',
 dor2:'Tinha gente repetindo a mesma tarefa na mão todo dia. Trabalho manual atrasa e às vezes é esquecido.',
 sol:'Pedido de automação',
 sol2:'O pedido vira um robô que faz a tarefa {sozinho}.',
 passos:`Pedir - o pedido vira card na sprint
Desenhar - entender o problema e esboçar a solução
Construir - montar a automação no n8n ou em código
Testar - a liderança revisa antes de ligar
Ligar - e acompanhar nos primeiros dias`,
 num:'',num2:'',
 fim:'O que se repete, roda sozinho',
 fim2:'Antes, a mesma tarefa era repetida na mão todo dia. Agora o pedido vira um robô, que a liderança revisa antes de ligar.'},
{grupo:'Jeito de trabalhar do time',rotulo:'Ferramenta nova sempre documentada',
 nome:'Ferramenta nova, processo escrito',tag:'',
 dor:'mudança sem registro',
 dor2:'Quando surge uma ferramenta nova, o jeito de trabalhar muda, mas ninguém escreve isso. Quem chega depois não sabe como fazer.',
 sol:'Processo de criação',
 sol2:'Toda ferramenta nova só termina quando está em uso e {escrita}.',
 passos:`Pedir - a liderança coloca na sprint
Construir - quem recebeu desenvolve
Validar - a liderança revisa
Avisar - o time fica sabendo na daily
Documentar - quem criou escreve como funciona`,
 num:'',num2:'',
 fim:'Tudo novo, tudo registrado',
 fim2:'Antes, a ferramenta nova mudava o jeito de trabalhar e ninguém escrevia. Agora ela só termina quando está em uso e documentada.'},
{grupo:'Jeito de trabalhar do time',rotulo:'Dado diário da planilha de acompanhamento no Slack',
 nome:'Placar do dia no Slack',tag:'',
 dor:'número anotado à mão',
 dor2:'Para saber quantos leads chegaram no dia em cada tier, alguém abria a RD Station e o Pipedrive e anotava tudo na mão.',
 sol:'Placar automático',
 sol2:'Todo dia, antes da {meia-noite}, o placar do dia chega no Slack.',
 passos:`Disparar - às 23h50, todo dia
Buscar - os números na RD Station e no Pipedrive
Calcular - o total por tier e o percentual de Tier 1 a 3
Postar - o placar no canal do time
Anotar - o coordenador passa para a planilha`,
 num:'',num2:'',
 fim:'Placar no Slack, sem anotar à mão',
 fim2:'Antes, alguém abria a RD Station e o Pipedrive para anotar o número. Agora o placar chega sozinho no Slack, antes da meia-noite.'},
];
