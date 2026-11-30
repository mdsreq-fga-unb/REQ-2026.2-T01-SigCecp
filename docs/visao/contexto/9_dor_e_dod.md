# 9 DoR e DoD

Esta seção é a **fonte única** dos dois acordos. A [seção 7.3](7_interacao_equipe_e_cliente.md#73-processo-de-validacao) explica em que momento do fluxo cada um é aplicado, sem repetir os critérios.

## 9.1 Definition of Ready (DoR)

O **Definition of Ready (DoR)** é o conjunto de critérios que um requisito deve atender para entrar em construção. Ele é verificado na reunião de planejamento da iteração, **depois** da avaliação do protótipo com o cliente, e o resultado é registrado na seção 9.3.

| # | Critério | Como verificar |
|---|---|---|
| 1 | O requisito está claro e detalhado o suficiente para ser construído | A ficha está em estado *Detalhado* ou *Validado*, sem campos "(a detalhar)" nem marcas [PENDENTE], com entradas, regras de negócio e critérios de aceitação em Dado/Quando/Então, e sem pendência aberta no painel. Ser um requisito de produto não basta: ele também precisa ser inequívoco, completo, viável e verificável (ISO/IEC/IEEE 29148). |
| 2 | O protótipo foi aprovado pelo cliente | Ata ou gravação da avaliação com a aprovação do cliente, citada na linha *Design do usuário* do *Andamento* da ficha. |
| 3 | O requisito cabe na capacidade efetiva da iteração | Na reunião de planejamento, cada membro informa as horas que tem disponíveis na iteração. A soma das estimativas dos itens selecionados, incluindo este, não ultrapassa essa capacidade, já descontadas as demais atividades da disciplina. |
| 4 | Nenhuma dependência bloqueia o requisito | Os requisitos de que ele depende (ver *Dependências* no [backlog](../../historico/10_backlog_produto.md)) estão concluídos ou entram antes na mesma iteração. Quando requisitos dependentes forem construídos na mesma iteração, a equipe registra a ordem de implementação e os resultados mínimos que precisam estar disponíveis antes do início de cada etapa. |

A aplicação do DoR deve ocorrer durante o planejamento, antes do início da construção. Para cada iteração, a equipe deve registrar as horas disponíveis informadas individualmente pelos integrantes e comparar a capacidade resultante com as estimativas dos requisitos selecionados. Quando requisitos dependentes forem construídos juntos, devem ser definidos e registrados a ordem de implementação e os resultados necessários para que um requisito não comece sem as condições fornecidas pelo anterior.

## 9.2 Definition of Done (DoD)

O **Definition of Done (DoD)** é o conjunto de critérios para que um requisito construído seja considerado pronto tecnicamente. Ele é conferido pelo autor e por ao menos um revisor. Um requisito que não cumpra todos os critérios não é levado à validação com o cliente. A validação com o cliente é a etapa seguinte do fluxo (7.3), e não um critério do DoD.

| # | Critério | Como verificar |
|---|---|---|
| 1 | Testes automatizados cobrem o backend | O relatório de cobertura gerado no CI (por exemplo, pytest-cov) mostra cobertura de linhas ≥ 80% no código do backend. A aprovação da suíte de testes é verificada separadamente. |
| 2 | Testes e verificação de estilo rodam no CI | O GitHub Actions executa testes e linters em cada PR, e o PR só é integrado com a execução aprovada. |
| 3 | Os critérios de aceitação da ficha foram executados e aprovados | Cada critério é executado no ambiente de homologação. O resultado (aprovado ou reprovado, data e responsável) é registrado na linha *Teste de aceite* do *Andamento* da ficha, com link para a evidência. |
| 4 | O código foi revisado | O PR foi aprovado por ao menos um membro além do autor. |
| 5 | O código segue os padrões da equipe | Python: ruff check sem erros (regras padrão do Ruff: subconjunto do pycodestyle E4, E7, E9 e Pyflakes F, que detectam erros de sintaxe, imports não usados ou inválidos, variáveis indefinidas ou não usadas e comparações incorretas). HTML, CSS e JavaScript: linter e formatador definidos pela equipe (por exemplo, ESLint e Prettier). |
| 6 | A funcionalidade está documentada | A documentação deve contemplar tanto os aspectos técnicos necessários à manutenção quanto as orientações de uso da funcionalidade destinadas aos usuários, incluindo a coordenação do CECP. |

## 9.3 Aplicação registrada

Cada verificação do DoR e do DoD é registrada aqui, por incremento, com evidência. Um critério sem evidência é marcado como tal, e não como cumprido. Só se indica cumprimento integral do DoD quando todos os critérios e suas evidências estão disponíveis. Quando houver exceção, ela deve ser registrada e seu tratamento justificado.

### DoR: conteúdo institucional e eventos (RF13 a RF20)

Verificação feita a partir das evidências publicadas até 14/11/2026. A construção de CP3 começou em 02/11/2026, antes desta verificação; por isso a tabela mostra a situação atual e, quando ela mudou, o que valia na entrada.

| # | Critério | Situação | Evidência |
|---|---|---|---|
| 1 | Claro e detalhado | Em parte: cumprido para RF13 a RF16, RF19 e RF20. Para RF17 e RF18, o detalhamento foi concluído depois do encerramento da [PEN01](../../painel.md#PEN01). | Fichas em estado *Validado*; [detalhamento de 21/10](../../historico/detalhamento_iteracao5.md); [DEC27](../../painel.md#DEC27). |
| 2 | Protótipo aprovado | Cumprido | [Ata 30/10](../../historico/organizacao_e_planejamento/atas_reunioes/cliente/ata_reuniao_30_10.md), [design do usuário](../../historico/designUser_iteracao5.md). |
| 3 | Cabe na capacidade | Em parte: a estimativa total foi de até 22 horas, considerando RF13 a RF20 e a autenticação construída junto (RF00 a RF02). A capacidade foi estimada em cerca de 28 horas por semana (sete membros, cerca de 4 horas cada). A verificação foi retrospectiva, baseada na capacidade média da equipe, e não em horas individuais registradas no planejamento. | [Backlog, seção 10.2.3](../../historico/10_backlog_produto.md#1023-justificativa-da-matriz-e-viabilidade-do-mvp). |
| 4 | Sem dependência bloqueante | Em parte: RF13, RF14 e RF16 a RF19 exigem coordenador autenticado, mas RF01 e RF02 estavam previstos somente para a Iteração 7. RF15 e RF20 (consulta pública) não tinham esse bloqueio. | Pré-condições das fichas; [cronograma](../../cronograma/6_cronograma.md). |

A dependência do critério 4 foi tratada construindo a autenticação (RF00 a RF02) junto com CP3.

### DoD: acesso, conteúdo institucional e eventos (RF00 a RF02, RF13 a RF20)

Verificação feita a partir das evidências publicadas até 14/11/2026. Nesta iteração, a validação com o cliente ocorreu em 10/11 ([ata](../../historico/organizacao_e_planejamento/atas_reunioes/cliente/ata_reuniao_10_11.md)), antes da verificação formal do DoD. A partir da próxima iteração, o DoD é verificado e registrado antes da validação com o cliente.

| # | Critério | Situação | Evidência |
|---|---|---|---|
| 1 | Testes automatizados cobrem o backend | Não cumprido na versão inicial: a medição da cobertura do backend na versão do PR #63 (commit `fce8ec2`) foi de 74%, abaixo do mínimo de 80%. Posteriormente, na versão identificada pelo commit `f212829`, a cobertura atingiu 95%, superando o mínimo exigido. | [PR #63 — verificações](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SigCecp/pull/63/checks). |
| 2 | Testes e linters rodam no CI | Cumprido: suíte de testes e verificação PEP 8 executadas e aprovadas no GitHub Actions. | [PR #63 — verificações](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SigCecp/pull/63/checks) / [Execução CI](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SigCecp/actions/runs/43797081941). |
| 3 | Critérios de aceitação executados e aprovados | Cumprido (atualizado em 30/11/2026). Executados com o cliente em 10/11; o resultado de cada critério está registrado nas fichas. **Alcance do aceite de 10/11:** os comportamentos da seção 4 da ata, na versão daquele dia (RF00 a RF02 e RF13 a RF20). A expansão da imagem ao clicar (RF15 e RF20), pedida em 10/11 e construída em 15/11, ficou fora desse aceite e foi aprovada em 20/11. Critérios não mostrados ao cliente aparecem nas fichas como verificados só pelos testes. Testes da versão entregue (commit `f212829`) reexecutados em 30/11/2026: 523 passaram e 4 são falhas esperadas. | [Ata 10/11](../../historico/organizacao_e_planejamento/atas_reunioes/cliente/ata_reuniao_10_11.md), seção 4; [ata 20/11](../../historico/organizacao_e_planejamento/atas_reunioes/cliente/ata_reuniao_20_11.md); seção *Resultado por critério* das fichas, por exemplo [RF13](../escopo/requisitos/RF13.md#resultado-por-criterio). |
| 4 | Código revisado | Cumprido: PR revisado e aprovado por [Alexandre](https://github.com/El-flipante), [Enzo](https://github.com/enzocostaj) e [Marcos](https://github.com/MontMarcos). Também foi produzido em pair programming com [Ana Paula](https://github.com/beibeharry). | [PR #63](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SigCecp/pull/63). |
| 5 | Padrões de código | Cumprido: linter PEP 8 (Ruff) aprovado sem erros na pipeline do PR. | [Execução CI](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SigCecp/actions/runs/43797081941). |
| 6 | Funcionalidade documentada | Em parte: configuração, rotas e regras de autenticação (seção 13), eventos (seções 6 a 8) e conteúdo institucional (seção 14) estão descritos tecnicamente, mas não há evidência suficiente de documentação de uso destinada à coordenação. | Seções 6–8, 13 e 14 do `read.me` na branch `iteração_oito`. |

**Pendência de documentação:** complementar a documentação com orientações práticas de uso destinadas à coordenação do CECP.

### DoR: turmas (RF03, RF06 e RF07)

Verificação feita em 14/11/2026, depois da construção da Iteração 8. Como no registro de CP3, a tabela mostra a situação na entrada da construção.

| # | Critério | Situação | Evidência |
|---|---|---|---|
| 1 | Claro e detalhado | Cumprido. As pendências desses RFs foram encerradas pela [DEC23](../../painel.md#DEC23), pela [DEC24](../../painel.md#DEC24) e pela [DEC33](../../painel.md#DEC33). | Fichas em estado *Validado*. |
| 2 | Protótipo aprovado | Cumprido | [Ata 10/11](../../historico/organizacao_e_planejamento/atas_reunioes/cliente/ata_reuniao_10_11.md). |
| 3 | Cabe na capacidade | Em parte: a estimativa foi de até 9 horas (RF03 com esforço 2, até 5 horas; RF06 e RF07 com esforço 1, até 2 horas cada). A capacidade foi estimada em cerca de 28 horas na Iteração 8 (sete membros, cerca de 4 horas cada). A verificação foi retrospectiva, baseada na capacidade média da equipe, e não em horas individuais registradas no planejamento. | [Backlog, seção 10.2.3](../../historico/10_backlog_produto.md#1023-justificativa-da-matriz-e-viabilidade-do-mvp). |
| 4 | Sem dependência bloqueante | Em parte: RF03 não tinha dependência bloqueante. RF06 dependia do cadastro de alunos (RF21), previsto para a Iteração 10, e RF07 dependia do RF06. | [Backlog](../../historico/10_backlog_produto.md), seção 10.3. |

A dependência do critério 4 foi tratada assim: RF03 e RF07 foram concluídos com alunos de exemplo, e o RF06 só termina junto com o RF21 ([DEC33](../../painel.md#DEC33)).

### DoD: turmas (RF03, RF06 e RF07)

Verificação feita em 14/11/2026, antes da validação com o cliente, como previsto. O RF06 está construído só em parte e por isso não entra nesta verificação até ser concluído com o RF21.

| # | Critério | Situação | Evidência |
|---|---|---|---|
| 1 | Testes automatizados cobrem o backend | Não cumprido na versão inicial: a medição da cobertura do backend na versão do PR #63 (commit `fce8ec2`) foi de 74%, abaixo do mínimo de 80%. Posteriormente, na versão identificada pelo commit `f212829`, a cobertura atingiu 95%, superando o mínimo exigido. | [PR #63 — verificações](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SigCecp/pull/63/checks). |
| 2 | Testes e linters rodam no CI | Cumprido: suíte de testes e verificação PEP 8 executadas e aprovadas no GitHub Actions. | [PR #63 — verificações](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SigCecp/pull/63/checks) / [Execução CI](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SigCecp/actions/runs/43797081941). |
| 3 | Critérios de aceitação executados e aprovados | Cumprido (atualizado em 30/11/2026). Executados com o cliente em 20/11, junto com o cadastro de alunos (RF21 a RF24), como previsto na [DEC33](../../painel.md#DEC33). O fluxo foi avaliado integrado, e não em telas isoladas: cadastro da turma, cadastro do aluno, associação e consulta pela turma e pela ficha, feito também pela própria coordenação na capacitação. O resultado de cada critério está registrado nas fichas. Testes da versão entregue (commit `f212829`) reexecutados em 30/11/2026: 523 passaram e 4 são falhas esperadas. | [Ata 20/11](../../historico/organizacao_e_planejamento/atas_reunioes/cliente/ata_reuniao_20_11.md); seção *Resultado por critério* das fichas, por exemplo [RF03](../escopo/requisitos/RF03.md#resultado-por-criterio). |
| 4 | Código revisado | Cumprido: PR revisado e aprovado por [Alexandre](https://github.com/El-flipante), [Enzo](https://github.com/enzocostaj) e [Marcos](https://github.com/MontMarcos). Também foi produzido em pair programming com [Ana Paula](https://github.com/beibeharry). | [PR #63](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SigCecp/pull/63). |
| 5 | Padrões de código | Cumprido: linter PEP 8 (Ruff) aprovado sem erros na pipeline do PR. | [Execução CI](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SigCecp/actions/runs/43797081941). |
| 6 | Funcionalidade documentada | Em parte: rotas, regras e pendências de turmas estão descritas tecnicamente, mas não há evidência suficiente de documentação de uso destinada à coordenação. | Seção 9 do `readme.md` na branch `iteracao_oito`. |

**Pendência de documentação:** complementar a documentação com orientações práticas de uso destinadas à coordenação do CECP.

### DoR: cadastro e histórico de alunos (RF21 a RF24)

Verificação retrospectiva realizada em 30/11/2026, com base nas fichas dos requisitos e nas atas de 10/11 e 20/11. Não foi localizado registro contemporâneo do planejamento da Iteração 10 que comprove a aplicação preventiva de todos os critérios.

| # | Critério | Situação | Evidência |
|---|---|---|---|
| 1 | Claro e detalhado | Cumprido: as fichas contêm regras de negócio e critérios de aceitação para os requisitos. A verificação foi retrospectiva. | Fichas RF21, RF22, RF23 e RF24. |
| 2 | Protótipo aprovado | Cumprido | Aprovação registrada na reunião com o cliente de 10/11/2026 e nas fichas dos requisitos. |
| 3 | Cabe na capacidade | Não cumprido: não foi localizado registro das horas disponíveis informadas individualmente pelos integrantes no planejamento da iteração. | Não foi localizada evidência documental do registro de capacidade individual da Iteração 10. |
| 4 | Sem dependência bloqueante | Em parte: a PEN23, relacionada à reativação de alunos, foi encerrada em 29/11/2026. Em 20/11, a coordenação havia sido apenas consultada sobre o assunto. Como o encerramento ocorreu após o início da construção, não comprova uma análise preventiva das dependências no planejamento. | Registro de encerramento da [PEN23](../../painel.md#PEN23). |

**Avaliação:** há evidências de detalhamento e aprovação dos protótipos, mas não é possível comprovar a aplicação preventiva e integral do DoR no planejamento da Iteração 10. A ausência de registro da capacidade individual e da análise prévia das dependências é mantida como limitação documental.

### DoD: cadastro e histórico de alunos (RF21 a RF24)

A avaliação considera os testes automatizados executados na versão entregue, os registros de integração e a validação do cliente de 20/11/2026.

| # | Critério | Situação | Evidência |
|---|---|---|---|
| 1 | Testes automatizados cobrem o backend | Cumprido: o CI executou `pytest --cov` e a medição específica do backend na versão entregue (commit `f212829`) foi de 95%, acima do mínimo de 80%. | [CI do PR #88](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SigCecp/pull/88/checks). |
| 2 | Testes e linters rodam no CI | Cumprido: no PR #65, as verificações "Testes e Ruff (Python)" e "ESLint (JavaScript)" foram aprovadas, com 517 testes aprovados e Ruff sem erros. | [PR #65 — verificações](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SigCecp/pull/65/checks). |
| 3 | Critérios de aceitação executados e aprovados | Em parte: as fichas RF21 a RF24 registram verificações internas e a avaliação do cliente. Os critérios não demonstrados ao cliente estão identificados individualmente nas fichas. Não foi localizada evidência temporal suficiente para afirmar que todas as verificações internas ocorreram antes da validação com o cliente. | Fichas RF21 a RF24 e [ata 20/11](../../historico/organizacao_e_planejamento/atas_reunioes/cliente/ata_reuniao_20_11.md). |
| 4 | Código revisado | Não cumprido: o PR #65 integrou os requisitos à branch `main`, mas não há evidência de aprovação por um revisor diferente do autor. | [PR #65](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SigCecp/pull/65). |
| 5 | Padrões de código | Cumprido: Ruff (Python) e ESLint (JavaScript) foram executados e aprovados no CI do PR #65. | [PR #65 — verificações](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SigCecp/pull/65/checks). |
| 6 | Funcionalidade documentada | Em parte: as fichas e a documentação técnica descrevem os comportamentos implementados. Não foi localizada evidência suficiente de documentação de uso destinada à coordenação. | Fichas RF21 a RF24 e documentação técnica do projeto. |

**Resultados da aceitação por requisito:**

- **RF21 — Cadastrar aluno:** cadastro demonstrado na capacitação de 20/11. O bloqueio por questionário incompleto foi verificado internamente, mas não demonstrado especificamente ao cliente.
- **RF22 — Editar ficha do aluno:** edição, inclusão de laudo e alteração de turma registrados nas evidências disponíveis. A confirmação da troca de turma foi complementada pelo relato da equipe e pela DEC35.
- **RF23 — Consultar ficha do aluno:** ficha, anexos, histórico e impressão demonstrados ao cliente em 20/11. Em 30/11, durante a preparação da homologação, foi identificado que o bloco “Graduação e vínculo atual” exibia sempre “Sem turma atual”. O histórico de turmas estava correto. A correção foi realizada na homologação, mas permanecia pendente na versão `main` identificada pelo commit `f212829`.
- **RF24 — Inativar aluno:** inativação com confirmação e preservação dos dados demonstradas ao cliente. O cancelamento da ação e a exibição da data de inativação foram verificados internamente, sem avaliação específica do cliente.

**Avaliação:** não é possível declarar cumprimento integral do DoD para a versão entregue. A cobertura do backend foi comprovada em 95%, e os testes e linters foram aprovados no CI. Entretanto, permanece sem comprovação a revisão do código por integrante diferente do autor, a documentação de uso destinada à coordenação e a correção do problema funcional identificado no RF23 na versão `main` do commit `f212829`.

### Tratamento das exceções identificadas

As exceções abaixo foram identificadas durante a aplicação do DoD. A decisão de prosseguir com a entrega, mesmo diante das limitações conhecidas, foi registrada sem descaracterizar o não atendimento dos critérios correspondentes naquele momento.

1. **Cobertura de testes do backend:** a equipe tinha conhecimento de que a cobertura específica do backend era de 74%, abaixo do mínimo de 80% estabelecido. Mesmo assim, decidiu prosseguir com a entrega. A limitação foi registrada como pendência, e a equipe deu continuidade à ampliação da cobertura. Na versão identificada pelo commit `f212829`, a cobertura específica do backend atingiu 95%, superando o mínimo exigido. Dessa forma, a pendência de cobertura foi superada na versão posterior.

2. **Documentação de uso destinada à coordenação:** a equipe tinha conhecimento de que a documentação técnica existente não contemplava orientações práticas suficientes para a coordenação do CECP. Mesmo assim, decidiu prosseguir com a entrega considerando que os comportamentos das funcionalidades haviam sido apresentados e avaliados com o cliente durante as validações. Essa decisão não elimina o descumprimento do critério de documentação de uso. O tratamento previsto é complementar a documentação com instruções práticas destinadas aos usuários da coordenação.

## Versionamento

| Versão | Data | Descrição | Autor(es/as) | Revisor(es/as) |
| :--- | :--- | :--- | :--- | :--- |
| 1.0 | 10/10/2026 | Documento inicial; os critérios foram definidos em reunião da equipe | [Rafael Melatti](https://github.com/Romm-0) | |
| 1.1 | 14/11/2026 | Issues #30, #31 e #35: DoR critério 1 passa a exigir clareza e detalhamento (não só o nível de abstração); dimensionamento pela capacidade efetiva; DoR verificado após o protótipo; DoD com cobertura medida por relatório no CI, critérios de aceitação executados com resultado registrado, revisão de código e padrões para Python e frontend; aprovação do design movida para o DoR; nova seção 9.3 com a verificação registrada do DoR de CP3 | — | |
| 1.2 | 14/11/2026 | Seção 9.3: DoR de CP3 atualizado e verificação do DoD de acesso e CP3 com a evidência da reunião de 10/11/2026 | — | |
| 1.3 | 14/11/2026 | Seção 9.3: explicita que a validação de 10/11 ocorreu antes da verificação formal do DoD e que, a partir da próxima iteração, o DoD vem antes; registra as pendências de evidência do DoD; esclarece que o DoR de CP3 foi verificado depois do início da construção | [Maria Eduarda](https://github.com/Mariaeduardara) | |
| 1.4 | 14/11/2026 | Seção 9.3 enxugada: o DoR 1 e o texto depois da tabela do DoR deixam de recontar o que a DEC12, a DEC27 e a PEN01 já registram e passam a apontar para elas | — | |
| 1.5 | 14/11/2026 | Seção 9.3: verificação do DoR e do DoD de turmas (RF03, RF06 e RF07), da Iteração 8 | — | |
| 1.6 | 14/11/2026 | DoR critério 2: a evidência da aprovação do protótipo passa a ser a ata citada no *Andamento* da ficha, e não mais uma decisão no painel (as decisões de aprovação foram retiradas) | — | |
| 1.7 | 15/11/2026 | Atualização da Seção 9.3 (Issues #30 e #31): consolidação das evidências de execução da pipeline no GitHub Actions (testes automatizados e linters de Python e JavaScript), registro dos Pull Requests revisados e aprovados, vinculação da documentação técnica atualizada no readme.md e estruturação do controle de dependências e capacidade para o DoR. | [Maria Eduarda](https://github.com/Mariaeduardara) | [Alexandre](https://github.com/El-flipante) |
| 1.8 | 16/11/2026 | Seção 9.3: critério 3 do DoR (cabe na capacidade) verificado para CP3 e turmas, comparando as estimativas da matriz com a capacidade da equipe da seção 10.2.3 do backlog | [Alexandre](https://github.com/El-flipante) | [Rafael Melatti](https://github.com/Romm-0) |
| 1.9 | 16/11/2026 | Atualização do tópico 5 do DoD | [Rafael Melatti](https://github.com/Romm-0) | - |
| 1.10 | 30/11/2026 | Issue #73: DoD 3 cumprido nas duas entregas, com o resultado por critério registrado nas fichas, o alcance do aceite de 10/11, o ajuste de 15/11 aprovado em 20/11, a validação integrada de turmas e alunos e a reexecução dos testes | [Marcos Monteiro](https://github.com/montmarcos) | |
| 1.11 | 30/11/2026 | Issues #75 e #76: registro da avaliação do DoR e DoD da Iteração 10 (RF21 a RF24), com identificação das evidências disponíveis, limitações documentais, ausência de comprovação da cobertura mínima e pendência funcional identificada no RF23. | [Maria Eduarda](https://github.com/Mariaeduardara) | |
| 1.12 | 30/11/2026 | Issues #75 e #76: revisão das evidências de cobertura, CI, linters e documentação em CP3, turmas e Iteração 10; registro das regras de aplicação preventiva do DoR e atualização das situações dos critérios. | [Maria Eduarda](https://github.com/Mariaeduardara) | |