# Ata de Reunião: Entrega do Sistema na ONG e Orientações de Uso

## 1. Identificação da reunião

**Projeto:** Sistema de Gestão do Centro Esportivo Cultural de Planaltina (SigCECP)  
**Data:** 26/11/2026  
**Modalidade:** presencial, na sede do CECP  
**Participantes pela equipe do projeto:** Marcos Vinicius Monteiro  
**Participantes representando o CECP:** Pedro Augusto Cajado Coutinho e José Ivan (coordenação)  
**Responsável pelo registro:** Marcos Vinicius Monteiro  
**Iteração do cronograma:** 10  
**Pauta:** (1) entregar o servidor instalado na ONG e os acessos ([implantação](../../../../visao/contexto/12_implantacao.md)); (2) orientar a coordenação sobre o cuidado com o servidor, o backup e as chaves; (3) mostrar o uso do sistema já publicado, com o cadastro de alunos e as publicações.

## 2. Cuidados com o servidor

- **Desligar:** apertar o botão de desligar uma vez. O servidor demora de 2 a 3 minutos para desligar e o mesmo tempo para ligar. Não se deve tirar da tomada nem segurar o botão, porque isso força o desligamento sem rodar os passos de desligamento seguro e pode perder dados (seção 12.6 da implantação).
- **Capacidade:** o sistema aguenta cerca de 150 pessoas usando ao mesmo tempo, o que é mais do que a ONG precisa (seção 12.7 da implantação, [RNF08](../../../../visao/escopo/rnf/RNF08.md)).
- **Acesso ao servidor:** ele pode ser acessado pelo endereço dele na rede local da ONG, com a senha entregue. O endereço não é registrado nesta ata.

## 3. Backup e chaves

- **Backup:** o servidor guarda as cópias mais recentes dentro dele e envia uma cópia ao Google Drive da ONG, onde ficam os últimos 30 dias; ao passar disso, a cópia mais antiga é apagada. A rotina exata (backup diário, 7 cópias locais) está na seção 12.7 da implantação.
- **Drive cifrado:** foi mostrado que, mesmo entrando na conta do Drive da ONG, não é possível ler os arquivos do backup sem as senhas de cifragem. Sem essas senhas não há outra forma de recuperar o backup.
- **Chave de dados de produção (`DADOS_CHAVE`):** os dados dos alunos são gravados cifrados. Foi explicado que, se a chave for perdida, os dados dos alunos não podem mais ser lidos e precisam ser cadastrados de novo.
- **Entrega:** a chave de dados, as senhas do backup e as demais senhas foram entregues à coordenação. Elas estão no gerenciador de senhas (Bitwarden), e ficou combinado imprimir uma cópia para a ONG guardar.

## 4. Domínio e Cloudflare

- O site antes era cuidado pelo Wix, que não permite publicar o sistema como foi combinado. O endereço do sistema passa pela Cloudflare, no plano gratuito, sem custo para a ONG.
- A conta da Cloudflare estava no nome de Marcos. Ficou combinado dar acesso ao e-mail do Centro Esportivo; o convite foi aceito no mesmo dia (seção 12.4 da implantação).
- Sugestão da equipe: usar um serviço de monitoramento de disponibilidade, que avisa quando o site sai do ar.

## 5. Demonstração do uso

O sistema já estava publicado em [sistema.centroesportivocecp.org](https://sistema.centroesportivocecp.org). A coordenação perguntou se já podia cadastrar os alunos; a resposta foi que sim.

**Cadastro de aluno ([RF21](../../../../visao/escopo/requisitos/RF21.md) a [RF23](../../../../visao/escopo/requisitos/RF23.md)):**

- O caminho é Alunos → Cadastrar novo aluno. O formulário é a mesma ficha de papel, agora digitada. Pelo celular é possível, mas o sistema foi feito para o computador ([DEC13](../../../../painel.md#DEC13)).
- O termo de responsabilidade pode ser mostrado na tela, virando o monitor para o responsável, ou impresso. Sem o aceite, o aluno não é cadastrado.
- Depois de cadastrar, a ficha do aluno abre e permite imprimir e editar. Foi mostrada a correção de um campo (a graduação) pela edição.
- A ficha mostra os documentos que faltam, o termo aceito e quem o aceitou.
- **Processo combinado:** imprimir a ficha, colher a assinatura do responsável legal e da coordenação e anexar a ficha assinada pela edição do aluno ("Ficha assinada pelo responsável").
- Se um responsável disser depois que não autorizou, por exemplo, o uso de imagem, a coordenação pode mostrar o termo que ele aceitou e assinou.
- Também foi mostrado como consultar se um aluno está inscrito na ONG e os vínculos dele com as turmas.

**Conteúdo institucional e eventos ([RF13](../../../../visao/escopo/requisitos/RF13.md) a [RF20](../../../../visao/escopo/requisitos/RF20.md)):** funcionam como na demonstração anterior, agora no ar. Foi mostrado:

- como a publicação aparece no celular e que a imagem amplia ao clicar;
- como usar os avisos, por exemplo para divulgar uma competição;
- um evento de exemplo ("campeonato interno"), cujo link pode ser colocado na postagem do Instagram para levar direto às informações do evento.

## 6. Decisões

- A coordenação começa a usar o sistema e a cadastrar os alunos ([DEC32](../../../../painel.md#DEC32)).
- Depois de uma ou duas semanas de uso, a equipe recolhe o retorno da coordenação, faz os ajustes e passa para a fase 2 (seção 12.10 da implantação).

## 7. Encaminhamentos

| Ação | Responsável | Prazo |
| :--- | :--- | :--- |
| Dar acesso à conta da Cloudflare ao e-mail do CECP | Marcos | Feito em 26/11/2026 |
| Imprimir a chave de dados e as senhas para a ONG guardar | A confirmar | A definir |
| Cadastrar os alunos ativos pelo sistema | Coordenação | Após a reunião |
| Recolher o retorno de uso e passar para a fase 2 | Equipe | Uma a duas semanas após a reunião |

## 8. Ocorrências e pendências

- Durante a demonstração, uma alteração não foi salva na primeira tentativa, e um link de publicação estava errado e foi corrigido. A gravação não deixa claro o motivo; não houve pedido de ajuste.
- A gravação tem trechos repetidos e sem fala; eles não foram registrados.

*Ata elaborada a partir da transcrição da gravação da reunião de entrega, para conhecimento e alinhamento da equipe do projeto.*

## Versionamento

| Versão | Data | Descrição | Autor(es/as) | Revisor(es/as) |
| :--- | :--- | :--- | :--- | :--- |
| 1.0 | 29/11/2026 | Ata criada a partir da transcrição da gravação de 26/11/2026 | [Marcos Monteiro](https://github.com/montmarcos) |  |
