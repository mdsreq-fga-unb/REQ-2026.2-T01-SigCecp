# 11 Lições Aprendidas

## 11.1 Unidade 1
Durante o desenvolvimento inicial do projeto da plataforma de gestão para o CECP (Centro Esportivo Cultural de Planaltina), foram identificadas lições relevantes que devem orientar a condução das próximas fases. A seguir, são apresentadas as lições aprendidas, os desafios enfrentados e as ações propostas para superá-los. 

### Dificuldades e Ações para Superá-las

| Situação observada | Causa | Consequência | Ação | Responsável | Data | Evidência do resultado | Status |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| Dificuldade de contato a distância com o representante do cliente | Definições vagas de horário e de formas de contato com o grupo | No incício, apenas o Marcos (membro) conseguia entrar em contato com o Pedro (cliente) | Definição de um horário padrão para as reuniões e a forma de contato com a equipe | Marcos | 16/08/2026 | Não foram mais observados problemas de contato e o tempo de resposta não passou de 1 dia após implementar a solução | Resolvido |
| Necessidade de adequação à LGPD | Durante reunião com Pedro (cliente), identificou-se que o projeto realizará o tratamento de dados sensíveis e infantis, tornando necessário o cuidado com a LGPD para sua implantação em produção | Necessidade de identificar os requisitos da LGPD aplicáveis ao projeto e incorporá-los à solução | Revisar a LGPD e identificar os requisitos relacionados ao tratamento, armazenamento, acesso e proteção dos dados utilizados pelo sistema | Rafael e Marcos | 17/08/2026 | Documento contendo os requisitos da LGPD aplicáveis ao projeto e as medidas que deverão ser consideradas durante o desenvolvimento | Resolvido |
| Indefinição quanto à mudança da stack tecnológica | Falta de um plano bem elaborado de como seria a solução do projeto | A stack não ficou bem definida para o escopo do projeto por ter ferramentas mais complexas e com mais funcionalidades do que as que seriam necessárias | Organizar uma reunião e ter como pauta uma nova discussão sobre a stack após uma pesquisa mais bem elaborada previamente | Ana, Alexandre, Enzo, Maria, Marcos, Rafael, Renato | 04/09/2026 | Stack revisada e aprovada pela equipe, com justificativa da adequação de cada tecnologia ao escopo e às necessidades do projeto | Resolvido |
| Ausência de comunicação proativa sobre o progresso das tarefas | Falta de um método padronizado de comunicar o andamento da tarefa | Retrabalho em tarefas já concluidas que não precisavam de alteração | Implementação de um quadro kanban no github projects | Rafael | 06/09/2026 | Adoção por todos os membros da equipe até o dia 16/09/2026 e a confirmação da eficância por meio do questionamento aos membros na reunião que suceder esse dia | Em teste |
| Falta de padronização no planejamento das reuniões | Tentativa de deixar os horários flexíveis para as reuniões | A flexibilidade proposta acabou gerando problema de adesão as reuniões por falta de horário, 3 das 5 reuniões não tiveram a presença de todos os membros | Decisão junto a equipe para definir quando ocorrerão as reuniões | Ana, Alexandre, Enzo, Maria, Marcos, Rafael, Renato | 13/09/2026 | Adesão de todos os membros do grupo às reuniões em pelo menos 90% das reuniões após a decisão até o fim da unidade 2 | Em teste |

## 11.2 Unidade 2

Durante a elaboração dos requisitos da plataforma de gestão para o CECP (Centro Esportivo Cultural de Planaltina), foram identificadas novas lições que devem orientar a condução das próximas fases. A seguir, são apresentadas as lições aprendidas, os desafios enfrentados e as ações propostas para superá-los.

### Dificuldades e Ações para Superá-las

