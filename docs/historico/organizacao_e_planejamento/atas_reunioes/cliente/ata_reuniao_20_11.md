# Ata de Reunião: Validação do MVP Completo e Capacitação da Coordenação

## 1. Identificação da reunião

**Projeto:** Sistema de Gestão do Centro Esportivo Cultural de Planaltina (SigCECP)  
**Data:** 20/11/2026 (a data também é citada na reunião)  
**Modalidade:** presencial, na sede do CECP  
**Participantes pela equipe do projeto:** Marcos Vinicius Monteiro  
**Participantes representando o CECP:** Pedro Augusto Cajado Coutinho e Sandra (coordenação)  
**Responsável pelo registro:** Marcos Vinicius Monteiro  
**Iteração do cronograma:** 9  
**Pauta:** (1) levantar como o site atual do CECP está configurado, para usar o mesmo domínio; (2) demonstrar e validar com a coordenação o MVP completo; (3) recolher o retorno da coordenação; (4) capacitar a coordenação, que passa a usar o sistema sozinha.

## 2. Contexto

A Iteração 9 estava prevista sem requisitos novos do MVP. A equipe adiantou a construção do que faltava: a conclusão do [RF06](../../../../visao/escopo/requisitos/RF06.md) e o cadastro de alunos ([RF21](../../../../visao/escopo/requisitos/RF21.md) a [RF24](../../../../visao/escopo/requisitos/RF24.md)), previstos para a Iteração 10. Com isso, a validação do MVP completo, prevista para 26/11 ou 27/11, foi feita em 20/11.

O sistema ainda não estava publicado: rodava no computador de Marcos, acessado por um túnel. A publicação foi feita depois, em 25/11 ([implantação](../../../../visao/contexto/12_implantacao.md)).

## 3. Site atual e domínio

A ideia da equipe é publicar o sistema no mesmo domínio do site atual do CECP. Para isso, é preciso saber onde o site está hospedado e ter o acesso a ele. O site atual é pago, e a coordenação anotou a senha num caderno, mas não lembrava dela na hora. Se o acesso for perdido, será preciso recuperá-lo ou comprar um domínio novo.

## 4. Demonstração

**Eventos ([RF17](../../../../visao/escopo/requisitos/RF17.md) e [RF20](../../../../visao/escopo/requisitos/RF20.md)):**

- O horário de término não pode ser mais cedo que o de início.
- Um evento com a data de hoje aparece como "em andamento"; um evento futuro, como "em breve"; e um evento passado, como "encerrado". A lista pública separa os próximos eventos.
- Foi publicado um evento de competição cobrado. Ao marcar "cobrado", é preciso informar o valor, a data limite e o meio de pagamento (dinheiro, PIX). Também dá para incluir imagem e vídeo, e a imagem amplia ao clicar.

**Cadastro de aluno ([RF21](../../../../visao/escopo/requisitos/RF21.md)):** foi usada a ficha de papel que a Sandra entregou à equipe.

- **Campos obrigatórios:** o nome completo, com sobrenome; o documento de identificação, que é o CPF com os 11 dígitos; o nome e o telefone da mãe; o responsável legal; a graduação; e a turma. A turma precisa estar cadastrada antes do aluno.
- **Saída e escola:** a ficha registra se o aluno sai sozinho ou acompanhado; se sai acompanhado, é preciso o nome do acompanhante. O tipo de escola (pública ou particular) é opcional.
- **Saúde:** se houver problema de saúde ou necessidade especial, é preciso descrevê-lo; o laudo é opcional no cadastro. O questionário de prontidão pede detalhes quando a resposta é "sim" (por exemplo, qual medicação).
- **Termo:** o termo de responsabilidade foi lido por inteiro. Ele cobre a responsabilidade, o tratamento dos dados pessoais e de saúde (LGPD), o compartilhamento, o prazo de guarda, os direitos do responsável e o uso de imagem. O responsável legal é quem aceita o termo. A coordenação pode ler o termo para o responsável ou imprimi-lo.
- **Termo único:** no início do projeto, o termo de uso e o de imagem eram separados. Conversando com Pedro, ficou decidido que são um termo só, e que sem o aceite o aluno não é cadastrado. **Avaliação do cliente sobre o termo:** "está perfeito, é dessa forma mesmo".
- **Documentos:** a ficha assinada, o atestado para a prática de esporte, o comprovante de residência e o certificado de graduação podem ser anexados depois. Por exemplo, quem diz ser faixa marrom precisa comprovar a graduação.

