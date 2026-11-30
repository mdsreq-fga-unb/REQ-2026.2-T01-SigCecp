# 10 Escopo de Produto

## 10.1 Escopo Geral

O escopo geral tem 43 códigos de requisito funcional; RF36, RF37 e RF40 foram incorporados ao RF35 e não são reutilizados. A especificação de cada requisito, com declaração, regras de negócio e critérios de aceitação, está **somente na sua ficha** (o código leva a ela). Este backlog não repete critérios, para que não exista uma segunda especificação.

| Código | Requisito | Entrega |
| :--- | :--- | :--- |
| [RF00](../visao/escopo/requisitos/RF00.md) | Encerrar sessão | MVP |
| [RF01](../visao/escopo/requisitos/RF01.md) | Autenticar usuário | MVP |
| [RF02](../visao/escopo/requisitos/RF02.md) | Controlar acesso | MVP |
| [RF03](../visao/escopo/requisitos/RF03.md) | Cadastrar turma | MVP |
| [RF04](../visao/escopo/requisitos/RF04.md) | Editar turma | Pós-MVP |
| [RF05](../visao/escopo/requisitos/RF05.md) | Inativar turma | Pós-MVP |
| [RF06](../visao/escopo/requisitos/RF06.md) | Associar aluno à turma | MVP |
| [RF07](../visao/escopo/requisitos/RF07.md) | Consultar alunos de uma turma | MVP |
| [RF08](../visao/escopo/requisitos/RF08.md) | Registrar doação recebida | Pós-MVP |
| [RF09](../visao/escopo/requisitos/RF09.md) | Editar doação recebida | Pós-MVP |
| [RF10](../visao/escopo/requisitos/RF10.md) | Registrar documentos de prestação de contas | Pós-MVP |
| [RF11](../visao/escopo/requisitos/RF11.md) | Editar documentos de prestação de contas | Pós-MVP |
| [RF12](../visao/escopo/requisitos/RF12.md) | Consultar doações e prestações de contas | Pós-MVP |
| [RF13](../visao/escopo/requisitos/RF13.md) | Publicar conteúdo institucional | MVP |
| [RF14](../visao/escopo/requisitos/RF14.md) | Editar conteúdo institucional | MVP |
| [RF15](../visao/escopo/requisitos/RF15.md) | Consultar conteúdo institucional | MVP |
| [RF16](../visao/escopo/requisitos/RF16.md) | Remover conteúdo institucional | MVP |
| [RF17](../visao/escopo/requisitos/RF17.md) | Publicar evento | MVP |
| [RF18](../visao/escopo/requisitos/RF18.md) | Editar evento | MVP |
| [RF19](../visao/escopo/requisitos/RF19.md) | Remover evento | MVP |
| [RF20](../visao/escopo/requisitos/RF20.md) | Consultar eventos | MVP |
| [RF21](../visao/escopo/requisitos/RF21.md) | Cadastrar aluno | MVP |
| [RF22](../visao/escopo/requisitos/RF22.md) | Editar aluno | MVP |
| [RF23](../visao/escopo/requisitos/RF23.md) | Consultar ficha do aluno | MVP |
| [RF24](../visao/escopo/requisitos/RF24.md) | Inativar aluno | MVP |
| [RF25](../visao/escopo/requisitos/RF25.md) | Remover dados do aluno | Pós-MVP |
| [RF26](../visao/escopo/requisitos/RF26.md) | Registrar frequência | Pós-MVP |
| [RF27](../visao/escopo/requisitos/RF27.md) | Consultar frequência | Pós-MVP |
| [RF28](../visao/escopo/requisitos/RF28.md) | Emitir alerta de faltas críticas | Pós-MVP |
| [RF29](../visao/escopo/requisitos/RF29.md) | Registrar medida disciplinar | Pós-MVP |
| [RF30](../visao/escopo/requisitos/RF30.md) | Publicar aviso | Pós-MVP |
| [RF31](../visao/escopo/requisitos/RF31.md) | Consultar avisos | Pós-MVP |
| [RF32](../visao/escopo/requisitos/RF32.md) | Editar aviso | Pós-MVP |
| [RF33](../visao/escopo/requisitos/RF33.md) | Remover aviso | Pós-MVP |
| [RF34](../visao/escopo/requisitos/RF34.md) | Consultar histórico de avisos | Pós-MVP |
| [RF35](../visao/escopo/requisitos/RF35.md) | Solicitar matrícula online | Pós-MVP |
| [RF36](../visao/escopo/requisitos/RF36.md) | Preencher dados do aluno | Incorporado ao RF35 |
| [RF37](../visao/escopo/requisitos/RF37.md) | Informar dados do responsável legal | Incorporado ao RF35 |
| [RF38](../visao/escopo/requisitos/RF38.md) | Registrar consentimento de dados pessoais | Pós-MVP |
| [RF39](../visao/escopo/requisitos/RF39.md) | Registrar termo de uso de imagem | Pós-MVP |
| [RF40](../visao/escopo/requisitos/RF40.md) | Informar pessoas autorizadas a retirar o aluno | Incorporado ao RF35 |
| [RF41](../visao/escopo/requisitos/RF41.md) | Emitir comprovante de solicitação | Pós-MVP |
| [RF42](../visao/escopo/requisitos/RF42.md) | Analisar solicitações de matrícula | Pós-MVP |

