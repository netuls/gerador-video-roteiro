// Processos da Cardápio Web prontos para virar vídeo (Modo simples > "Processos da Cardápio Web").
// Cada um segue dor → solução → fluxo, tirado da folha do processo no Confluence ([OFF] Marketing)
// ou do caminho do lead no banco da jornada. Para incluir um processo novo, copie um bloco e troque os campos.
// Campos: grupo, rotulo (o que aparece na lista), nome, tag, dor, dor2, sol, sol2 ({chaves} em UMA palavra),
// passos (3 a 5, "Etapa - detalhe", um por linha), num, num2, fim.
const PROCESSOS = [
// ── Caminho do lead ─────────────────────────────────────────────
{grupo:'Caminho do lead',rotulo:'Caminho do lead: tier antigo (até 01/12/2026)',
 nome:'Caminho do lead: tier antigo',tag:'',
 dor:'tier que não entregava',
 dor2:'O lead caía em seis tiers por uma matriz de porte e canal. Só o Tier 1 e o Tier 5 entregavam a conversão prometida.',
 sol:'Tier por matriz',
 sol2:'Cruza o porte do faturamento com o canal e escolhe um de {seis} tiers.',
 passos:`Formulário - o dono informa faturamento e segmento
Porte e canal - o faturamento vira porte e a origem vira canal
Matriz - o cruzamento dá Tier 1, 2, 3.1, 3.2, 4 ou 5
Cadência - o lead entra na cadência do tier na Meetime
Atendimento - SDR, closer, negócio no Pipedrive e venda`,
 num:'2 de 6',num2:'tiers entregavam a conversão que prometiam',
 fim:'A régua velha prometia mais do que entregava.'},
{grupo:'Caminho do lead',rotulo:'Caminho do lead: tier novo por pontos (desde 01/12/2026)',
 nome:'Caminho do lead: tier novo',tag:'',
 dor:'tier que não acertava',
 dor2:'Na régua antiga, o Tier 2 prometia 13% e entregava 10,5%. O 3.1 e o 3.2 prometiam 10% e entregavam perto de 6%.',
 sol:'Tier por pontos',
 sol2:'Soma faturamento, canal e segmento de 0 a {100} e separa em três tiers.',
 passos:`Formulário - o dono informa faturamento, segmento e canal
Pontos - faturamento vale até 50, canal até 30 e segmento até 20
Tier - 64 ou mais é Tier 1, de 45 a 63 Tier 2, até 44 Tier 3
Cadência - o lead entra na cadência nova do tier na Meetime
Atendimento - SDR, closer, negócio no Pipedrive e venda`,
 num:'19,8%',num2:'de conversão no Tier 1, cerca de três vezes o Tier 2',
 fim:'Cada tier converte cerca de três vezes o de baixo.'},
// ── Mídia: Meta ─────────────────────────────────────────────────
{grupo:'Mídia: Meta',rotulo:'Otimização diária de anúncios da Meta',
 nome:'Otimização diária da Meta',tag:'',
 dor:'otimização no olho',
 dor2:'A otimização era feita olhando criativo por criativo no Gerenciador. Cada dia saía de um jeito.',
 sol:'Otimização diária',
 sol2:'Aplica a mesma régua todo dia e pausa sozinha os anúncios {caros}.',
 passos:`Ler a conta - gasto e lead por anúncio, de ontem e dos 16 dias antes
Cruzar com o CRM - lead e MQL de cada anúncio
Aplicar a régua - escalar, revisar ou pausar pelo custo por MQL de 7 dias
Pausar e avisar - pausa os caros e posta no alertas-ads às 8h
Decidir o resto - o gestor de tráfego cuida de campanha e conjunto`,
 num:'R$ 360',num2:'de custo por MQL: a partir daí o anúncio é pausado',
 fim:'Mesma régua, todo dia, sem esquecer nenhum anúncio.'},
{grupo:'Mídia: Meta',rotulo:'Orçamento por conjunto de anúncios da Meta (em desenvolvimento)',
 nome:'Orçamento por conjunto da Meta',tag:'',
 dor:'verba mexida à mão',
 dor2:'A verba de cada conjunto era mexida à mão no Gerenciador. Um dia ruim já fazia cortar.',
 sol:'Régua de conjuntos',
 sol2:'Compara o começo e o fim da semana antes de mexer na {verba}.',
 passos:`Ler 7 dias - gasto e lead de cada conjunto
Cruzar com o CRM - custo por MQL ajustado de cada período
Comparar períodos - dias 1 a 4 contra dias 5 a 7
Decidir - pausar, reduzir 20%, escalar 20% ou manter
Aprovar - o gestor de tráfego aprova e a ação é aplicada`,
 num:'20%',num2:'de verba a menos ou a mais, nunca um corte no escuro',
 fim:'Ninguém reage a um dia ruim.'},
{grupo:'Mídia: Meta',rotulo:'Campanhas de teste de Meta Ads',
 nome:'Teste de criativos na Meta',tag:'',
 dor:'criativo sem prova',
 dor2:'Criativo novo disputava verba nas campanhas titulares sem ter provado resultado. O lead saía caro.',
 sol:'Campanha de teste',
 sol2:'Cada criativo novo ganha a mesma verba, o mesmo prazo e um corte no {quarto} dia.',
 passos:`Receber o criativo - o time de conteúdo entrega ao gestor de tráfego
Montar o teste - um conjunto com R$ 50 por dia, por 7 dias
Cortar cedo - no 4º dia, sai quem passou de R$ 52 por lead
Promover - os vencedores vão para as campanhas titulares
Relatório - o gestor de tráfego fecha a rodada`,
 num:'40',num2:'criativos novos testados por mês',
 fim:'Só disputa verba o criativo que já provou.'},
{grupo:'Mídia: Meta',rotulo:'Relatório semanal de agendamento e CAC da Meta',
 nome:'Relatório semanal de CAC',tag:'',
 dor:'só custo por MQL',
 dor2:'As automações da Meta julgavam só pelo custo por MQL. Faltava ver o que chegava à reunião e à venda.',
 sol:'Relatório semanal',
 sol2:'Mostra os cinco melhores e os cinco piores anúncios pelo {CAC}.',
 passos:`Ler a semana - semana fechada e os últimos 14 dias
Somar - leads, gasto, CAC e taxa de agendamento por anúncio
Filtrar - só quem gastou R$ 300 ou mais e está no ar há 7 dias
Ordenar - os 5 melhores e os 5 piores
Postar - no alertas-ads às 8h de segunda`,
 num:'',num2:'',
 fim:'Veja o que chega à venda, não só ao lead.'},
{grupo:'Mídia: Meta',rotulo:'Análise de topo e meio de funil da Meta',
 nome:'Topo e meio de funil da Meta',tag:'',
 dor:'campanha sem avaliação',
 dor2:'As campanhas de topo e meio não geram lead, então ficavam fora da régua de custo por MQL. Ninguém avaliava.',
 sol:'Rotina de análise',
 sol2:'Mede cada etapa pelo que ela entrega e decide escalar, manter ou {pausar}.',
 passos:`Abrir o Gerenciador - levantar os indicadores de cada etapa
Comparar - cada indicador contra o histórico da etapa
Achar o desvio - criativo, conjunto ou público fora da margem
Decidir - escalar, manter, reduzir ou pausar
Registrar - alinhar troca de criativo com Conteúdo`,
 num:'',num2:'',
 fim:'Cada etapa medida pelo que ela entrega.'},
{grupo:'Mídia: Meta',rotulo:'Criativos que convertem em outros canais (C46)',
 nome:'Criativos para a C46',tag:'',
 dor:'criativo parecendo caro',
 dor2:'Alguns criativos influenciam a pessoa, que depois converte por outro caminho. Na campanha de lead pareciam caros e eram movidos à mão.',
 sol:'Automação da C46',
 sol2:'Acha esses criativos e leva para o meio de funil {sozinha}.',
 passos:`Coletar - gasto e leads da Meta dos últimos 30 dias
Cruzar - compara com leads e MQL do CRM
Criar o lote - conjunto, criativo e anúncio na C46
Pausar a origem - quando o lote funciona
Revisar - o gestor de tráfego confere o que falhou`,
 num:'',num2:'',
 fim:'Cada criativo no papel certo do funil.'},
// ── Mídia: Google ───────────────────────────────────────────────
{grupo:'Mídia: Google',rotulo:'Recomendações semanais do Google Ads',
 nome:'Recomendações do Google Ads',tag:'',
 dor:'análise item por item',
 dor2:'Cada análise da conta (termos, negativas, verba, anúncios) era rodada à mão, uma por uma.',
 sol:'Relatório semanal',
 sol2:'Toda segunda posta as recomendações e aplica só as {aprovadas}.',
 passos:`Gerar - a automação lê a conta toda segunda
Postar - cada recomendação numerada no Slack
Aprovar - o gestor de tráfego responde o código na thread
Aplicar - negativas, campanhas e títulos mudam sozinhos
Anomalias - o resumo da semana anterior`,
 num:'',num2:'',
 fim:'Aprovar vira uma palavra na thread.'},
{grupo:'Mídia: Google',rotulo:'Shorts novos na campanha de vídeo do Google (C16)',
 nome:'Shorts na campanha de vídeo',tag:'',
 dor:'anúncio feito à mão',
 dor2:'Todo short novo do @cardapioweb precisava virar anúncio na campanha de vídeo. Isso era feito à mão.',
 sol:'Shorts na C16',
 sol2:'Toda segunda cria um anúncio para cada short {novo}.',
 passos:`Ler o canal - shorts publicados no YouTube
Filtrar - tira os que já estão na C16 e os #TBT
Criar - até 10 anúncios por rodada, com os textos padrão
Avisar - o resultado no alertas-ads às 8h
Conferir - o gestor de tráfego vê se o Google aprovou`,
 num:'',num2:'',
 fim:'Short publicado, anúncio no ar.'},
{grupo:'Mídia: Google',rotulo:'Shorts novos na campanha de remarketing do Google (C17)',
 nome:'Shorts no remarketing',tag:'',
 dor:'remarketing sem novidade',
 dor2:'O remarketing mostra vídeo para quem já viu o @cardapioweb. Cada short novo virava anúncio à mão.',
 sol:'Shorts na C17',
 sol2:'Toda segunda leva os shorts novos para o {remarketing}.',
 passos:`Ler o canal - os 15 shorts mais recentes
Filtrar - tira os que já estão na C17 e os #TBT
Criar - até 5 anúncios por rodada, com a página do Google
Postar - o resultado no Slack, mesmo sem short novo
Conferir - o gestor de tráfego vê se o Google aprovou`,
 num:'',num2:'',
 fim:'Quem já viu sempre vê coisa nova.'},
// ── Criativo e páginas ──────────────────────────────────────────
{grupo:'Criativo e páginas',rotulo:'Criação de página: do Figma ao ar',
 nome:'Do Figma ao ar',tag:'',
 dor:'só uma pessoa sabia',
 dor2:'Só uma pessoa sabia colocar uma página no ar, e montava tudo na mão.',
 sol:'Criação de página',
 sol2:'Transforma o frame do Figma em página no {WordPress}, com formulário ligado.',
 passos:`Confirmar o frame - o designer passa projeto e nome do frame
Abrir o Claude Code - onde a skill roda
Fazer o pedido - frame, título, formulário e domínio
A skill monta - lê o Figma, cria a página e tira prints
Conferir - formulário, botões e celular`,
 num:'',num2:'',
 fim:'Qualquer pessoa coloca uma página no ar.'},
{grupo:'Criativo e páginas',rotulo:'Análise semanal das páginas no Clarity',
 nome:'Páginas no Clarity',tag:'',
 dor:'Clarity esquecido',
 dor2:'O Clarity só era aberto quando alguém lembrava ou quando a página já parecia ruim.',
 sol:'Leitura semanal',
 sol2:'Toda semana compara rolagem e tempo das cinco {páginas} principais.',
 passos:`Abrir a semana - semana fechada, nos dois projetos do Clarity
Tirar os números - sessões, rolagem e tempo ativo
Olhar os mapas - calor e rolagem de quem piorou
Registrar - um bloco por semana na página de registro
Decidir - quem cuida das páginas escolhe o que muda`,
 num:'5',num2:'sugestões de melhoria na primeira leitura',
 fim:'Página que piora aparece na semana seguinte.'},
{grupo:'Criativo e páginas',rotulo:'Reunião de Análise de Criativos',
 nome:'Análise de criativos',tag:'',
 dor:'ideia sem hora certa',
 dor2:'O resultado dos criativos só era visto no nível da campanha, e as ideias novas apareciam soltas.',
 sol:'Reunião de análise',
 sol2:'Um encontro de até {1h} para ler os criativos e juntar ideias.',
 passos:`Preparar - o gestor de tráfego reúne os resultados do ciclo
Trazer ideias - cada pessoa chega com sugestões
Apresentar - o que performou e os ângulos
Discutir - as ideias viram hipóteses
Registrar - gravação e transcrição no Drive`,
 num:'',num2:'',
 fim:'Ideia boa vira hipótese, não conversa solta.'},
{grupo:'Criativo e páginas',rotulo:'Análise competitiva de criativos dos concorrentes',
 nome:'Análise dos concorrentes',tag:'',
 dor:'leitura sem prova',
 dor2:'A leitura dos concorrentes saía de sites e títulos de anúncio. Quando as artes foram abertas, três conclusões mudaram.',
 sol:'Análise competitiva',
 sol2:'A cada sprint lê os anúncios dos concorrentes em cima do {criativo} real.',
 passos:`Contar - anúncios ativos de cada concorrente na Biblioteca da Meta
Ler - texto, arte, data e destino de cada criativo
Guardar - baixa o criativo e confere a oferta no site
Comparar - o que entrou e saiu desde a rodada anterior
Entregar - documento com a matriz de ângulos no Drive`,
 num:'7',num2:'concorrentes acompanhados no Brasil',
 fim:'Toda leitura aponta para um anúncio de verdade.'},
// ── Processos do time ───────────────────────────────────────────
{grupo:'Processos do time',rotulo:'Vigias do Growth: base comum de alertas',
 nome:'Base comum dos vigias',tag:'',
 dor:'alerta que ninguém lê',
 dor2:'O canal enchia de alertas iguais e sem importância. Depois de poucos dias, ninguém mais lia.',
 sol:'Base de alertas',
 sol2:'Filtra os alertas e só manda ao canal o que é {crítico}.',
 passos:`Pedido - o vigia manda título e descrição
Validar - recusa o incompleto e segura o que não é crítico
Postar - o alerta crítico vai para o vigias-growth
Ler reações - joinha ou silenciar, a cada 30 minutos
Revisar - a cada 15 dias, aponta o vigia barulhento`,
 num:'50%',num2:'de barulho: acima disso o vigia é revisto',
 fim:'Canal limpo, time atento.'},
{grupo:'Processos do time',rotulo:'Como criar um novo experimento de growth',
 nome:'Criar um experimento',tag:'',
 dor:'teste sem acompanhamento',
 dor2:'Cada teste era acompanhado numa planilha, à mão. A ideia ia direto para a prática e a decisão saía com dado incompleto.',
 sol:'Máquina de Experimentos',
 sol2:'Toda hipótese passa por revisão e é medida do mesmo {jeito}.',
 passos:`Estruturar - contexto, hipótese e métrica
Aprovar - o coordenador de Growth valida a prioridade
Cadastrar - a hipótese entra na Máquina de Experimentos
Acompanhar - a métrica do dia é registrada
Concluir - o pós-mortem vai para o Confluence`,
 num:'',num2:'',
 fim:'Teste estruturado, decisão segura.'},
{grupo:'Processos do time',rotulo:'Criação de automações do Growth',
 nome:'Criar uma automação',tag:'',
 dor:'tarefa repetida na mão',
 dor2:'Alguém repetia uma tarefa na mão todo dia. Trabalho manual atrasa e é esquecido.',
 sol:'Criação de automações',
 sol2:'Transforma o pedido em automação no ar, no n8n ou em {código}.',
 passos:`Pedido - vira card na sprint pela liderança
Entender e esboçar - o briefing e a lógica no quadro branco
Construir - com ou sem IA, no lugar certo
Testar e revisar - a liderança revisa antes de ligar
Ligar - e acompanhar nos primeiros dias`,
 num:'',num2:'',
 fim:'O que se repete passa a acontecer sozinho.'},
{grupo:'Processos do time',rotulo:'Criação de ferramentas e processos novos',
 nome:'Ferramentas e processos novos',tag:'',
 dor:'mudança sem registro',
 dor2:'Uma ferramenta nova muda o jeito de trabalhar, mas ninguém percebe que um processo nasceu. Nada fica escrito.',
 sol:'Processo de criação',
 sol2:'Leva a demanda até o jeito novo estar em uso e {escrito}.',
 passos:`Demanda - a liderança inclui na sprint
Construir - quem recebeu desenvolve
Validar - a liderança revisa
Comunicar - aviso na daily
Documentar - quem criou escreve, o time adota`,
 num:'',num2:'',
 fim:'Tudo novo, tudo registrado.'},
{grupo:'Processos do time',rotulo:'Dado diário da planilha de acompanhamento (Slack)',
 nome:'Placar diário no Slack',tag:'',
 dor:'número anotado à mão',
 dor2:'Para saber o número do dia de SQL, CQL e TQL, alguém entrava na RD e no Pipedrive e anotava tudo na mão.',
 sol:'Placar diário',
 sol2:'Busca os números do dia e posta no Slack antes da {meia-noite}.',
 passos:`Disparo - o n8n chama o script às 23h50
Buscar - segmentações da RD e filtros do Pipedrive
Calcular - total por tier e percentual de T1 a T3
Postar - o placar no canal de alertas do Growth
Preencher - o coordenador de Growth copia para a planilha`,
 num:'',num2:'',
 fim:'Ninguém mais abre dois sistemas para anotar um número.'},
];
