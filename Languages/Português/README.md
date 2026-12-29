> Os downloads, os relatos de problemas e as discussões foram transferidos para o [Effidots](https://github.com/hejibin20/Effidots). Este repositório continua fornecendo atualizações para versões anteriores.

<p align="center">
  <a href="../../">English</a> · <a href="../简体中文/">简体中文</a> · <a href="../繁體中文/">繁體中文</a> · <a href="../日本語/">日本語</a> · <a href="../한국어/">한국어</a> · <a href="../Español/">Español</a> · <a href="../Français/">Français</a> · <strong>Português (Brasil)</strong>
</p>

<h1 align="center">Effidots</h1>
<p align="center"><sub>antes Mirror</sub></p>
<p align="center">
  <strong>O Effidots registra seu tempo de tela e sua dedicação diária. Ajuda você a limitar o uso da internet, criar hábitos duradouros e manter o foco nos estudos, na preparação para provas e na pesquisa.</strong><br>
  A cor de cada quadrado indica a pontuação do dia. Clique com o botão direito para escrever no diário, incluir fotos ou planejar as tarefas de amanhã. Você pode agendar sessões de foco que contem apenas o tempo de trabalho nas janelas permitidas.
</p>

<p align="center">
  <a href="https://github.com/hejibin20/Effidots/releases/latest"><img src="../../images/GitHub.svg" alt="Baixar · GitHub" width="122"></a>&nbsp;&nbsp;<a href="https://gitee.com/hejibin20/look_at_me-releases/releases"><img src="../../images/Gitee.svg" alt="Baixar · Gitee" width="122"></a><br>
  <sub>Windows x64 · Ubuntu 22.04+ amd64 · <a href="https://hejibin20.github.io/Effidots/pt-BR/">Site oficial do Effidots</a> · <a href="https://github.com/hejibin20/Effidots/discussions">Comunidade</a><br>Sem cadastro · Dados no seu dispositivo · Três modos de registro</sub>
</p>

<p align="center">
  <a href="../../images/pt-BR/annual-report.png"><img src="../../images/pt-BR/annual-report.png" width="500" alt="Balanço de 2025 com 272 dias com pontos e uma sequência máxima de 62 dias"></a><br>
  <sub>Exemplo de relatório anual exportado do Effidots. Suas configurações de pontuação determinam como as horas de trabalho se convertem em pontos.</sub>
</p>

<p align="center">
  <a href="#calendário-de-trabalho">Calendário</a> &nbsp;·&nbsp; <a href="#lista-de-tarefas-e-anotações">Tarefas e notas</a> &nbsp;·&nbsp; <a href="#sessões-de-foco-agendadas">Foco agendado</a> &nbsp;·&nbsp; <a href="#painel-do-effidots-timeline-e-reprodução-de-vídeo">Painel e reprodução</a> &nbsp;·&nbsp; <a href="#instalação-e-privacidade">Instalação</a> &nbsp;·&nbsp; <a href="#por-que-criei-o-effidots">Origem do projeto</a> &nbsp;·&nbsp; <a href="#para-quem-é-o-effidots">Para quem é</a> &nbsp;·&nbsp; <a href="#contato-e-sugestões">Contato</a>
</p>

## Calendário de trabalho

O Effidots registra seu esforço diário com quadrados coloridos como os do gráfico de contribuições do GitHub. Conforme a pontuação aumenta, os quadrados passam do laranja e do amarelo ao verde e ao azul. Você pode dar uma nota ao dia conforme o que cumpriu do seu plano ou deixar o Effidots calcular o tempo de trabalho e a pontuação pelos títulos das janelas¹. Também pode combinar os dois métodos.

Na pontuação automática, atingir a meta diária de trabalho vale 1 ponto, com limite de 1,5 ponto por dia. Você pode reservar minutos de descanso por hora sem alterar o registro do tempo real de trabalho. Clique com o botão esquerdo em um quadrado para somar pontos. Você também pode acrescentar ou descontar pontos por hábitos que deseja criar ou abandonar. Os gráficos abaixo do calendário permitem comparar suas médias em diferentes períodos.

<sub>¹ Em alguns aplicativos, como o ChatGPT, o Effidots pode usar os recursos de acessibilidade do sistema para ler nomes de projetos, títulos de conversas e títulos de páginas do navegador integrado. A leitura depende da interface e das permissões do sistema. Confira os títulos na linha do tempo do Effidots Timeline.</sub>

<p align="center">
  <a href="../../images/pt-BR/home.webp"><img src="../../images/pt-BR/home.webp" width="1080" alt="Tela inicial"></a><br>
  <sub>Os dados se baseiam nos registros reais do desenvolvedor, com alguns ajustes.</sub>
</p>

## Lista de tarefas e anotações

Tarefas avulsas e recorrentes aparecem à direita da tela inicial. Para contar repetições, coloque `#` antes do número, como em “Beber #8 copos de água”. Clique com o botão direito em um quadrado para abrir as notas do dia, escrever no diário, inserir imagens, marcar uma folga ou ajustar a pontuação.

<p align="center">
  <a href="../../images/pt-BR/notes.webp"><img src="../../images/pt-BR/notes.webp" width="300" alt="Exemplo · Notas e tarefas do dia"></a><br>
  <sub>Exemplo · Notas e tarefas do dia</sub>
</p>

**Diário** · Clique no ícone de livro <img src="../../images/pt-BR/journal-icon.svg" width="18" height="18" alt="Diário"> ao lado do seletor de ano para ver os textos e as imagens por data. Se não houver uma entrada no dia escolhido, o Effidots abrirá a mais próxima.

<p align="center">
  <a href="../../images/pt-BR/journal.webp"><img src="../../images/pt-BR/journal.webp" width="300" alt="Exemplo · Diário por data"></a><br>
  <sub>Exemplo · Diário por data</sub>
</p>

## Sessões de foco agendadas

Como no Cold Turkey, você decide com calma quais aplicativos e páginas poderá usar mais tarde. **Configure primeiro suas regras de foco.** Adicione à lista de permissões palavras dos títulos das janelas de que precisa. Use palavras-chave de exclusão para bloquear páginas específicas dessa seleção. Incluir o nome de um aplicativo pode liberá-lo por inteiro. “Compromisso de dormir cedo” é a regra integrada mais restritiva.

**Teste a regra antes de agendar uma sessão.** O Effidots pode minimizar janelas sem permissão. Você pode parar o teste a qualquer momento sem gastar escudos. O Effidots continua acessível.

Agende sessões avulsas ou recorrentes. **Tempo de trabalho** conta a atividade em janelas permitidas. **Tempo de tela ligada** conta enquanto a tela estiver ligada e desbloqueada. Em **Tempo decorrido**, a sessão termina no horário previsto, mesmo que você desligue o computador.

**Ao agendar, escolha se poderá usar escudos para cancelar ou sair da sessão. Essa escolha não pode ser alterada depois de salvar.** Se permitir, cancelar antes do início custa 1 escudo e encerrar mais cedo custa 2. A saída de emergência custa 1 escudo e permite pausar por até 1 hora, uma vez a cada 24 horas. Se houver um período de espera, as restrições continuam até o fim desse prazo nos três casos.

Não é preciso comprar escudos. Você recebe 3 por mês, válidos até o fim do mês. Também pode trocar 4 medalhas por 1 escudo que passa de um mês para o outro.

<p align="center">
  <a href="../../images/pt-BR/rules.webp"><img src="../../images/pt-BR/rules.webp" width="380" alt="Exemplo · Palavras permitidas"></a>
  <a href="../../images/pt-BR/focus.webp"><img src="../../images/pt-BR/focus.webp" width="380" alt="Exemplo · Sessão agendada"></a><br>
  <sub>Exemplo · Palavras permitidas / Sessão agendada</sub>
</p>

Fechar a janela ou reiniciar o computador não cancela a sessão. Até o fim da sessão, não é possível mudar o modo de registro, desinstalar o Effidots nem apagar os dados do aplicativo.

## Painel do Effidots Timeline e reprodução de vídeo

Nos modos **Somente títulos** ou **Capturas de tela**, clique no indicador de registro da tela inicial para abrir o **Effidots Timeline**. O painel fica indisponível no modo **Pontuação manual** e durante as sessões de foco.

<p align="center">
  <a href="../../images/pt-BR/overview.webp"><img src="../../images/pt-BR/overview.webp" width="1080" alt="Visão geral"></a><br>
  <sub>O aproveitamento mostra a porcentagem do tempo dedicada ao trabalho. O calendário calcula a pontuação com base na sua meta diária de horas de trabalho.</sub>
</p>

Na **linha do tempo**, pesquise pelo nome do aplicativo ou pelo título da janela e corrija a classificação de uma atividade como trabalho ou lazer. O classificador pode aprender com as correções que atendem aos critérios. Exceções e registros sem atividade do teclado ou do mouse ficam de fora. As palavras-chave de trabalho e lazer só se aplicam ao título exibido. Não é preciso criar uma regra por registro.

<p align="center">
  <a href="../../images/pt-BR/timeline.webp"><img src="../../images/pt-BR/timeline.webp" width="1080" alt="Exemplo · Trecho da linha do tempo"></a><br>
  <sub>Exemplo · Trecho da linha do tempo</sub>
</p>

**Reprodução** · Clique na data ao lado do ícone de reprodução e escolha um dia com capturas salvas para ver a sequência de imagens. Defina por quantos dias guardar as capturas ou compacte capturas consecutivas em um vídeo para economizar espaço. O arquivamento em vídeo vem desativado na primeira instalação. Você pode ativá-lo separadamente em “Ajustes → Retenção e arquivamento” no Effidots Timeline.

<p align="center">
  <a href="../../images/pt-BR/replay.webp"><img src="../../images/pt-BR/replay.webp" width="690" alt="Exemplo · Reprodução do dia"></a><br>
  <sub>Exemplo · Reprodução do dia</sub>
</p>

## Instalação e privacidade

Abra a seção **Assets** no [GitHub](https://github.com/hejibin20/Effidots/releases/latest) ou a versão estável mais recente no [Gitee](https://gitee.com/hejibin20/look_at_me-releases/releases). Escolha o instalador pelo final do nome do arquivo indicado abaixo. Ao abrir o Effidots pela primeira vez, selecione o modo de registro.

- **Windows x64** · `x64-setup.exe`
- **Ubuntu 22.04+ amd64** · `linux-amd64.deb` · glibc ≥ 2.35

* **Capturas de tela** · Registra o tempo de trabalho e os títulos das janelas e salva capturas para reprodução. Mensagens e notificações podem aparecer nas imagens.
* **Somente títulos** · Registra os nomes dos aplicativos e os títulos das janelas e calcula o tempo de trabalho sem capturar a tela.
* **Pontuação manual** · Você insere as notas. O Effidots não registra tempo de trabalho, títulos de janelas nem capturas de tela.

Por padrão, o registro é contínuo. Você pode escolher as datas em **Ajustes → Pontuação → Período de registro**. O registro para ao fim do último dia e o histórico é mantido. As sessões de foco manuais, agendadas e diárias devem ocorrer dentro desse período. O compromisso de dormir cedo e o bloqueio ativo continuam independentes.

Para parar o registro automático, clique na engrenagem ao lado do indicador de registro e selecione **Pontuação manual**. No Ubuntu com Wayland, é preciso autorizar o compartilhamento da tela. Se o pedido se repetir, tente **Somente títulos**.

### Privacidade e execução em segundo plano

- **Ícone da bandeja** · Fechar a janela principal não interrompe o registro automático. Se o ícone da bandeja não puder ser exibido, o Effidots pausa o registro de títulos e as capturas de tela.
- **Armazenamento local** · Calendário, diário, títulos, capturas e vídeos ficam no seu dispositivo. Para trocar de computador, exporte o backup e importe-o no novo computador. Salve o histórico de atividades e a mídia em um ZIP separado.
- **Privacidade e rede** · As verificações de horário e atualizações não enviam registros de trabalho. Você pode desativar as atualizações automáticas em **Ajustes → Atualizações**. Em **Privacidade e rede**, consulte as conexões recentes ou ative o modo offline. Alguns cálculos de pontuação e novas sessões podem precisar aguardar a verificação do horário.
- **Feedback** · Só ao clicar em **Enviar** o texto é encaminhado pelo FormSubmit. O serviço vê seu endereço IP e mantém os envios por 30 dias.

## Por que criei o Effidots

A ideia inicial veio do gráfico de contribuições do GitHub. O calendário foi o primeiro recurso do Effidots. Também me inspirei em *Atomic Habits*, *Hooked*, *The Power of Habit*, nas sequências de estudo do Duolingo, no Cold Turkey e em um cadeado com temporizador que comprei.

É fácil se distrair na internet, mesmo quando as redes sociais e os aplicativos não são feitos para causar dependência. Gostaria de passar mais tempo longe da internet, mas tenho dificuldade de fazer isso. Espero que o Effidots nos ajude a fazer o que queremos e a cumprir nossos planos.

## Para quem é o Effidots

1. Quem está se preparando para concursos públicos ou provas de ingresso no ensino médio, na universidade ou na pós-graduação.
2. Quem gosta de fazer planos.
3. Quem precisa se afastar da internet ou dos jogos.
4. Quem busca uma nova maneira de viver.

## Contato e sugestões

[hejibin20@mails.ucas.ac.cn](mailto:hejibin20@mails.ucas.ac.cn) · [Relatar um problema](https://github.com/hejibin20/Effidots/issues/new) · [Comunidade](https://github.com/hejibin20/Effidots/discussions)

Envie sua opinião em **Ajustes → Enviar feedback**. Ao relatar um problema, se possível informe a versão do Effidots, o sistema operacional e os passos para reproduzi-lo. Oculte os dados pessoais antes de compartilhar capturas ou registros.

[Direitos autorais e condições de uso](../../README.md#版权与使用许可--copyright-and-use)
