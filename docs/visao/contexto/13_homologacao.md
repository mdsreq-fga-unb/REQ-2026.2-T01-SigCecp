# 13 Homologação

Esta seção registra o ambiente de homologação do SigCECP: uma cópia do sistema, com dados fictícios, para que o professor valide o que foi implementado sem acessar os dados reais dos alunos.

O ambiente foi publicado em **30/11/2026** no endereço **[https://homologacao.centroesportivocecp.org](https://homologacao.centroesportivocecp.org)**.

!!! tip "Para o avaliador: como acessar"

    1. Abra **[https://homologacao.centroesportivocecp.org](https://homologacao.centroesportivocecp.org)** para ver a área pública (conteúdo institucional e eventos).
    2. Para a área da coordenação, entre em **[https://homologacao.centroesportivocecp.org/coordenacao/auth/login](https://homologacao.centroesportivocecp.org/coordenacao/auth/login)** com o usuário e a senha enviados em particular.
    3. Siga o roteiro da seção 13.1. Todos os dados são fictícios: é possível cadastrar, editar, inativar e remover à vontade.

## 13.1 Roteiro de validação

O roteiro percorre os requisitos do MVP com os dados que já estão cadastrados. Os nomes citados são fictícios.

| Área | O que testar | Requisitos |
| :--- | :--- | :--- |
| Acesso | Entrar com a conta recebida; tentar abrir uma tela da coordenação sem estar logado; sair pelo menu e conferir que é preciso entrar de novo | [RF00](../escopo/requisitos/RF00.md), [RF01](../escopo/requisitos/RF01.md), [RF02](../escopo/requisitos/RF02.md) |
| Conteúdo institucional | Na área pública, abrir as publicações e clicar numa imagem para ampliar. Na coordenação, publicar um conteúdo só com título e imagem, editar e remover | [RF13](../escopo/requisitos/RF13.md) a [RF16](../escopo/requisitos/RF16.md) |
| Eventos | Na área pública, ver os eventos em cada estado (Em breve, Em andamento e Encerrado) e o "Campeonato interno de judô", cobrado e com cartaz. Na coordenação, publicar um evento, tentar um término antes do início, editar e remover | [RF17](../escopo/requisitos/RF17.md) a [RF20](../escopo/requisitos/RF20.md) |
| Turmas | Cadastrar uma turma; abrir "Judô Infantil" e ver os alunos; associar um aluno a uma turma | [RF03](../escopo/requisitos/RF03.md), [RF06](../escopo/requisitos/RF06.md), [RF07](../escopo/requisitos/RF07.md) |
| Cadastro de aluno | Cadastrar um aluno: o cadastro só é concluído com os campos obrigatórios, o questionário completo e o aceite do termo; documentos podem ficar pendentes | [RF21](../escopo/requisitos/RF21.md) |
| Ficha do aluno | **Miguel Alves Costa**: problema de saúde com laudo anexado. **Davi Souza Ferreira**: problema de saúde com laudo pendente. **Helena Gomes Barbosa**: todos os documentos pendentes. **Rafael Nunes Cardoso**: maior de idade, responde por si. Imprimir uma ficha | [RF23](../escopo/requisitos/RF23.md) |
| Edição e troca de turma | **Gabriel Teixeira Mendes**: trocou de turma pela edição; o histórico mostra as turmas anteriores. Editar um aluno e anexar um documento pendente | [RF22](../escopo/requisitos/RF22.md) |
| Inativação | **Larissa Moreira Duarte** está inativa e mantém a ficha e o histórico. Inativar outro aluno e conferir a contagem de ativos e inativos | [RF24](../escopo/requisitos/RF24.md) |
| Turma removida | **Bruno Castro Monteiro** estava numa turma removida; o vínculo encerrado continua no histórico | [DEC35](../../painel.md#DEC35) |

## 13.2 Por que um ambiente separado

O sistema em produção ([implantação](12_implantacao.md)) já guarda dados reais dos alunos do CECP, incluindo dados de saúde de crianças, cifrados no banco ([RNF12](../escopo/rnf/RNF12.md)). O termo aceito pelos responsáveis não prevê o acesso de pessoas de fora da ONG a esses dados. Por isso o professor não recebe uma conta na produção.

O professor precisa acessar a aplicação para validar o produto. Ele também informou a outra turma que dados fictícios servem, desde que permitam validar o produto de fato. A monitora orientou seguir por esse caminho em 29/11/2026. A homologação atende aos dois pontos: roda a mesma versão do sistema, com dados inventados que cobrem os fluxos do MVP.

## 13.3 Visão geral

```mermaid
flowchart LR
    P[Avaliador<br>navegador] -- HTTPS --> CF[Cloudflare<br>DNS, certificado e proxy]
    CF -- túnel cifrado próprio --> CD
    subgraph NB[Notebook da equipe]
        CD[cloudflared] --> UV[Uvicorn / FastAPI<br>só em 127.0.0.1]
        UV --> DB[(SQLite de homologação<br>dados fictícios)]
    end
```

O caminho é o mesmo da produção (12.1): a Cloudflare entrega o HTTPS e leva o pedido por um túnel aberto de dentro da máquina para fora. A diferença é que tudo é separado:

| Item | Produção | Homologação |
| :--- | :--- | :--- |
| Endereço | `sistema.centroesportivocecp.org` | `homologacao.centroesportivocecp.org` |
| Onde roda | Servidor na sede da ONG, ligado 24 horas | Notebook da equipe (Marcos Monteiro), ligado durante a avaliação |
| Túnel da Cloudflare | `sigcecp` | `sigcecp-homolog`, criado à parte; o túnel da produção não foi alterado |
| Versão do código | Branch `main` | Branch `main` (commit `f212829`), com a correção da seção 13.7 |
| Banco e arquivos | Dados reais do CECP | Banco próprio, só com dados fictícios |
| Chaves (`DADOS_CHAVE`, `AUTH_SECRET_KEY`) | Chaves da ONG | Chaves novas, geradas só para a homologação |
| Contas | Coordenação do CECP | Conta de coordenador do avaliador e conta Root da equipe |

As configurações de segurança são as mesmas da produção (`APP_ENV=production`): cookies só por HTTPS, proteção contra CSRF restrita ao endereço da homologação e documentação da API desligada.

## 13.4 Dados fictícios

Os dados são cadastrados por um script que usa as mesmas regras do sistema: a ficha passa pela validação do cadastro ([RF21](../escopo/requisitos/RF21.md)) e os dados de saúde e os documentos são gravados cifrados. Nomes, documentos, CPFs (válidos só no formato), telefones e endereços são inventados.

| Área | O que existe |
| :--- | :--- |
| Turmas ([RF03](../escopo/requisitos/RF03.md), [RF06](../escopo/requisitos/RF06.md) e [RF07](../escopo/requisitos/RF07.md)) | Judô Infantil, Judô Juvenil, Judô Adulto e Jiu-jitsu, ativas; uma turma removida, com o vínculo encerrado no histórico dos alunos |
| Alunos ([RF21](../escopo/requisitos/RF21.md) a [RF24](../escopo/requisitos/RF24.md)) | 16 alunos: menores com responsável legal, maiores de idade, faixas de branca a preta, alunos com problema de saúde (com e sem laudo), alunos com documentos pendentes, um aluno que trocou de turma pela edição ([DEC35](../../painel.md#DEC35)) e um aluno inativo |
| Conteúdo institucional ([RF13](../escopo/requisitos/RF13.md) a [RF16](../escopo/requisitos/RF16.md)) | 4 publicações: com texto e imagem, só com texto, só com título e imagens, e com mais de uma imagem |
| Eventos ([RF17](../escopo/requisitos/RF17.md) a [RF20](../escopo/requisitos/RF20.md)) | 3 eventos, um em cada estado (Em breve, Em andamento e Encerrado), um deles cobrado e com cartaz |

O evento "Em andamento" só aparece nesse estado no dia em que os dados são criados. Por isso os dados são recriados antes de o acesso ser enviado ao avaliador (seção 13.6).

## 13.5 Acesso do avaliador

O avaliador recebe uma conta de **coordenador**, com o mesmo acesso da coordenação do CECP. A conta **Root**, que cria e gerencia coordenadores ([DEC37](../../painel.md#DEC37)), fica com a equipe e pode ser passada ao avaliador se ele quiser testar essa tela.

As credenciais são enviadas ao avaliador em particular. Elas não ficam neste site nem no repositório, que são públicos.


## Versionamento

| Versão | Data | Descrição | Autor(es/as) | Revisor(es/as) |
| :--- | :--- | :--- | :--- | :--- |
| 1.0 | 30/11/2026 | Documento inicial: motivo, arquitetura, dados fictícios, acesso do avaliador, operação, defeito encontrado na ficha, decisões e pendências | [Marcos Monteiro](https://github.com/montmarcos) |  |
| 1.1 | 30/11/2026 | Acesso do avaliador em destaque e roteiro de validação por requisito (13.1); seções renumeradas | [Marcos Monteiro](https://github.com/montmarcos) |  |
