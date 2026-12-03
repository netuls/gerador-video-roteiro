// Processos da Cardápio Web prontos para virar vídeo (Modo simples > "Processos da Cardápio Web").
// Escritos para quem NÃO é do time: sem siglas internas, cada um na ordem dor → solução → fluxo.
// Para incluir um processo novo, copie um bloco e troque os campos.
// Campos: grupo, rotulo (o que aparece na lista), nome, tag, dor (até 4 palavras), dor2, sol,
// sol2 ({chaves} em UMA palavra), passos (3 a 5, "Etapa - detalhe", um por linha), num, num2, fim.
const PROCESSOS = [
// ── Vendas ──────────────────────────────────────────────────────
{grupo:'Vendas',rotulo:'Caminho do contato: o que mudou na régua (dez/2026)',
 nome:'A nova régua dos contatos',tag:'',
 dor:'previsão que não acertava',
 dor2:'Todo restaurante que pede contato recebe uma nota de chance de virar cliente. A régua antiga separava em seis grupos, e quatro deles fechavam bem menos do que o previsto.',
 sol:'Nova régua de pontos',
 sol2:'Agora cada contato ganha uma nota de 0 a 100 e cai em só {três} grupos.',
 passos:`Antes - seis grupos, por tamanho do restaurante e origem do contato
Agora - uma nota de 0 a 100, somando faturamento, origem e tipo de restaurante
Três grupos - nota alta, média ou baixa
Atendimento - cada grupo recebe um ritmo de contato do time de vendas
Venda - o vendedor faz a reunião e fecha`,
 num:'3 vezes',num2:'mais vendas em cada grupo do que no grupo de baixo',
 fim:'Menos grupos, previsão mais certa.'},
// ── Anúncios no Instagram e Facebook ────────────────────────────
{grupo:'Anúncios no Instagram e Facebook',rotulo:'Revisão diária automática dos anúncios',
 nome:'Anúncio caro pausado sozinho',tag:'',
 dor:'anúncio caro no ar',
 dor2:'Alguém precisava abrir anúncio por anúncio para ver qual estava caro. Cada dia era feito de um jeito, e anúncio ruim ficava rodando.',
 sol:'Revisão automática diária',
 sol2:'Todo dia de manhã, uma automação confere os anúncios e pausa os {caros}.',
 passos:`Ler - quanto cada anúncio gastou e quantos contatos trouxe
Conferir - quantos desses contatos eram bons de verdade
Aplicar a regra - o mesmo limite de custo para todos
Pausar e avisar - pausa os caros e avisa o time no Slack às 8h
Revisar - o gestor de anúncios cuida do resto`,
 num:'R$ 360',num2:'por contato bom: passou disso, o anúncio para',
 fim:'Mesma regra, todo dia, para todo anúncio.'},
{grupo:'Anúncios no Instagram e Facebook',rotulo:'Ajuste semanal da verba (em desenvolvimento)',
 nome:'Verba ajustada pela semana',tag:'',
 dor:'verba cortada no impulso',
 dor2:'O dinheiro de cada grupo de anúncios era ajustado na mão. Bastava um dia ruim para alguém cortar.',
 sol:'Ajuste semanal de verba',
 sol2:'Olha a semana inteira antes de aumentar ou diminuir a {verba}.',
 passos:`Ler - gasto e resultado da última semana de cada grupo
Comparar - o começo da semana contra o fim
Decidir - pausar, cortar 20%, aumentar 20% ou manter
Aprovar - o gestor de anúncios aprova antes de aplicar`,
 num:'20%',num2:'é o máximo que a verba muda de uma vez',
 fim:'Decisão pela semana, não por um dia ruim.'},
{grupo:'Anúncios no Instagram e Facebook',rotulo:'Teste de anúncios novos',
 nome:'Anúncio novo passa por teste',tag:'',
 dor:'anúncio novo sem prova',
 dor2:'Anúncio novo entrava direto nas campanhas principais, sem provar que funcionava. Muitas vezes saía caro.',
 sol:'Campanha de teste',
 sol2:'Todo anúncio novo é testado com o mesmo {dinheiro} e o mesmo prazo.',
 passos:`Receber - o time de conteúdo entrega o anúncio novo
Testar - R$ 50 por dia, durante 7 dias
Cortar cedo - no quarto dia sai quem está caro
Promover - os melhores vão para as campanhas principais`,
 num:'40',num2:'anúncios novos testados por mês',
 fim:'Só ganha dinheiro quem já provou.'},
{grupo:'Anúncios no Instagram e Facebook',rotulo:'Relatório semanal: quais anúncios viram venda',
 nome:'Anúncios que viram venda',tag:'',
 dor:'olhar só o contato',
 dor2:'Os anúncios eram julgados só pelo custo de cada contato. Ninguém via quais traziam reunião e venda.',
 sol:'Relatório de segunda',
 sol2:'Mostra quais anúncios trazem mais {vendas} pelo dinheiro gasto.',
 passos:`Juntar - os números da semana que passou
Calcular - quanto custou cada reunião e cada venda
Filtrar - só anúncios com gasto relevante
Postar - os 5 melhores e os 5 piores no Slack, segunda às 8h`,
 num:'',num2:'',
 fim:'Anúncio bom é o que vira venda.'},
{grupo:'Anúncios no Instagram e Facebook',rotulo:'Anúncios que apresentam a marca',
 nome:'Anúncios de apresentar a marca',tag:'',
 dor:'anúncio sem avaliação',
 dor2:'Alguns anúncios servem para a pessoa conhecer a marca, não para deixar contato. Por isso ninguém sabia se estavam indo bem.',
 sol:'Análise por etapa',
 sol2:'Mede cada anúncio pelo papel dele e decide manter ou {pausar}.',
 passos:`Levantar - os números de cada etapa
Comparar - com o normal daquela etapa
Achar - o anúncio que saiu do normal
Decidir - aumentar, manter, reduzir ou pausar`,
 num:'',num2:'',
 fim:'Cada anúncio julgado pelo que ele deveria fazer.'},
{grupo:'Anúncios no Instagram e Facebook',rotulo:'Anúncios que ajudam sem aparecer na conta',
 nome:'Anúncio que ajuda sem aparecer',tag:'',
 dor:'anúncio desligado injustamente',
 dor2:'Tem anúncio que faz a pessoa conhecer a gente, mas ela vira contato por outro caminho. Na conta ele parecia caro e era desligado.',
 sol:'Campanha de apoio',
 sol2:'Uma automação acha esses anúncios e muda eles de {lugar} em vez de desligar.',
 passos:`Olhar - 30 dias de gasto e contatos de cada anúncio
Cruzar - com quem virou contato bom depois
Mover - cria o anúncio na campanha de apoio
Desligar o original - só depois que o novo funciona
Revisar - o gestor de anúncios confere`,
 num:'',num2:'',
 fim:'Anúncio bom, no lugar certo.'},
// ── Anúncios no Google ──────────────────────────────────────────
{grupo:'Anúncios no Google',rotulo:'Sugestões semanais para o Google',
 nome:'Sugestões do Google no Slack',tag:'',
 dor:'revisão feita na mão',
 dor2:'Toda semana alguém revisava a conta do Google item por item: palavras, verba e textos. Levava tempo e ficava coisa para trás.',
 sol:'Sugestões no Slack',
 sol2:'Toda segunda chegam sugestões no Slack, e só as {aprovadas} são aplicadas.',
 passos:`Analisar - uma automação lê a conta toda segunda
Sugerir - posta cada sugestão numerada no Slack
Aprovar - o gestor responde com o número da sugestão
Aplicar - a mudança é feita sozinha`,
 num:'',num2:'',
 fim:'Aprovar vira uma resposta no Slack.'},
{grupo:'Anúncios no Google',rotulo:'Vídeos curtos do YouTube viram anúncio',
 nome:'Vídeo curto vira anúncio',tag:'',
 dor:'anúncio montado à mão',
 dor2:'Cada vídeo curto novo do nosso YouTube precisava virar anúncio. Alguém tinha que lembrar e montar um por um.',
 sol:'Anúncio automático',
 sol2:'Toda segunda, cada vídeo curto {novo} vira anúncio no Google.',
 passos:`Ler - os vídeos curtos publicados no YouTube
Filtrar - tira os que já viraram anúncio
Criar - até 10 anúncios por vez
Avisar - o resultado no Slack às 8h
Conferir - o gestor vê se o Google aprovou`,
 num:'',num2:'',
 fim:'Vídeo publicado, anúncio no ar.'},
{grupo:'Anúncios no Google',rotulo:'Vídeos novos para quem já nos conhece',
 nome:'Vídeo novo para quem já nos viu',tag:'',
 dor:'sempre o mesmo vídeo',
 dor2:'Quem já conhece a Cardápio Web volta a ver nossos vídeos como anúncio. Sem atualizar, via sempre os mesmos.',
 sol:'Atualização automática',
 sol2:'Toda segunda, os vídeos novos vão para quem já nos {conhece}.',
 passos:`Ler - os 15 vídeos curtos mais recentes
Filtrar - tira os que já estão no ar
Criar - até 5 anúncios por vez
Avisar - o resultado no Slack
Conferir - o gestor vê se o Google aprovou`,
 num:'',num2:'',
 fim:'Quem já nos viu sempre vê coisa nova.'},
// ── Site e criação ──────────────────────────────────────────────
{grupo:'Site e criação',rotulo:'Página nova no site sem depender de ninguém',
 nome:'Página nova sem depender de ninguém',tag:'',
 dor:'só uma pessoa sabia',
 dor2:'Só uma pessoa do time sabia colocar uma página nova no site. Quando ela não podia, tudo parava.',
 sol:'Página pelo Claude',
 sol2:'O desenho feito no Figma vira página no site com um {pedido}.',
 passos:`Desenho - o designer passa o desenho da página
Pedido - a pessoa pede a página ao Claude
Montagem - a página é criada e comparada com o desenho
Conferir - formulário, botões e versão de celular`,
 num:'',num2:'',
 fim:'Qualquer pessoa coloca uma página no ar.'},
{grupo:'Site e criação',rotulo:'Revisão semanal das páginas do site',
 nome:'Revisão semanal das páginas',tag:'',
 dor:'página piorando escondida',
 dor2:'A ferramenta que mostra como as pessoas usam o site só era aberta quando alguém lembrava. Página ruim passava semanas sem ninguém ver.',
 sol:'Leitura semanal',
 sol2:'Toda semana compara como as pessoas usam as cinco {páginas} principais.',
 passos:`Abrir - os números da semana que passou
Comparar - até onde as pessoas rolam e quanto tempo ficam
Ver - os mapas de clique das páginas que pioraram
Decidir - o que muda em cada página`,
 num:'5',num2:'melhorias sugeridas já na primeira semana',
 fim:'Página que piora aparece na semana seguinte.'},
{grupo:'Site e criação',rotulo:'Reunião de análise dos anúncios',
 nome:'Reunião de análise dos anúncios',tag:'',
 dor:'ideia solta',
 dor2:'Os resultados dos anúncios só eram vistos no geral. As ideias novas surgiam soltas, sem hora para discutir.',
 sol:'Reunião de anúncios',
 sol2:'Um encontro fixo para ver os {resultados} e juntar ideias.',
 passos:`Preparar - o gestor de anúncios junta os resultados
Trazer - cada pessoa chega com ideias
Discutir - o que funcionou e por quê
Registrar - as melhores ideias viram testes`,
 num:'',num2:'',
 fim:'Ideia boa vira teste, não conversa solta.'},
{grupo:'Site e criação',rotulo:'Análise dos anúncios dos concorrentes',
 nome:'De olho nos concorrentes',tag:'',
 dor:'achismo sobre concorrente',
 dor2:'O que se sabia dos concorrentes vinha só do site e do título dos anúncios. Quando abrimos as imagens, três conclusões mudaram.',
 sol:'Análise dos concorrentes',
 sol2:'A cada ciclo de trabalho, olhamos cada {anúncio} real dos concorrentes.',
 passos:`Contar - quantos anúncios cada um tem no ar
Ler - texto, imagem e para onde o anúncio leva
Guardar - salva cada anúncio como prova
Comparar - o que mudou desde a última vez
Entregar - um documento para o time`,
 num:'7',num2:'concorrentes acompanhados',
 fim:'Toda conclusão aponta para um anúncio de verdade.'},
// ── Jeito de trabalhar do time ──────────────────────────────────
{grupo:'Jeito de trabalhar do time',rotulo:'Alertas que o time realmente lê',
 nome:'Alertas que o time lê',tag:'',
 dor:'alerta que ninguém lê',
 dor2:'Os robôs que vigiam nossos sistemas mandavam alerta demais, muitos sem importância. Em poucos dias, ninguém lia mais.',
 sol:'Filtro de alertas',
 sol2:'Só chega no Slack o alerta que é {urgente}.',
 passos:`Receber - o robô manda o alerta
Filtrar - segura o que não é urgente
Avisar - o urgente vai para o canal do time
Ouvir - o time reage dizendo se ajudou
Revisar - a cada 15 dias, o robô barulhento é ajustado`,
 num:'',num2:'',
 fim:'Menos alerta, mais atenção.'},
{grupo:'Jeito de trabalhar do time',rotulo:'Como criar um teste de crescimento',
 nome:'Como criamos um teste',tag:'',
 dor:'teste sem controle',
 dor2:'Cada teste era acompanhado numa planilha, na mão. A ideia ia direto para a prática e a decisão saía com dado pela metade.',
 sol:'Máquina de Experimentos',
 sol2:'Toda ideia de teste é revisada antes e medida do mesmo {jeito}.',
 passos:`Escrever - o problema, a ideia e o número que vai medir
Aprovar - o coordenador valida a prioridade
Cadastrar - o teste entra na Máquina de Experimentos
Acompanhar - o número é registrado todo dia
Concluir - o resultado fica documentado`,
 num:'',num2:'',
 fim:'Teste organizado, decisão segura.'},
{grupo:'Jeito de trabalhar do time',rotulo:'Como nasce uma automação',
 nome:'Como nasce uma automação',tag:'',
 dor:'tarefa repetida',
 dor2:'Tinha gente repetindo a mesma tarefa na mão todo dia. Trabalho manual atrasa e às vezes é esquecido.',
 sol:'Pedido de automação',
 sol2:'O pedido vira um robô que faz a tarefa {sozinho}.',
 passos:`Pedir - o pedido entra no planejamento do time
Desenhar - entender o problema e esboçar a solução
Construir - montar a automação
Testar - a liderança revisa antes de ligar
Ligar - e acompanhar nos primeiros dias`,
 num:'',num2:'',
 fim:'O que se repete passa a acontecer sozinho.'},
{grupo:'Jeito de trabalhar do time',rotulo:'Ferramenta nova sempre documentada',
 nome:'Ferramenta nova, processo escrito',tag:'',
 dor:'mudança sem registro',
 dor2:'Quando surge uma ferramenta nova, o jeito de trabalhar muda, mas ninguém escreve isso. Quem chega depois não sabe como fazer.',
 sol:'Processo de criação',
 sol2:'Toda ferramenta nova só termina quando está em uso e {escrita}.',
 passos:`Pedir - a liderança coloca no planejamento
Construir - quem recebeu desenvolve
Validar - a liderança revisa
Avisar - o time fica sabendo na reunião diária
Documentar - quem criou escreve como funciona`,
 num:'',num2:'',
 fim:'Tudo novo, tudo registrado.'},
{grupo:'Jeito de trabalhar do time',rotulo:'Placar do dia no Slack',
 nome:'Placar do dia no Slack',tag:'',
 dor:'número anotado à mão',
 dor2:'Para saber quantos contatos bons chegaram no dia, alguém abria dois sistemas e anotava tudo na mão.',
 sol:'Placar automático',
 sol2:'Todo dia, antes da {meia-noite}, o placar do dia chega no Slack.',
 passos:`Disparar - às 23h50, todo dia
Buscar - os números nos dois sistemas
Calcular - o total de cada grupo de contato
Postar - o placar no canal do time
Anotar - o coordenador passa para a planilha`,
 num:'',num2:'',
 fim:'Ninguém mais abre dois sistemas para anotar um número.'},
];