| Situação observada | Causa | Consequência | Ação | Responsável | Data | Evidência do resultado | Status |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| O MVP definido pela equipe reunia cerca de 90% dos requisitos levantados | Falta de compreensão do conceito de MVP, entendido como uma primeira versão quase completa do sistema, e não como a menor versão capaz de entregar valor ao cliente | O MVP perdeu o sentido, pois exigiria praticamente todo o esforço do projeto antes de qualquer validação com o cliente | Revisar o conceito de MVP no material da disciplina e redefinir o escopo do MVP, mantendo apenas os requisitos essenciais para resolver o problema principal da associação | Ana, Alexandre, Enzo, Maria, Marcos, Rafael, Renato | 26/09/2026 | MVP redefinido com um conjunto reduzido de requisitos, com justificativa de cada requisito mantido, e validado pela equipe; em 30/10/2026 a matriz final fixou o MVP em 18 dos 43 requisitos | Resolvido |
| Inconsistências entre os requisitos e outros artefatos do projeto | Alterações nos requisitos sem a atualização imediata dos documentos relacionados | Documentos com informações divergentes, gerando retrabalho na revisão e risco de entregar artefatos que se contradizem | Sempre que um requisito for alterado, registrar na issue ou no pull request quais artefatos são afetados, e só aprovar a alteração depois que todos estiverem atualizados | Marcos | 26/09/2026 | Nenhuma divergência entre requisitos e demais artefatos encontrada na revisão da entrega seguinte | Resolvido |
| Feedback dos requisitos de outra equipe com apontamentos em níveis de abstração diferentes e tom excessivamente crítico | Ausência de um alinhamento prévio sobre os critérios de avaliação e sobre o nível de detalhe esperado, além da análise de partes do documento de forma isolada | Feedback desigual entre os membros, com excesso de apontamentos e alguns problemas indicados que já estavam resolvidos em outras partes do documento avaliado | Antes de avaliar artefatos de outras equipes, alinhar os critérios de qualidade e o nível de detalhe, ler o documento completo e revisar o feedback em conjunto antes do envio, priorizando os apontamentos mais relevantes | Ana, Alexandre, Enzo, Maria, Marcos, Rafael, Renato | 24/09/2026 | Próxima avaliação realizada com critérios definidos previamente e feedback consolidado pela equipe antes do envio | Em teste |

## 11.3 Unidade 3

Durante o desenvolvimento do projeto da plataforma de gestão para o CECP (Centro Esportivo Cultural de Planaltina), foram identificadas novas lições que devem orientar a condução das próximas fases. A seguir, são apresentadas as lições aprendidas, os desafios enfrentados e as ações propostas para superá-los.

### Dificuldades e Ações para Superá-las

| Situação observada | Causa | Consequência | Ação | Responsável | Data | Evidência do resultado | Status |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| A atualização e uso dos requisitos e outras informações do projeto | Redundância de informações no projeto, tanto na mesma página quanto em outras páginas | Ao atualizar um requisito, é necessário encontrar todas as repetições dele espalhadas pelo projeto para garantir a consistência | Criar uma solução de automação para atualizar todas as repetições com base em um documento único e centralizado | Marcos | 05/11/2026 | Entrega do script testado e conferência manual do resultado | Resolvido |
| Falta de evidências dos artefatos produzidos | O não uso completo do que foi definido para a engenharia de requisitos | Dificuldade interna e externa para verificar o estado de completude dos artefatos do projeto | Atualizar o quadro Kanban com todas as atividades executadas | Enzo | 16/11/2026 | Issues de cada artefato a ser produzido com: problema, o que deve ser feito e critérios de aceitação. Quadro conferido de novo em 29/11/2026 (issue #74): issues de RF21 a RF24 fechadas e a #74 movida para Em progresso | Resolvido |
| Os requisitos funcionais e não funcionais não estão no mesmo nível de granularidade e apresentam inconsistências com backlog e atas | Com o decorrer do projeto, nem todos os requisitos passaram pelo processo de amadurecimento necessário e não houve um critério único para descrevê-los | Alguns requisitos não têm informações suficientes para a produção de seus artefatos e não podem ser verificados de forma objetiva | Definir um critério de granularidade e revisar os requisitos, corrigindo divergências e completando as regras que faltam, com validação da coordenação | Alexandre, Rafael | 17/11/2026 | Documento centralizado atualizado, tabela de rastreabilidade das correções e registro de validação com a coordenação | Em teste |



## Versionamento

| Versão | Data | Descrição | Autor(es/as) | Revisor(es/as) |
| :--- | :--- | :--- | :--- | :--- |
| 1.0 | 05/09/2026 | Transcrição do documento para Markdown | Ana Paula Jardim | Marcos Monteiro |
| 1.1 | 11/09/2026 | Adequação do documento com base na [issue #23](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SigCecp/issues/23) | [Rafael Melatti](https://github.com/Romm-0) | - |
| 1.2 | 08/10/2026 | Adição das lições aprendidas da Unidade 2 | [Enzo Costa](https://github.com/enzocostaj) | - |
| 1.3 | 15/11/2026 | Adição das lições aprendidas da Unidade 3 | [Rafael Melatti](https://github.com/Romm-0) | - |