## 10.2 Priorização do Escopo Geral e MVP

A priorização combinou dois modelos: o MoSCoW (Must, Should, Could e Won't have), usado para o valor de negócio e avaliado com o cliente, e a pontuação de esforço técnico atribuída pela equipe (esforço, complexidade e lacuna de capacidade). Os dois critérios orientam o desenvolvimento de acordo com os objetivos do projeto e formam a matriz 4 × 4 da seção 10.2.2.
 
O MVP é o conjunto mínimo de funcionalidades que permite lançar o produto e colocá-lo em uso pelo cliente, com foco nos requisitos essenciais para validar o valor de negócio. Na matriz final (seção 10.2.2), o MVP reúne os RFs com valor de negócio 3 ou 4 e esforço técnico 1 ou 2: 18 dos 43 requisitos.

### 10.2.1 Critérios de priorização

**Esforço técnico:** avaliado pela equipe em três dimensões, todas orientadas no mesmo sentido (maior nota, maior dificuldade).

| Pontuação | Esforço | Complexidade | Lacuna de capacidade da equipe |
|:---:|---|---|---|
| 1 | Até 2 horas | Solução conhecida, com poucas dependências | A equipe domina plenamente o necessário |
| 2 | Entre 2 e 5 horas | Exige alguma investigação ou integração | Conhecimento suficiente, com pouca aprendizagem adicional |
| 3 | Entre 5 e 8 horas | Várias dependências ou incertezas técnicas | A equipe precisa desenvolver conhecimentos relevantes |
| 4 | Mais de 8 horas | Elevada incerteza, integração crítica ou tecnologia não dominada | A equipe ainda não possui os conhecimentos ou recursos |

**Como calcular:** ET = (Esforço + Complexidade + Lacuna) / 3. Para posicionar o RF na matriz, o ET é arredondado para o inteiro mais próximo.

**Valor de negócio (MoSCoW):** avaliado com o cliente, com a escala abaixo.

| Pontuação | Classificação | Interpretação |
|:---:|---|---|
| 4 | Tem que ter (Must have) | Indispensável para resolver o problema central ou viabilizar o produto |
| 3 | Deveria ter (Should have) | Muito importante, mas o produto pode operar temporariamente sem o requisito |
| 2 | Poderia ter (Could have) | Agrega valor, mas pode ser adiado sem comprometer o objetivo principal |
| 1 | Não precisa ter (Won't have now) | Não é prioritário para a versão atual |

### 10.2.2 Matriz 4 × 4

![Matriz 4x4](../visao/img/matriz4x4.jpeg)


**Índice de prioridade**

- **Alto (MVP):** valor de negócio 3 ou 4 e esforço técnico 1 ou 2. São 18 dos 43 RFs.
- **Valor alto, esforço alto:** valor 3 ou 4 e esforço 3 ou 4. Ficam fora do MVP e pedem avaliar a viabilidade ou o contexto (RF29, RF35, RF38, RF39, RF41 e RF42; RF36 e RF37 foram incorporados ao RF35).
- **Médio:** valor de negócio 2 (moderado), com qualquer esforço.
- **Baixo:** valor de negócio 1.

A coluna "Prior." ordena os índices: 1 (Alto), 2 (valor alto, esforço alto), 3 (Médio) e 4 (Baixo). Ela define grupos, não a ordem de construção dentro de cada grupo; essa ordem está na seção 10.3.

A partir dessas informações, foi gerada a seguinte tabela:

| Código | Índice | Prior. | MVP |
|---|:---:|:---:|:---:|
| [RF02](../visao/escopo/requisitos/RF02.md) | Alto | 1 | ✔ |
| [RF07](../visao/escopo/requisitos/RF07.md) | Alto | 1 | ✔ |
| [RF15](../visao/escopo/requisitos/RF15.md) | Alto | 1 | ✔ |
| [RF16](../visao/escopo/requisitos/RF16.md) | Alto | 1 | ✔ |
| [RF22](../visao/escopo/requisitos/RF22.md) | Alto | 1 | ✔ |
| [RF00](../visao/escopo/requisitos/RF00.md) | Alto | 1 | ✔ |
| [RF03](../visao/escopo/requisitos/RF03.md) | Alto | 1 | ✔ |
| [RF17](../visao/escopo/requisitos/RF17.md) | Alto | 1 | ✔ |
| [RF18](../visao/escopo/requisitos/RF18.md) | Alto | 1 | ✔ |
| [RF19](../visao/escopo/requisitos/RF19.md) | Alto | 1 | ✔ |
| [RF20](../visao/escopo/requisitos/RF20.md) | Alto | 1 | ✔ |
| [RF23](../visao/escopo/requisitos/RF23.md) | Alto | 1 | ✔ |
| [RF14](../visao/escopo/requisitos/RF14.md) | Alto | 1 | ✔ |
| [RF01](../visao/escopo/requisitos/RF01.md) | Alto | 1 | ✔ |
| [RF21](../visao/escopo/requisitos/RF21.md) | Alto | 1 | ✔ |
| [RF06](../visao/escopo/requisitos/RF06.md) | Alto | 1 | ✔ |
| [RF24](../visao/escopo/requisitos/RF24.md) | Alto | 1 | ✔ |
| [RF13](../visao/escopo/requisitos/RF13.md) | Alto | 1 | ✔ |
| [RF35](../visao/escopo/requisitos/RF35.md) | Valor alto, esforço alto | 2 | — |
| [RF36](../visao/escopo/requisitos/RF36.md) | Incorporado ao RF35 (índice original: Valor alto, esforço alto) | — | — |
| [RF29](../visao/escopo/requisitos/RF29.md) | Valor alto, esforço alto | 2 | — |
| [RF37](../visao/escopo/requisitos/RF37.md) | Incorporado ao RF35 (índice original: Valor alto, esforço alto) | — | — |
| [RF39](../visao/escopo/requisitos/RF39.md) | Valor alto, esforço alto | 2 | — |
| [RF38](../visao/escopo/requisitos/RF38.md) | Valor alto, esforço alto | 2 | — |
| [RF42](../visao/escopo/requisitos/RF42.md) | Valor alto, esforço alto | 2 | — |
| [RF41](../visao/escopo/requisitos/RF41.md) | Valor alto, esforço alto | 2 | — |
| [RF04](../visao/escopo/requisitos/RF04.md) | Médio | 3 | — |
| [RF05](../visao/escopo/requisitos/RF05.md) | Médio | 3 | — |
| [RF27](../visao/escopo/requisitos/RF27.md) | Médio | 3 | — |
| [RF30](../visao/escopo/requisitos/RF30.md) | Médio | 3 | — |
| [RF31](../visao/escopo/requisitos/RF31.md) | Médio | 3 | — |
| [RF32](../visao/escopo/requisitos/RF32.md) | Médio | 3 | — |
| [RF33](../visao/escopo/requisitos/RF33.md) | Médio | 3 | — |
| [RF40](../visao/escopo/requisitos/RF40.md) | Incorporado ao RF35 (índice original: Médio) | — | — |
| [RF26](../visao/escopo/requisitos/RF26.md) | Médio | 3 | — |
| [RF28](../visao/escopo/requisitos/RF28.md) | Médio | 3 | — |
| [RF25](../visao/escopo/requisitos/RF25.md) | Baixo | 4 | — |
| [RF12](../visao/escopo/requisitos/RF12.md) | Baixo | 4 | — |
| [RF34](../visao/escopo/requisitos/RF34.md) | Baixo | 4 | — |
| [RF08](../visao/escopo/requisitos/RF08.md) | Baixo | 4 | — |
| [RF09](../visao/escopo/requisitos/RF09.md) | Baixo | 4 | — |
| [RF11](../visao/escopo/requisitos/RF11.md) | Baixo | 4 | — |
| [RF10](../visao/escopo/requisitos/RF10.md) | Baixo | 4 | — |

As notas do cliente e da equipe, os votos individuais e o cálculo que levaram aos resultados acima estão registrados em [Comprovação de Evidência](priorizacao_geral_e_mvp.md). 

### 10.2.3 Justificativa da matriz e viabilidade do MVP

**Por que alguns RFs ficaram com esforço alto.** Na votação de 26/09/2026, as notas de esforço consideraram principalmente a tela de cada requisito. Ao montar a matriz final, em 30/10/2026, depois do detalhamento com o cliente de 21/10, a equipe reavaliou o esforço (a matriz reavaliada foi montada e validada na [reunião de 30/10](organizacao_e_planejamento/atas_reunioes/cliente/ata_reuniao_30_10.md), com Marcos Monteiro pela equipe e Pedro pelo CECP, como registra a seção 2 da [comprovação de evidência](priorizacao_geral_e_mvp.md)) considerando todo o trabalho de um requisito pronto: persistência dos dados, validação das entradas, segurança e controle de acesso, testes automatizados e dependências de outros requisitos. Com isso, RF29, RF35 (com RF36 e RF37, depois incorporados a ele), RF38, RF39, RF41 e RF42, que pela média das notas (ET de 1,0 a 2,0) entrariam no MVP, passaram para esforço 3. A matrícula online (RF35 a RF42) recebe dados pessoais de crianças e adolescentes por um formulário público, o que exige validação e proteção dos dados exigidas pela LGPD, além do registro dos consentimentos com a versão vigente dos termos ([PEN14](../painel.md#PEN14)), e só se completa com o cadastro do aluno (RF21, [DEC18](../painel.md#DEC18)). O registro de medida disciplinar (RF29) ainda tem regras a definir com o cliente, como quem registra e o efeito sobre a matrícula ([PEN13](../painel.md#PEN13)). A posição de cada RF na matriz e a diferença em relação ao ET estão na seção 5 da [comprovação de evidência](priorizacao_geral_e_mvp.md).

**Viabilidade.** As estimativas de esforço da matriz cobrem a implementação completa de cada requisito: interface, persistência, validação, segurança e testes automatizados. Pela escala da seção 10.2.1, os 18 RFs do MVP somam até cerca de 45 horas de implementação (15 RFs com esforço 1, até 2 horas cada, e 3 com esforço 2, até 5 horas cada). A capacidade da equipe é de cerca de 168 horas nas seis semanas de design e construção (Iterações 5 a 10): sete membros com cerca de 4 horas semanais cada. A implementação estimada ocupa cerca de um quarto dessa capacidade; o restante cobre prototipação, reuniões com o cliente, testes de aceite, documentação e correções. Por isso o MVP de 18 RFs cabe no prazo, enquanto os RFs de valor alto e esforço alto ficam para depois dele.

## 10.3 Backlog do MVP: ordem de construção e acompanhamento

A ordem segue as dependências: nenhuma ação da coordenação funciona sem autenticação, e as consultas dependem de existir o que consultar. **Situação vigente em 29/11/2026:** a coluna "Estado em 29/11" vem da seção *Andamento* de cada ficha, revista nessa data. Os 18 RFs do MVP foram aceitos pelo cliente e estão na versão publicada em 25/11/2026 e entregue à ONG em 26/11/2026 ([implantação](../visao/contexto/12_implantacao.md)). Não há bloqueio; falta registrar o resultado por critério dos testes de aceite (issue #73). **Registro de 14/11/2026 (histórico):** as colunas "Estado em 14/11" e "Pendência ou bloqueio em 14/11" mostram a situação na entrega da Unidade 3, com base na [reunião de 10/11](organizacao_e_planejamento/atas_reunioes/cliente/ata_reuniao_10_11.md). A coluna "Iteração prevista" é o plano; a "Iteração da construção" é onde o RF foi de fato construído. Os responsáveis são os da tabela "Lógica de execução do RAD" do [cronograma](../cronograma/6_cronograma.md).

| Ordem | RF | Depende de | Iteração prevista | Iteração da construção | Issue | Responsável | Estado em 14/11 | Pendência ou bloqueio em 14/11 | Estado em 29/11 |
| :---: | :--- | :--- | :---: | :---: | :---: | :--- | :--- | :--- | :--- |
| 1 | [RF01](../visao/escopo/requisitos/RF01.md) Autenticar usuário | — | 7 | 7 | [#48](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SigCecp/issues/48) | Rafael Melatti, com ajustes de Marcos Monteiro e Ana Paula Jardim | Aceito pelo cliente em 10/11 | — | Aceito pelo cliente em 10/11 |
| 2 | [RF02](../visao/escopo/requisitos/RF02.md) Controlar acesso | RF01 | 7 | 7 | [#49](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SigCecp/issues/49) | Rafael Melatti, com ajustes de Marcos Monteiro e Ana Paula Jardim | Aceito pelo cliente em 10/11 | — | Aceito pelo cliente em 10/11 |
| 3 | [RF00](../visao/escopo/requisitos/RF00.md) Encerrar sessão | RF01 | 7 | 7 | [#47](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SigCecp/issues/47) | Rafael Melatti, com ajustes de Marcos Monteiro e Ana Paula Jardim | Aceito pelo cliente em 10/11 | — | Aceito pelo cliente em 10/11 |
| 4 | [RF13](../visao/escopo/requisitos/RF13.md) Publicar conteúdo institucional | RF02 | 5 e 6 | 6 e 7 | [#39](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SigCecp/issues/39) | Marcos Monteiro e Ana Paula Jardim, em par, com Renato Gameiro, Alexandre Henrique, Maria Eduarda e Enzo Costa | Aceito pelo cliente em 10/11 | — | Aceito pelo cliente em 10/11 |
| 5 | [RF15](../visao/escopo/requisitos/RF15.md) Consultar conteúdo institucional | RF13 | 5 e 6 | 6 e 7 | [#41](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SigCecp/issues/41) | Marcos Monteiro e Ana Paula Jardim, em par, com Renato Gameiro, Alexandre Henrique, Maria Eduarda e Enzo Costa | Aceito pelo cliente em 10/11 | — | Aceito em 10/11; ajuste da imagem ampliada reaprovado em 20/11 |
| 6 | [RF14](../visao/escopo/requisitos/RF14.md) Editar conteúdo institucional | RF13 | 5 e 6 | 6 e 7 | [#40](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SigCecp/issues/40) | Marcos Monteiro e Ana Paula Jardim, em par, com Renato Gameiro, Alexandre Henrique, Maria Eduarda e Enzo Costa | Aceito pelo cliente em 10/11 | — | Aceito pelo cliente em 10/11 |
| 7 | [RF16](../visao/escopo/requisitos/RF16.md) Remover conteúdo institucional | RF13 | 5 e 6 | 6 e 7 | [#42](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SigCecp/issues/42) | Marcos Monteiro e Ana Paula Jardim, em par, com Renato Gameiro, Alexandre Henrique, Maria Eduarda e Enzo Costa | Aceito pelo cliente em 10/11 | — | Aceito pelo cliente em 10/11 |
| 8 | [RF17](../visao/escopo/requisitos/RF17.md) Publicar evento | RF02 | 5 e 6 | 6 e 7 | [#43](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SigCecp/issues/43) | Marcos Monteiro e Ana Paula Jardim, em par, com Renato Gameiro, Alexandre Henrique, Maria Eduarda e Enzo Costa | Aceito pelo cliente em 10/11 | — | Aceito pelo cliente em 10/11 |
| 9 | [RF20](../visao/escopo/requisitos/RF20.md) Consultar eventos | RF17 | 5 e 6 | 6 e 7 | [#46](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SigCecp/issues/46) | Marcos Monteiro e Ana Paula Jardim, em par, com Renato Gameiro, Alexandre Henrique, Maria Eduarda e Enzo Costa | Aceito pelo cliente em 10/11 | — | Aceito em 10/11; ajuste da imagem ampliada reaprovado em 20/11 |
| 10 | [RF18](../visao/escopo/requisitos/RF18.md) Editar evento | RF17 | 5 e 6 | 6 e 7 | [#44](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SigCecp/issues/44) | Marcos Monteiro e Ana Paula Jardim, em par, com Renato Gameiro, Alexandre Henrique, Maria Eduarda e Enzo Costa | Aceito pelo cliente em 10/11 | — | Aceito pelo cliente em 10/11 |
| 11 | [RF19](../visao/escopo/requisitos/RF19.md) Remover evento | RF17 | 5 e 6 | 6 e 7 | [#45](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SigCecp/issues/45) | Marcos Monteiro e Ana Paula Jardim, em par, com Renato Gameiro, Alexandre Henrique, Maria Eduarda e Enzo Costa | Aceito pelo cliente em 10/11 | — | Aceito pelo cliente em 10/11 |
| 12 | [RF03](../visao/escopo/requisitos/RF03.md) Cadastrar turma | RF02 | 8 | 8 | [#50](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SigCecp/issues/50) | Marcos Monteiro e Ana Paula Jardim, em par, com Renato Gameiro, Alexandre Henrique, Maria Eduarda e Enzo Costa | Construído na Iteração 8; teste de aceite pendente | — | Aceito pelo cliente em 20/11 ([ata](organizacao_e_planejamento/atas_reunioes/cliente/ata_reuniao_20_11.md)) |
| 13 | [RF21](../visao/escopo/requisitos/RF21.md) Cadastrar aluno | RF02, RF03 | 10 | 9 | [#53](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SigCecp/issues/53) | Rafael Melatti (construção) e Marcos Monteiro (correções e testes) | Protótipo aprovado; construção pendente | — | Aceito pelo cliente em 20/11 ([ata](organizacao_e_planejamento/atas_reunioes/cliente/ata_reuniao_20_11.md)) |
| 14 | [RF06](../visao/escopo/requisitos/RF06.md) Associar aluno à turma | RF03, RF21 | 8 | 8 (em parte) e 9 | [#51](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SigCecp/issues/51) | Marcos Monteiro e Ana Paula Jardim, em par, com Renato Gameiro, Alexandre Henrique, Maria Eduarda e Enzo Costa | Construído em parte na Iteração 8 (tela pronta; gravação depende de RF21) | Termina junto com RF21 ([DEC33](../painel.md#DEC33)) | Aceito pelo cliente em 20/11 ([ata](organizacao_e_planejamento/atas_reunioes/cliente/ata_reuniao_20_11.md)) |
| 15 | [RF07](../visao/escopo/requisitos/RF07.md) Consultar alunos de uma turma | RF06 | 8 | 8 | [#52](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SigCecp/issues/52) | Marcos Monteiro e Ana Paula Jardim, em par, com Renato Gameiro, Alexandre Henrique, Maria Eduarda e Enzo Costa | Construído na Iteração 8; teste de aceite pendente | — | Aceito pelo cliente em 20/11 ([ata](organizacao_e_planejamento/atas_reunioes/cliente/ata_reuniao_20_11.md)) |
| 16 | [RF23](../visao/escopo/requisitos/RF23.md) Consultar ficha do aluno | RF21 | 10 | 9 | [#55](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SigCecp/issues/55) | Rafael Melatti (construção) e Marcos Monteiro (correções e testes) | Protótipo aprovado; construção pendente | — | Aceito pelo cliente em 20/11 ([ata](organizacao_e_planejamento/atas_reunioes/cliente/ata_reuniao_20_11.md)) |
| 17 | [RF22](../visao/escopo/requisitos/RF22.md) Editar aluno | RF21 | 10 | 9 | [#54](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SigCecp/issues/54) | Rafael Melatti (construção) e Marcos Monteiro (correções e testes) | Protótipo aprovado; construção pendente | — | Aceito pelo cliente em 20/11 ([ata](organizacao_e_planejamento/atas_reunioes/cliente/ata_reuniao_20_11.md)) |
| 18 | [RF24](../visao/escopo/requisitos/RF24.md) Inativar aluno | RF21 | 10 | 9 | [#56](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SigCecp/issues/56) | Rafael Melatti (construção) e Marcos Monteiro (correções e testes) | Protótipo aprovado; construção pendente | — | Aceito pelo cliente em 20/11 ([ata](organizacao_e_planejamento/atas_reunioes/cliente/ata_reuniao_20_11.md)) |

**Ordem de turmas e alunos:** RF06 e RF07 dependem de aluno cadastrado (RF21). **Situação vigente (29/11/2026):** a construção dos alunos foi adiantada para a Iteração 9, o RF06 foi concluído junto com o RF21, e os sete RFs de turmas e alunos foram aceitos juntos em 20/11 ([DEC33](../painel.md#DEC33)). Antes de o fluxo estar integrado, deu para testar o cadastro e a lista de turmas (RF03) e a lista de alunos da turma (RF07), com alunos de exemplo; associar aluno à turma (RF06) só pôde ser testado depois do cadastro de alunos (RF21), e o fluxo completo (cadastro da turma, cadastro do aluno, associação e consulta) foi validado com o cliente em 20/11. **Registro original (14/11/2026):** turmas foram construídas na Iteração 8 e alunos ficam para a Iteração 10; o RF06 só termina junto com o RF21, e até lá as turmas usam alunos de exemplo. O conflito entre CP3 e a autenticação deixou de bloquear: as duas partes foram construídas e aceitas juntas em 10/11.

## 10.4 Dependências dos itens pós-MVP

| RF | Depende de | O que ainda precisa ser definido |
| :--- | :--- | :--- |
| [RF29](../visao/escopo/requisitos/RF29.md) Registrar medida disciplinar | RF21 (identificação do aluno) | Quem registra, data e efeitos de cada medida sobre a matrícula ([PEN13](../painel.md#PEN13)) |
| [RF38](../visao/escopo/requisitos/RF38.md) e [RF39](../visao/escopo/requisitos/RF39.md) Termos | Texto e controle de versão dos termos | Como as versões dos termos são definidas e guardadas ([PEN14](../painel.md#PEN14)); os aceites são separados na matrícula online ([DEC25](../painel.md#DEC25)) |
| [RF41](../visao/escopo/requisitos/RF41.md) Emitir comprovante | RF35 (solicitação enviada e gravada) | — |
| [RF42](../visao/escopo/requisitos/RF42.md) Analisar solicitações | RF35 e RF41 (solicitações gravadas e consultáveis); RF21 (cadastro definitivo após a confirmação presencial) | O que a aprovação gera em turma e documentos pendentes ([PEN12](../painel.md#PEN12)) |

## 10.5 RNFs que são condição da primeira versão

São os RNFs que se aplicam a pelo menos um RF do MVP. Cada um é verificado pelo critério de aceitação da sua ficha, como parte do DoD do RF a que se aplica.

**Situação em 30/11/2026**, na versão entregue à ONG (commit `f212829` da `main`). A coluna *Situação* só diz "verificado" quando há resultado medido ou inspecionado; um critério escrito ou uma intenção de teste não conta como verificação. Os ambientes são três: a suíte de **testes automatizados**, executada em 30/11/2026 (523 passaram e 4 são falhas esperadas); a **produção**, no servidor da ONG ([implantação](../visao/contexto/12_implantacao.md)); e a **homologação**, com a mesma versão e dados fictícios ([homologação](../visao/contexto/13_homologacao.md)).

| RNF | Aplica-se a (MVP) | Como é verificado | Situação | Método, ambiente e resultado | Evidência |
| :--- | :--- | :--- | :--- | :--- | :--- |
| [RNF01](../visao/escopo/rnf/RNF01.md) Facilidade de aprendizado | RF03, RF07, RF13, RF14, RF17, RF18, RF21, RF23 | Teste com usuários novos: 80% concluem a tarefa em até 8 minutos, sem treinamento | **Não verificado** | O teste com usuários novos, sem treinamento e com tempo medido, não foi feito. A coordenação usou o sistema na capacitação de 20/11, mas depois de uma demonstração e sem medir o tempo, o que não atende à condição da ficha | [ata de 20/11](organizacao_e_planejamento/atas_reunioes/cliente/ata_reuniao_20_11.md) (capacitação) |
| [RNF02](../visao/escopo/rnf/RNF02.md) Interface responsiva | RF13 a RF20 | Telas públicas em larguras ≥ 360px, sem corte ou sobreposição | Verificado | Em 30/11/2026, na homologação, com o navegador em 360px de largura: a página inicial, as 4 publicações, a lista de eventos e os 3 eventos abriram sem rolagem horizontal e sem elemento fora da tela, e a página inicial foi conferida visualmente. O cliente também usou o módulo público no celular em 10/11 | Conferência de 30/11/2026 (Marcos Monteiro); [ata de 10/11](organizacao_e_planejamento/atas_reunioes/cliente/ata_reuniao_10_11.md) |
| [RNF03](../visao/escopo/rnf/RNF03.md) Feedback em ações críticas | RF03, RF06, RF21, RF22, RF24 | Mensagem de sucesso ou erro em até 2s | **Em parte** | Os testes automatizados conferem que dados inválidos voltam com a mensagem do problema (resposta 422) e que as ações bem-sucedidas levam à tela seguinte. O tempo de até 2s não foi medido | Testes de `tests/turmas` e `tests/alunos` |
| [RNF06](../visao/escopo/rnf/RNF06.md) Tempo de resposta interno | RF03, RF06, RF07, RF22, RF23 | P95 ≤ 3s no teste de carga definido na ficha | **Em parte** | Teste de carga com o Locust, em produção, em 25 e 26/11/2026: 10 coordenadores logados ao mesmo tempo, pelo HTTPS, foram atendidos sem nenhuma falha. O P95 e o volume de dados usado não foram registrados | [Implantação, 12.7](../visao/contexto/12_implantacao.md#127-operacao) |
| [RNF07](../visao/escopo/rnf/RNF07.md) Carregamento da página pública | RF13 a RF20 | LCP ≤ 5s no Lighthouse com rede 2G simulada | **Não verificado** | A medição com o Lighthouse e rede 2G simulada não foi feita | — |
| [RNF08](../visao/escopo/rnf/RNF08.md) Acesso simultâneo | RF02 | P95 ≤ 3s no teste de carga definido na ficha | **Em parte** | Mesmo teste de carga do RNF06: 10 sessões autenticadas simultâneas sem falha, e 50 visitantes simultâneos nas páginas públicas. O P95 não foi registrado | [Implantação, 12.7](../visao/contexto/12_implantacao.md#127-operacao) |
| [RNF09](../visao/escopo/rnf/RNF09.md) Logs de operações críticas | RF13 a RF20 | Inspeção do log após criar, editar e remover | **Em parte** | Inspeção do código entregue: cadastro, edição, inativação e associação de aluno ficam no log com usuário e horário; publicações ficam no log ao criar, editar e remover, e eventos ao editar e remover, mas sem o usuário; criar evento e as operações de turma não ficam no log. O log da produção não foi inspecionado | Código `backend/*/services.py` |
| [RNF10](../visao/escopo/rnf/RNF10.md) Navegadores modernos | RF14, RF16, RF18, RF19, RF22, RF24 | Execução dos critérios de aceitação em Chrome, Firefox e Safari | **Não verificado** | Os critérios não foram executados em Firefox e Safari | — |
| [RNF11](../visao/escopo/rnf/RNF11.md) Controle de acesso | RF00 a RF03, RF06, RF07, RF21 a RF24 | Rotas administrativas retornam 401/403 sem perfil de coordenação | Verificado | Testes automatizados: todas as rotas administrativas exigem login, sem login a resposta é 401, o coordenador não acessa a área do Root, e as rotas públicas respondem sem login | `auth/test_auth_fluxo.py::test_todas_as_rotas_administrativas_exigem_admin`, `test_admin_sem_login_retorna_401`, `test_rotas_publicas_nao_exigem_login`; `coordenadores/test_coordenadores_router.py::test_coordenador_nao_acessa_a_area_do_root` |
| [RNF12](../visao/escopo/rnf/RNF12.md) Proteção de senhas e dados sensíveis | RF01, RF21, RF22 | Inspeção do banco e do armazenamento de anexos | Verificado | Inspeção do banco e dos anexos da homologação em 30/11/2026: as senhas estão só como hash bcrypt; a descrição de saúde, o questionário e os arquivos dos documentos estão cifrados. Os testes automatizados conferem o hash bcrypt e a cifragem | Conferência de 30/11/2026 (Marcos Monteiro); `auth/test_auth_seguranca.py::test_hash_e_bcrypt_com_salt_e_nunca_texto_puro`, `alunos/test_cripto.py` |
| [RNF13](../visao/escopo/rnf/RNF13.md) LGPD | RF00 a RF02, RF21 a RF24 | Lista de verificação da ficha | **Em parte** | Item 1 (aceite do termo com data): verificado pelos testes. Itens 3 e 4 (dados de saúde só para a coordenação e protegidos): verificados pelo RNF11 e pelo RNF12. Item 2 (não pedir dado além da ficha de papel ou de uma regra): não conferido campo a campo. Item 5 (pedido de eliminação): o [RF25](../visao/escopo/requisitos/RF25.md) ficou fora do MVP, e o sistema só inativa o aluno ([RF24](../visao/escopo/requisitos/RF24.md)); na primeira versão, o pedido é atendido no servidor da ONG, fora das telas do sistema ([implantação, 12.7](../visao/contexto/12_implantacao.md#127-operacao)), e essa operação não fica no log do sistema. Item 6 (o módulo público informa quais dados são coletados e para quê): **não atendido**, a área pública não tem esse aviso | `alunos/test_alunos_router.py::test_sem_aceite_do_termo_nao_cadastra`, `test_cadastro_grava_a_versao_do_termo` |
| Backup, restauração e HTTPS ([DEC31](../painel.md#DEC31)) | Todos | Condição para o uso com dados reais | Verificado | Em produção, antes do uso com dados reais: backup diário automático com 7 cópias no servidor e cópia cifrada no Google Drive da ONG por 30 dias; restauração testada durante a implantação, em 25 e 26/11/2026; HTTPS pela Cloudflare | [Implantação, 12.4 e 12.7](../visao/contexto/12_implantacao.md) |

## Versionamento

| Versão | Data | Descrição | Autor(es/as) | Revisor(es/as) |
| :--- | :--- | :--- | :--- | :--- |
| 1.0 | 05/09/2026 | Documento inicial do item 10 | [Marcos Monteiro](https://github.com/montmarcos) |  |
| 1.1 | 30/10/2026 | Matriz 4×4 final: MVP redefinido para 18 RFs (valor de negócio 3 ou 4 e esforço técnico 1 ou 2) e índice "valor alto, esforço alto" incluído para os 8 RFs com alta prioridade mas esforço elevado. A primeira priorização (24/09) havia colocado ~36 dos 42 RFs no MVP, tornando-o inviável no prazo; após nova sessão com o cliente em 08/10 com explicação do conceito de MVP (DEC01), o MoSCoW foi reclassificado; a matriz final foi definida internamente em 30/10 e validada com o cliente na mesma reunião (DEC03) | [Marcos Monteiro](https://github.com/montmarcos) |  |
| 1.2 | 14/11/2026 | Issues #32, #33 e #35: critérios de aceitação retirados do backlog (a fonte única é a ficha); nova seção 10.3 com ordem de construção, dependências, issue, responsável, estado e bloqueios dos itens do MVP; 10.4 com dependências dos itens pós-MVP; 10.5 com os RNFs exigidos na primeira versão e sua verificação; links passam a apontar para as fichas; RF36, RF37 e RF40 incorporados ao RF35 | — |  |
| 1.3 | 14/11/2026 | Estado de RF03, RF06 e RF07 atualizado com a construção da Iteração 8; ordem de turmas e alunos revista (DEC33) | — |  |
| 1.4 | 15/11/2026 | Issue #33: nova seção 10.2.3 com a justificativa dos RFs que ficaram com esforço alto na matriz e a viabilidade do MVP (o que as estimativas cobrem e comparação com as horas disponíveis da equipe) | — |  |
| 1.5 | 29/11/2026 | Seção 10.3: coluna "Estado em 29/11" com o andamento vigente, preservando o registro de 14/11 (issues #74 e #77) | [Marcos Monteiro](https://github.com/montmarcos) |  |
| 1.6 | 29/11/2026 | Issue #74: texto da seção 10.3 separa a situação vigente (29/11) do registro de 14/11; nova coluna "Iteração da construção"; responsáveis conforme o cronograma; ordem de turmas e alunos com a situação vigente primeiro | [Enzo Costa](https://github.com/enzocostaj) |  |
| 1.7 | 30/11/2026 | Issue #77: na matriz, RF36, RF37 e RF40 aparecem como incorporados ao RF35, sem prioridade própria; o índice original fica registrado | [Marcos Monteiro](https://github.com/montmarcos) |  |
| 1.8 | 30/11/2026 | Issue #77: seção 10.2.3 diz quem conduziu a reavaliação do esforço; seção 10.3 diz o que pôde ser testado antes de o fluxo de turmas e alunos estar integrado | [Marcos Monteiro](https://github.com/montmarcos) |  |
| 1.9 | 30/11/2026 | Issue #71: seção 10.5 com situação, método, ambiente, resultado e evidência de cada RNF do MVP; RNF13 conciliado com o RF25 fora do MVP; backup, restauração e HTTPS verificados | [Marcos Monteiro](https://github.com/montmarcos) |  |