**Ficha do aluno ([RF22](../../../../visao/escopo/requisitos/RF22.md) e [RF23](../../../../visao/escopo/requisitos/RF23.md)):**

- **Impressão:** a ficha sai formatada para impressão, e foi impressa na impressora do CECP (dá para imprimir frente e verso). Ela traz os dados, a turma, a saúde, os documentos anexados, as respostas do questionário, o termo com a data e quem o aceitou, o histórico de turmas, as pendências e os campos de assinatura do responsável e da coordenação.
- **Processo combinado:** imprimir a ficha, colher as assinaturas, digitalizá-la e anexá-la pela edição do aluno. Assim, se um responsável disser que não assinou, a coordenação baixa a ficha assinada e mostra.
- **Trocar ou retirar da turma:** a troca de turma é feita pela edição da ficha do aluno, e o histórico guarda a turma anterior ([DEC35](../../../../painel.md#DEC35)). A coordenação confirmou que é assim que deve funcionar.
- **Edição e anexos:** pela edição foi informado um problema de saúde e anexado o laudo, que pode ser foto ou PDF. Os anexos podem ser baixados.
- **Foto:** quando o aluno tem foto cadastrada, ela sai na ficha impressa.
- **Dados de saúde cifrados:** foi mostrado o banco de dados. Os dados de saúde, como o questionário, ficam gravados cifrados, e só a chave do sistema permite lê-los ([RNF12](../../../../visao/escopo/rnf/RNF12.md)).

**Turmas ([RF03](../../../../visao/escopo/requisitos/RF03.md), [RF06](../../../../visao/escopo/requisitos/RF06.md) e [RF07](../../../../visao/escopo/requisitos/RF07.md)):**

- Foi cadastrada uma turma de judô às segundas, quartas e sextas, das 16h30 às 18h.
- Dentro da turma aparecem os alunos que fazem parte dela; no começo, nenhum. Pela opção de associar, um aluno foi selecionado e associado à turma. Na lista de alunos, quem não está associado aparece sem turma.
- A remoção de turma, que não faz parte do escopo desta entrega, também foi mostrada. Antes ela dava erro quando a turma tinha alunos; isso foi corrigido.

**Inativar aluno ([RF24](../../../../visao/escopo/requisitos/RF24.md)):**

- A inativação pede confirmação. Inativar não é remover: o aluno continua com a ficha e os dados acessíveis, marcado como inativo.
- A lista mostra o total de alunos, os ativos e os inativos.

**Acesso e coordenadores ([RF01](../../../../visao/escopo/requisitos/RF01.md) e [RF02](../../../../visao/escopo/requisitos/RF02.md)):**

- O site não tem nenhum link de cadastro. Só a conta principal da coordenação cria contas de coordenador, e um coordenador criado não acessa essa área.
- Foi criada uma conta para a Sandra, que entrou com ela.
- O nome de usuário pode ser qualquer um; a equipe usou o padrão do CECP (CECP0001, CECP0002...).
- A senha fica gravada como hash, e isso foi mostrado no banco.
- **Pergunta do cliente:** "e se o cara morrer?". A resposta foi que a senha da conta principal deve ficar guardada num lugar seguro.
- **Bloqueio:** depois de cinco tentativas de senha erradas, a conta fica bloqueada por 15 minutos, mesmo que depois a senha certa seja digitada.

**Conteúdo institucional ([RF13](../../../../visao/escopo/requisitos/RF13.md), [RF15](../../../../visao/escopo/requisitos/RF15.md) e [RF16](../../../../visao/escopo/requisitos/RF16.md)):**

- Só o título é obrigatório; o texto é opcional, e dá para publicar só com imagem. Isso atende ao pedido de publicar as fotos de um evento.
- A remoção mostra o aviso de que a publicação e os anexos serão excluídos e que a ação não pode ser desfeita.

**Navegação, celular e acessibilidade:**

- **Navegação:** depois do login abre o menu da coordenação. O menu do topo, presente em todas as telas, leva a todas as áreas, e o nome do sistema volta ao início.
- **Funções sem botão:** algumas funções feitas mas fora desta entrega, como editar turma, não têm botão porque ainda não têm testes.
- **Celular:** as páginas públicas se adaptam ao celular, e a imagem pode ser ampliada. A área da coordenação abre no celular, mas fica quebrada, porque foi feita para o computador ([DEC13](../../../../painel.md#DEC13)).
- **Teclado:** o site pode ser usado só pelo teclado, com a tecla Tab. O elemento selecionado fica destacado com um contorno amarelo.

## 5. Retorno da coordenação

- A coordenação disse não ter dúvidas.
- O foco do CECP é a divulgação dos eventos e campeonatos e as fichas das turmas. A facilidade de acesso às fichas foi considerada fundamental.
- **Sandra:** "pra mim tá bom demais", "tá aprovadíssimo, vai facilitar muito pra gente". Hoje o controle das turmas é feito em papel.
- **Uso previsto:**
  - um computador no térreo para cadastrar os alunos;
  - quando o aluno vier para a aula experimental, já traz a documentação, e a coordenação faz o cadastro durante a aula;
  - depois, o responsável só assina.

## 6. Capacitação

Na segunda parte da reunião, Marcos deixou a coordenação usar o sistema sozinha, só orientando.

- **Tarefa:** a coordenação entrou com a conta principal, criou uma turma de jiu-jitsu e cadastrou uma aluna nela.
- **Mensagens de validação:** apareceram durante o cadastro, como nome incompleto e CPF sem os 11 dígitos. A coordenação corrigiu os campos e concluiu o cadastro.
- **Campos explicados:** os obrigatórios e os opcionais foram definidos com Pedro, e os documentos que faltam podem ser completados depois, pela edição. Também foi explicado o campo de responsável legal: é quem aceita o termo, por exemplo a avó, quando é ela quem faz o cadastro.
- **Ficha:** a ficha da aluna cadastrada foi impressa.

## 7. Ideias para o futuro (fora do MVP)

Para a chamada dos alunos, foram citadas formas de registrar a presença: uma catraca com carteirinha, uma câmera com reconhecimento pela foto do aluno, ou a chamada manual no sistema. Ficam para depois do MVP, junto com a frequência.

## 8. Resultado por requisito

| Requisito | Situação antes da reunião | Resultado em 20/11 |
| :--- | :--- | :--- |
| [RF01](../../../../visao/escopo/requisitos/RF01.md) e [RF02](../../../../visao/escopo/requisitos/RF02.md) Acesso | Aceitos em 10/11 | Demonstrados de novo, com a criação de coordenador e o bloqueio por tentativas |
| [RF00](../../../../visao/escopo/requisitos/RF00.md), [RF14](../../../../visao/escopo/requisitos/RF14.md), [RF18](../../../../visao/escopo/requisitos/RF18.md) e [RF19](../../../../visao/escopo/requisitos/RF19.md) | Aceitos em 10/11 | Não aparecem na transcrição |
| [RF03](../../../../visao/escopo/requisitos/RF03.md) Cadastrar turma | Construído na Iteração 8, sem teste de aceite | Demonstrado e feito pela coordenação; aprovado |
| [RF06](../../../../visao/escopo/requisitos/RF06.md) Associar aluno à turma | Construído em parte na Iteração 8 ([DEC33](../../../../painel.md#DEC33)) | Concluído com o cadastro de alunos; demonstrado e aprovado |
| [RF07](../../../../visao/escopo/requisitos/RF07.md) Consultar alunos de uma turma | Construído na Iteração 8, sem teste de aceite | Demonstrado e aprovado |
| [RF13](../../../../visao/escopo/requisitos/RF13.md), [RF15](../../../../visao/escopo/requisitos/RF15.md) e [RF16](../../../../visao/escopo/requisitos/RF16.md) Conteúdo | Aceitos em 10/11; imagem ampliada (RF15) aguardando reaprovação | Demonstrados; publicação só com imagem mostrada; imagem ampliada mostrada |
| [RF17](../../../../visao/escopo/requisitos/RF17.md) e [RF20](../../../../visao/escopo/requisitos/RF20.md) Eventos | Aceitos em 10/11; imagem ampliada (RF20) aguardando reaprovação | Demonstrados, com os estados e o evento cobrado; imagem ampliada mostrada |
| [RF21](../../../../visao/escopo/requisitos/RF21.md) Cadastrar aluno | Protótipo aprovado em 10/11 | Demonstrado e feito pela coordenação; termo aprovado; aprovado |
| [RF22](../../../../visao/escopo/requisitos/RF22.md) Editar aluno | Protótipo aprovado em 10/11 | Demonstrado (saúde e anexos); aprovado |
| [RF23](../../../../visao/escopo/requisitos/RF23.md) Consultar ficha do aluno | Protótipo aprovado em 10/11 | Demonstrado e impresso; aprovado |
| [RF24](../../../../visao/escopo/requisitos/RF24.md) Inativar aluno | Protótipo aprovado em 10/11 | Demonstrado; aprovado |

O fluxo integrado (cadastro da turma, cadastro do aluno, associação e consulta pela turma e pela ficha) foi validado junto, inclusive pela própria coordenação na capacitação.

## 9. Decisões

- A coordenação aprovou o MVP completo, sem pedidos de ajuste.
- A troca e a retirada de turma pela edição da ficha foram confirmadas ([DEC35](../../../../painel.md#DEC35)).
- A gestão de coordenadores pela conta Root entra no sistema ([DEC37](../../../../painel.md#DEC37)).
- O termo é único (responsabilidade, LGPD e uso de imagem), e sem o aceite não há cadastro. O conteúdo do termo foi aprovado.
- O sistema será publicado no domínio do CECP, o que depende do acesso ao site atual.
- **Reativar aluno ([PEN23](../../../../painel.md#PEN23)):** a coordenação não tem interesse em reativar alunos inativos. Não haverá RF de reativação.
- **Acompanhamento escolar ([DEC15](../../../../painel.md#DEC15), [PEN10](../../../../painel.md#PEN10)):** a coordenação confirmou que o acompanhamento fica na frequência e nas medidas disciplinares. O desempenho na escola de origem fica fora do sistema, porque o CECP não faz esse acompanhamento.

## 10. Encaminhamentos

| Ação | Responsável | Prazo |
| :--- | :--- | :--- |
| Recuperar o acesso ao site e ao domínio atuais | Coordenação | Antes da publicação |
| Publicar o sistema e instalar o servidor na sede da ONG ([implantação](../../../../visao/contexto/12_implantacao.md)) | Equipe | Concluído em 25/11 e 26/11/2026 ([ata de 26/11](ata_reuniao_26_11.md)) |
| Cadastrar os alunos ativos pelo sistema ([DEC32](../../../../painel.md#DEC32)) | Coordenação | Depois da publicação |

## 11. Ocorrências e pendências

- **Sem resultado por critério:** a reunião não registrou o resultado de cada critério de aceitação. A evidência interna são os testes automatizados que cobrem os critérios de cada ficha.
- **Respostas fora da transcrição:** as respostas sobre a PEN23 e a DEC15 e a demonstração da troca de turma (DEC35) não aparecem na transcrição. Foram registradas a partir do relato de Marcos à equipe, em 28/11/2026.
- **Foto do aluno:** na reunião a ficha pedia a foto duas vezes, como foto do aluno e como foto 3x4. Depois, na Iteração 10, ficou só a foto do aluno ([DEC36](../../../../painel.md#DEC36)).
- **Trechos não registrados:**
  - a conversa sobre fotos antigas de alunos;
  - as senhas ditas na demonstração;
  - os trechos da gravação em que a transcrição só repete frases sem sentido.

*Ata elaborada a partir da transcrição da gravação da reunião, para conhecimento e alinhamento da equipe do projeto.*

## Versionamento

| Versão | Data | Descrição | Autor(es/as) | Revisor(es/as) |
| :--- | :--- | :--- | :--- | :--- |
| 1.0 | 29/11/2026 | Ata criada a partir do relato da equipe sobre a reunião de 20/11/2026 | [Marcos Monteiro](https://github.com/montmarcos) |  |
| 1.1 | 29/11/2026 | Ata refeita a partir da transcrição da gravação de 20/11/2026 | [Marcos Monteiro](https://github.com/montmarcos) |  |
| 1.2 | 29/11/2026 | Respostas sobre reativar aluno (PEN23) e acompanhamento escolar (DEC15, PEN10) | [Marcos Monteiro](https://github.com/montmarcos) |  |
| 1.3 | 29/11/2026 | Troca de turma pela ficha confirmada (DEC35); foto pedida duas vezes (DEC36); gestão de coordenadores (DEC37) | [Marcos Monteiro](https://github.com/montmarcos) |  |
