window.ESCOPO = {
  "rfs": {
    "RF00": {
      "nome": "Encerrar sessão",
      "estado": "Validado",
      "cp": "Acesso e controle de usuários",
      "ator": "Coordenação",
      "declaracao": "Deve ser possível ao usuário autenticado encerrar sua sessão ativa no sistema, invalidando suas credenciais de acesso e redirecionando-o para a tela de login.",
      "entradas": "Ação \"Sair\"",
      "pre": "Usuário autenticado",
      "proc": "Invalida a sessão ativa e suas credenciais e redireciona para a tela de login",
      "saidas": "Sessão encerrada; tela de login exibida",
      "origem": "DEC04: redirecionamento para a tela de login, confirmado no protótipo apresentado em 10/11/2026\nProtótipo aprovado pelo cliente em 10/11/2026; o retorno das demais pessoas do CECP também foi positivo\nTestado e aceito pelo cliente em 10/11/2026",
      "pdf": false,
      "pendente": 0,
      "moscow": "4, Tem que ter",
      "entrega": "MVP",
      "criterios": [
        "1. Dado um usuário autenticado, quando clica em sair, então a sessão é invalidada e ele é redirecionado para a tela de login.",
        "2. Dada uma sessão encerrada, quando tenta acessar uma funcionalidade administrativa, então o sistema exige nova autenticação."
      ],
      "rns": [
        "RN17",
        "RN18"
      ],
      "rnfs": [
        "RNF11",
        "RNF13"
      ],
      "andamento": [
        [
          "Detalhamento",
          "Feito",
          "Feito sem gravação nem ata; o resultado foi validado pelo protótipo aprovado em 10/11",
          []
        ],
        [
          "Design do usuário (protótipo)",
          "Feito",
          "Aprovado pelo representante do cliente na ata de 10/11",
          [
            {
              "rotulo": "ata de 10/11",
              "url": "historico/organizacao_e_planejamento/atas_reunioes/cliente/ata_reuniao_10_11.md"
            }
          ]
        ],
        [
          "Construção: início",
          "Feito",
          "Issue #47",
          [
            {
              "rotulo": "Issue #47",
              "url": "https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SigCecp/issues/47"
            }
          ]
        ],
        [
          "Construção: implementação",
          "Feito",
          "Construído antes da reunião de 10/11, segundo a equipe (ata de 10/11); testes automatizados de encerramento de sessão em `tests/auth`; versão final integrada na `main` pelo PR #65 em 25/11/2026",
          [
            {
              "rotulo": "ata de 10/11",
              "url": "historico/organizacao_e_planejamento/atas_reunioes/cliente/ata_reuniao_10_11.md"
            }
          ]
        ],
        [
          "Teste de aceite",
          "Feito",
          "Executado com o cliente na ata de 10/11, conforme confirmado pela equipe: o trecho não aparece na transcrição da gravação; resultado por critério ainda não registrado",
          [
            {
              "rotulo": "ata de 10/11",
              "url": "historico/organizacao_e_planejamento/atas_reunioes/cliente/ata_reuniao_10_11.md"
            }
          ]
        ]
      ],
      "andamento_data": "29/11/2026",
      "ficha_data": "29/11/2026",
      "origem_links": [
        {
          "rotulo": "DEC04",
          "url": "painel.md#DEC04"
        }
      ],
      "ajustes": [],
      "decs": [
        "DEC03",
        "DEC04"
      ],
      "pens": [],
      "its": [
        "Iteração 7"
      ],
      "lacunas": []
    },
    "RF01": {
      "nome": "Autenticar usuário",
      "estado": "Validado",
      "cp": "Acesso e controle de usuários",
      "ator": "Coordenação",
      "declaracao": "Deve ser possível ao coordenador acessar a área de coordenação informando usuário e senha.",
      "entradas": "Usuário (formato CECP + sequência numérica, por exemplo CECP0001); senha",
      "pre": "Conta criada pelo terminal (Root) ou pela tela de coordenadores (DEC37)",
      "proc": "Valida usuário e senha; se corretos, inicia a sessão e libera a área de coordenação",
      "saidas": "Acesso à área de coordenação; mensagem de erro quando as credenciais forem inválidas",
      "origem": "Protótipo aprovado pelo cliente em 10/11/2026; o retorno das demais pessoas do CECP também foi positivo\nTestado e aceito pelo cliente em 10/11/2026\nConta Root, criação de coordenador pela tela e bloqueio por tentativas demonstrados ao cliente em 20/11/2026 (ata de 20/11, DEC37)",
      "pdf": false,
      "pendente": 0,
      "moscow": "4, Tem que ter",
      "entrega": "MVP",
      "criterios": [
        "1. Dados usuário e senha válidos, quando o coordenador se autentica, então o sistema libera a área de coordenação.",
        "2. Dadas credenciais inválidas, quando tenta autenticar, então o sistema nega o acesso e informa o erro.",
        "3. Dada a tela de login, então ela não apresenta opção de cadastro.",
        "4. Dadas cinco tentativas seguidas com senha errada, quando tenta autenticar de novo, então o sistema bloqueia a conta por 15 minutos, mesmo que a senha certa seja digitada."
      ],
      "rns": [
        "RN19",
        "RN20",
        "RN21"
      ],
      "rnfs": [
        "RNF11",
        "RNF12",
        "RNF13"
      ],
      "andamento": [
        [
          "Detalhamento",
          "Feito",
          "Feito sem gravação nem ata; o resultado foi validado pelo protótipo aprovado em 10/11",
          []
        ],
        [
          "Design do usuário (protótipo)",
          "Feito",
          "Aprovado pelo representante do cliente na ata de 10/11",
          [
            {
              "rotulo": "ata de 10/11",
              "url": "historico/organizacao_e_planejamento/atas_reunioes/cliente/ata_reuniao_10_11.md"
            }
          ]
        ],
        [
          "Construção: início",
          "Feito",
          "Issue #48",
          [
            {
              "rotulo": "Issue #48",
              "url": "https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SigCecp/issues/48"
            }
          ]
        ],
        [
          "Construção: implementação",
          "Feito",
          "Testes automatizados de login em `tests/auth`; versão final integrada na `main` pelo PR #65 em 25/11/2026",
          []
        ],
        [
          "Teste de aceite",
          "Feito",
          "Executado com o cliente na ata de 10/11; resultado por critério ainda não registrado",
          [
            {
              "rotulo": "ata de 10/11",
              "url": "historico/organizacao_e_planejamento/atas_reunioes/cliente/ata_reuniao_10_11.md"
            }
          ]
        ]
      ],
      "andamento_data": "29/11/2026",
      "ficha_data": "29/11/2026",
      "origem_links": [
        {
          "rotulo": "ata de 20/11",
          "url": "historico/organizacao_e_planejamento/atas_reunioes/cliente/ata_reuniao_20_11.md"
        },
        {
          "rotulo": "DEC37",
          "url": "painel.md#DEC37"
        }
      ],
      "ajustes": [],
      "decs": [
        "DEC03",
        "DEC28",
        "DEC37"
      ],
      "pens": [],
      "its": [
        "Iteração 7"
      ],
      "lacunas": []
    },
    "RF02": {
      "nome": "Controlar acesso",
      "estado": "Validado",
      "cp": "Acesso e controle de usuários",
      "ator": "Sistema (aplica o perfil do usuário: Coordenador ou Root)",
      "declaracao": "O sistema deve disponibilizar as funcionalidades administrativas exclusivamente para usuários autenticados; a gestão das contas de coordenador é exclusiva do perfil Root (DEC37).",
      "entradas": "Requisição a uma funcionalidade administrativa, com ou sem sessão autenticada",
      "pre": "Funcionalidade administrativa existente",
      "proc": "Verifica se há sessão autenticada; se houver, libera a funcionalidade; na gestão de coordenadores, exige também o perfil Root; caso contrário, nega a requisição",
      "saidas": "Funcionalidade liberada ou acesso negado",
      "origem": "Protótipo aprovado pelo cliente em 10/11/2026; o retorno das demais pessoas do CECP também foi positivo\nTestado e aceito pelo cliente em 10/11/2026\nPor que é um requisito próprio: o RF01 verifica quem é o usuário (autenticação); o RF02 decide o que ele pode acessar (autorização). A regra vale para todas as funcionalidades administrativas, inclusive quando alguém tenta acessá-las sem passar pelo login, e tem critérios de aceitação e testes próprios. Separado, o RF02 é o único ponto a mudar se surgir outro perfil além do coordenador (RN20)",
      "pdf": false,
      "pendente": 0,
      "moscow": "4, Tem que ter",
      "entrega": "MVP",
      "criterios": [
        "Dado um usuário autenticado com perfil de coordenador, quando acessa uma funcionalidade administrativa, então o sistema a libera.",
        "Dada uma requisição sem autenticação ou sem o perfil de coordenador, quando tenta acessar uma funcionalidade administrativa, então o sistema nega o acesso.",
        "Dado um usuário com perfil Coordenador, quando tenta acessar a gestão de coordenadores, então o sistema nega o acesso; só o perfil Root a acessa."
      ],
      "rns": [
        "RN20"
      ],
      "rnfs": [
        "RNF11",
        "RNF13",
        "RNF08"
      ],
      "andamento": [
        [
          "Detalhamento",
          "Feito",
          "Feito sem gravação nem ata; o resultado foi validado pelo protótipo aprovado em 10/11",
          []
        ],
        [
          "Design do usuário (protótipo)",
          "Feito",
          "Aprovado pelo representante do cliente na ata de 10/11",
          [
            {
              "rotulo": "ata de 10/11",
              "url": "historico/organizacao_e_planejamento/atas_reunioes/cliente/ata_reuniao_10_11.md"
            }
          ]
        ],
        [
          "Construção: início",
          "Feito",
          "Issue #49",
          [
            {
              "rotulo": "Issue #49",
              "url": "https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SigCecp/issues/49"
            }
          ]
        ],
        [
          "Construção: implementação",
          "Feito",
          "Testes automatizados em `tests/auth` (rotas da coordenação recusam acesso sem login); versão final integrada na `main` pelo PR #65 em 25/11/2026",
          []
        ],
        [
          "Teste de aceite",
          "Feito",
          "Executado com o cliente na ata de 10/11; resultado por critério ainda não registrado",
          [
            {
              "rotulo": "ata de 10/11",
              "url": "historico/organizacao_e_planejamento/atas_reunioes/cliente/ata_reuniao_10_11.md"
            }
          ]
        ]
      ],
      "andamento_data": "29/11/2026",
      "ficha_data": "29/11/2026",
      "origem_links": [
        {
          "rotulo": "RF01",
          "url": "visao/escopo/requisitos/RF01.md"
        },
        {
          "rotulo": "RN20",
          "url": "painel.md#RN20"
        }
      ],
      "ajustes": [],
      "decs": [
        "DEC03",
        "DEC28",
        "DEC29",
        "DEC37"
      ],
      "pens": [],
      "its": [
        "Iteração 7"
      ],
      "lacunas": []
    },
    "RF03": {
      "nome": "Cadastrar turma",
      "estado": "Validado",
      "cp": "CP1: Gestão e acompanhamento de turmas",
      "ator": "Coordenação",
      "declaracao": "Deve ser possível à coordenação cadastrar turmas.",
      "entradas": "Modalidade; dias da semana; horário de início; horário de término. Todos obrigatórios, como no protótipo apresentado em 10/11/2026. Nome da turma e instrutor não fazem parte do protótipo; não há limite de alunos por turma (DEC24)",
      "pre": "Coordenador autenticado",
      "proc": "Valida os campos obrigatórios e grava a turma",
      "saidas": "Turma disponível para associação de alunos e exibida na lista de turmas (modalidade, dias, horário e quantidade de alunos); mensagem indicando o campo obrigatório ausente",
      "origem": "Protótipo aprovado pelo cliente em 10/11/2026; o retorno das demais pessoas do CECP também foi positivo",
      "pdf": false,
      "pendente": 0,
      "moscow": "3, Deveria ter",
      "entrega": "MVP",
      "criterios": [
        "1. Dada uma turma com modalidade e horários, quando salva, então ela fica disponível para seleção no cadastro do aluno.",
        "2. Dados campos obrigatórios ausentes, quando tenta salvar, então o sistema bloqueia e informa qual campo falta.",
        "3. Dada a lista de turmas, então cada turma mostra modalidade, dias, horário e quantidade de alunos."
      ],
      "rns": [
        "RN22"
      ],
      "rnfs": [
        "RNF01",
        "RNF03",
        "RNF06",
        "RNF11"
      ],
      "andamento": [
        [
          "Detalhamento",
          "Feito",
          "Feito sem gravação nem ata; o resultado foi validado pelo protótipo aprovado em 10/11",
          []
        ],
        [
          "Design do usuário (protótipo)",
          "Feito",
          "Aprovado pelo representante do cliente na ata de 10/11",
          [
            {
              "rotulo": "ata de 10/11",
              "url": "historico/organizacao_e_planejamento/atas_reunioes/cliente/ata_reuniao_10_11.md"
            }
          ]
        ],
        [
          "Construção: início",
          "Feito",
          "Issue #50",
          [
            {
              "rotulo": "Issue #50",
              "url": "https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SigCecp/issues/50"
            }
          ]
        ],
        [
          "Construção: implementação",
          "Feito",
          "Cadastro e lista de turmas, com testes automatizados em `tests/turmas` (branch `iteracao_oito`)",
          []
        ],
        [
          "Teste de aceite",
          "Feito",
          "Executado com o cliente na ata de 20/11, no fluxo integrado do MVP; resultado por critério ainda não registrado",
          [
            {
              "rotulo": "ata de 20/11",
              "url": "historico/organizacao_e_planejamento/atas_reunioes/cliente/ata_reuniao_20_11.md"
            }
          ]
        ]
      ],
      "andamento_data": "29/11/2026",
      "ficha_data": "29/11/2026",
      "origem_links": [],
      "ajustes": [],
      "decs": [
        "DEC03",
        "DEC24",
        "DEC33",
        "DEC34"
      ],
      "pens": [],
      "its": [
        "Iteração 8"
      ],
      "lacunas": []
    },
    "RF04": {
      "nome": "Editar turma",
      "estado": "Rascunho",
      "cp": "CP1: Gestão e acompanhamento de turmas",
      "ator": "(a detalhar)",
      "declaracao": "Deve ser possível à coordenação editar os dados de uma turma já cadastrada.",
      "entradas": "(a detalhar)",
      "pre": "(a detalhar)",
      "proc": "(a detalhar)",
      "saidas": "(a detalhar)",
      "origem": "",
      "pdf": false,
      "pendente": 0,
      "moscow": "2, Poderia ter",
      "entrega": "Pós-MVP",
      "criterios": [
        "Do backlog (10.1), a reescrever em Dado/Quando/Então: Os dados alterados da turma são salvos e exibidos atualizados na consulta. Os alunos já associados à turma são mantidos."
      ],
      "rns": [],
      "rnfs": [
        "RNF03",
        "RNF06",
        "RNF10",
        "RNF11"
      ],
      "andamento": [
        [
          "Detalhamento",
          "Pendente",
          "",
          []
        ],
        [
          "Design do usuário (protótipo)",
          "Pendente",
          "",
          []
        ],
        [
          "Construção: início",
          "Pendente",
          "",
          []
        ],
        [
          "Construção: implementação",
          "Pendente",
          "",
          []
        ],
        [
          "Teste de aceite",
          "Pendente",
          "",
          []
        ]
      ],
      "andamento_data": "",
      "ficha_data": "30/10/2026",
      "origem_links": [],
      "ajustes": [],
      "decs": [
        "DEC34"
      ],
      "pens": [],
      "its": [],
      "lacunas": []
    },
    "RF05": {
      "nome": "Inativar turma",
      "estado": "Rascunho",
      "cp": "CP1: Gestão e acompanhamento de turmas",
      "ator": "(a detalhar)",
      "declaracao": "Deve ser possível à coordenação inativar uma turma, preservando o histórico de alunos e frequências vinculados a ela, sem excluir os registros do sistema.",
      "entradas": "(a detalhar)",
      "pre": "(a detalhar)",
      "proc": "(a detalhar)",
      "saidas": "(a detalhar)",
      "origem": "DEC02: confirmação antes de ações críticas",
      "pdf": false,
      "pendente": 0,
      "moscow": "2, Poderia ter",
      "entrega": "Pós-MVP",
      "criterios": [
        "Do backlog (10.1), a reescrever em Dado/Quando/Então: Após a confirmação, a turma passa a constar como inativa. Os alunos e as frequências vinculados a ela continuam consultáveis, sem exclusão de registros."
      ],
      "rns": [],
      "rnfs": [
        "RNF03",
        "RNF10",
        "RNF11"
      ],
      "andamento": [
        [
          "Detalhamento",
          "Pendente",
          "",
          []
        ],
        [
          "Design do usuário (protótipo)",
          "Pendente",
          "",
          []
        ],
        [
          "Construção: início",
          "Pendente",
          "",
          []
        ],
        [
          "Construção: implementação",
          "Pendente",
          "",
          []
        ],
        [
          "Teste de aceite",
          "Pendente",
          "",
          []
        ]
      ],
      "andamento_data": "",
      "ficha_data": "14/11/2026",
      "origem_links": [
        {
          "rotulo": "DEC02",
          "url": "painel.md#DEC02"
        }
      ],
      "ajustes": [],
      "decs": [
        "DEC02",
        "DEC17",
        "DEC34"
      ],
      "pens": [],
      "its": [],
      "lacunas": []
    },
    "RF06": {
      "nome": "Associar aluno à turma",
      "estado": "Validado",
      "cp": "CP1: Gestão e acompanhamento de turmas",
      "ator": "Coordenação",
      "declaracao": "Deve ser possível associar um aluno a uma turma (modalidade, dias e horários).",
      "entradas": "Aluno; turma",
      "pre": "Aluno e turma cadastrados",
      "proc": "Vincula o aluno à turma escolhida.",
      "saidas": "Aluno vinculado à turma",
      "origem": "Protótipo aprovado pelo cliente em 10/11/2026; o retorno das demais pessoas do CECP também foi positivo\nRetirar o aluno da turma ou trocá-lo de turma é feito pela edição da ficha do aluno (RF22); a saída do projeto é a inativação (RF24). Ver DEC35",
      "pdf": false,
      "pendente": 0,
      "moscow": "3, Deveria ter",
      "entrega": "MVP",
      "criterios": [
        "1. Dados um aluno e uma turma existentes, quando a coordenação os associa, então o aluno aparece vinculado à turma.",
        "2. Dado o cadastro de um aluno, então é possível escolher a turma na própria ficha.",
        "3. Dada uma turma sem alunos, quando a coordenação seleciona um aluno já cadastrado, então ele passa a constar na turma."
      ],
      "rns": [
        "RN23",
        "RN22"
      ],
      "rnfs": [
        "RNF03",
        "RNF06",
        "RNF11"
      ],
      "andamento": [
        [
          "Detalhamento",
          "Feito",
          "Feito sem gravação nem ata; o resultado foi validado pelo protótipo aprovado em 10/11",
          []
        ],
        [
          "Design do usuário (protótipo)",
          "Feito",
          "Aprovado pelo representante do cliente na ata de 10/11",
          [
            {
              "rotulo": "ata de 10/11",
              "url": "historico/organizacao_e_planejamento/atas_reunioes/cliente/ata_reuniao_10_11.md"
            }
          ]
        ],
        [
          "Construção: início",
          "Feito",
          "Issue #51",
          [
            {
              "rotulo": "Issue #51",
              "url": "https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SigCecp/issues/51"
            }
          ]
        ],
        [
          "Construção: implementação",
          "Feito",
          "Concluída com o cadastro de alunos (RF21): a associação grava o aluno real na turma e mantém o histórico de turmas (PR #65). A parte da Iteração 8 dependia do RF21 (DEC33)",
          [
            {
              "rotulo": "PR #65",
              "url": "https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SigCecp/pull/65"
            },
            {
              "rotulo": "DEC33",
              "url": "painel.md#DEC33"
            }
          ]
        ],
        [
          "Teste de aceite",
          "Feito",
          "Executado com o cliente na ata de 20/11, no fluxo integrado do MVP; resultado por critério ainda não registrado",
          [
            {
              "rotulo": "ata de 20/11",
              "url": "historico/organizacao_e_planejamento/atas_reunioes/cliente/ata_reuniao_20_11.md"
            }
          ]
        ]
      ],
      "andamento_data": "29/11/2026",
      "ficha_data": "29/11/2026",
      "origem_links": [
        {
          "rotulo": "RF22",
          "url": "visao/escopo/requisitos/RF22.md"
        },
        {
          "rotulo": "RF24",
          "url": "visao/escopo/requisitos/RF24.md"
        },
        {
          "rotulo": "DEC35",
          "url": "painel.md#DEC35"
        }
      ],
      "ajustes": [],
      "decs": [
        "DEC03",
        "DEC17",
        "DEC24",
        "DEC33",
        "DEC35"
      ],
      "pens": [],
      "its": [
        "Iteração 8"
      ],
      "lacunas": []
    },
    "RF07": {
      "nome": "Consultar alunos de uma turma",
      "estado": "Validado",
      "cp": "CP1: Gestão e acompanhamento de turmas",
      "ator": "Coordenação",
      "declaracao": "Deve ser possível à coordenação consultar os alunos que fazem parte de uma turma específica.",
      "entradas": "Seleção da turma",
      "pre": "Turma cadastrada; coordenador autenticado",
      "proc": "Busca os alunos associados à turma e exibe a listagem; ao selecionar um aluno, abre a ficha (RF23)",
      "saidas": "Lista de alunos da turma (foto e nome completo)",
      "origem": "Protótipo aprovado pelo cliente em 10/11/2026; o retorno das demais pessoas do CECP também foi positivo",
      "pdf": false,
      "pendente": 0,
      "moscow": "4, Tem que ter",
      "entrega": "MVP",
      "criterios": [
        "1. Dada uma turma com alunos associados, quando a coordenação a seleciona, então o sistema lista os alunos da turma.",
        "2. Dada uma turma sem alunos, quando consultada, então o sistema informa que não há alunos associados."
      ],
      "rns": [
        "RN24"
      ],
      "rnfs": [
        "RNF01",
        "RNF06",
        "RNF11"
      ],
      "andamento": [
        [
          "Detalhamento",
          "Feito",
          "Feito sem gravação nem ata; o resultado foi validado pelo protótipo aprovado em 10/11",
          []
        ],
        [
          "Design do usuário (protótipo)",
          "Feito",
          "Aprovado pelo representante do cliente na ata de 10/11",
          [
            {
              "rotulo": "ata de 10/11",
              "url": "historico/organizacao_e_planejamento/atas_reunioes/cliente/ata_reuniao_10_11.md"
            }
          ]
        ],
        [
          "Construção: início",
          "Feito",
          "Issue #52",
          [
            {
              "rotulo": "Issue #52",
              "url": "https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SigCecp/issues/52"
            }
          ]
        ],
        [
          "Construção: implementação",
          "Feito",
          "Lista dos alunos da turma e aviso de turma sem alunos; até o cadastro de alunos (RF21) mostra alunos de exemplo",
          []
        ],
        [
          "Teste de aceite",
          "Feito",
          "Executado com o cliente na ata de 20/11, no fluxo integrado do MVP; resultado por critério ainda não registrado",
          [
            {
              "rotulo": "ata de 20/11",
              "url": "historico/organizacao_e_planejamento/atas_reunioes/cliente/ata_reuniao_20_11.md"
            }
          ]
        ]
      ],
      "andamento_data": "29/11/2026",
      "ficha_data": "29/11/2026",
      "origem_links": [],
      "ajustes": [],
      "decs": [
        "DEC03",
        "DEC23",
        "DEC29",
        "DEC33"
      ],
      "pens": [],
      "its": [
        "Iteração 8"
      ],
      "lacunas": []
    },
    "RF08": {
      "nome": "Registrar doação recebida",
      "estado": "Rascunho",
      "cp": "CP2: Registro de doações e prestação de contas",
      "ator": "(a detalhar)",
      "declaracao": "Deve ser possível à coordenação registrar uma doação ou recurso recebido, identificando o doador ou parceiro, o tipo de recurso e as informações correspondentes.",
      "entradas": "(a detalhar)",
      "pre": "(a detalhar)",
      "proc": "(a detalhar)",
      "saidas": "(a detalhar)",
      "origem": "",
      "pdf": false,
      "pendente": 0,
      "moscow": "1, Não precisa ter",
      "entrega": "Pós-MVP",
      "criterios": [
        "Do backlog (10.1), a reescrever em Dado/Quando/Então: A doação é salva com o doador ou parceiro, o tipo de recurso e as demais informações obrigatórias, e passa a constar no histórico de doações. Campo obrigatório vazio impede o registro."
      ],
      "rns": [],
      "rnfs": [
        "RNF03",
        "RNF10",
        "RNF11",
        "RNF13"
      ],
      "andamento": [
        [
          "Detalhamento",
          "Pendente",
          "",
          []
        ],
        [
          "Design do usuário (protótipo)",
          "Pendente",
          "",
          []
        ],
        [
          "Construção: início",
          "Pendente",
          "",
          []
        ],
        [
          "Construção: implementação",
          "Pendente",
          "",
          []
        ],
        [
          "Teste de aceite",
          "Pendente",
          "",
          []
        ]
      ],
      "andamento_data": "",
      "ficha_data": "30/10/2026",
      "origem_links": [],
      "ajustes": [],
      "decs": [],
      "pens": [],
      "its": [],
      "lacunas": []
    },
    "RF09": {
      "nome": "Editar doação recebida",
      "estado": "Rascunho",
      "cp": "CP2: Registro de doações e prestação de contas",
      "ator": "(a detalhar)",
      "declaracao": "Deve ser possível à coordenação editar uma doação ou recurso recebido, conseguindo mudar as dados informados.",
      "entradas": "(a detalhar)",
      "pre": "(a detalhar)",
      "proc": "(a detalhar)",
      "saidas": "(a detalhar)",
      "origem": "",
      "pdf": false,
      "pendente": 0,
      "moscow": "1, Não precisa ter",
      "entrega": "Pós-MVP",
      "criterios": [
        "Do backlog (10.1), a reescrever em Dado/Quando/Então: Os dados alterados da doação são salvos e exibidos atualizados no histórico. A edição é registrada em log com data e usuário responsável."
      ],
      "rns": [],
      "rnfs": [
        "RNF03",
        "RNF06",
        "RNF10",
        "RNF11",
        "RNF13"
      ],
      "andamento": [
        [
          "Detalhamento",
          "Pendente",
          "",
          []
        ],
        [
          "Design do usuário (protótipo)",
          "Pendente",
          "",
          []
        ],
        [
          "Construção: início",
          "Pendente",
          "",
          []
        ],
        [
          "Construção: implementação",
          "Pendente",
          "",
          []
        ],
        [
          "Teste de aceite",
          "Pendente",
          "",
          []
        ]
      ],
      "andamento_data": "",
      "ficha_data": "30/10/2026",
      "origem_links": [],
      "ajustes": [],
      "decs": [],
      "pens": [],
      "its": [],
      "lacunas": []
    },
    "RF10": {
      "nome": "Registrar documentos de prestação de contas",
      "estado": "Rascunho",
      "cp": "CP2: Registro de doações e prestação de contas",
      "ator": "(a detalhar)",
      "declaracao": "Deve ser possível à coordenação registrar documentos utilizados na prestação de contas, como orçamentos, notas fiscais e registros fotográficos ou audiovisuais, vinculando-os à respectiva doação ou recurso recebido.",
      "entradas": "(a detalhar)",
      "pre": "(a detalhar)",
      "proc": "(a detalhar)",
      "saidas": "(a detalhar)",
      "origem": "",
      "pdf": false,
      "pendente": 0,
      "moscow": "1, Não precisa ter",
      "entrega": "Pós-MVP",
      "criterios": [
        "Do backlog (10.1), a reescrever em Dado/Quando/Então: Cada documento (orçamento, nota fiscal, registro fotográfico ou audiovisual) só é salvo vinculado a uma doação ou recurso recebido. Após salvo, o documento pode ser aberto na consulta da doação."
      ],
      "rns": [],
      "rnfs": [
        "RNF03",
        "RNF10",
        "RNF11",
        "RNF13"
      ],
      "andamento": [
        [
          "Detalhamento",
          "Pendente",
          "",
          []
        ],
        [
          "Design do usuário (protótipo)",
          "Pendente",
          "",
          []
        ],
        [
          "Construção: início",
          "Pendente",
          "",
          []
        ],
        [
          "Construção: implementação",
          "Pendente",
          "",
          []
        ],
        [
          "Teste de aceite",
          "Pendente",
          "",
          []
        ]
      ],
      "andamento_data": "",
      "ficha_data": "30/10/2026",
      "origem_links": [],
      "ajustes": [],
      "decs": [],
      "pens": [],
      "its": [],
      "lacunas": []
    },
    "RF11": {
      "nome": "Editar documentos de prestação de contas",
      "estado": "Rascunho",
      "cp": "CP2: Registro de doações e prestação de contas",
      "ator": "(a detalhar)",
      "declaracao": "Deve ser possível à coordenação conseguir editar os documentos já informado ou anexado utilizados na prestação de contas.",
      "entradas": "(a detalhar)",
      "pre": "(a detalhar)",
      "proc": "(a detalhar)",
      "saidas": "(a detalhar)",
      "origem": "",
      "pdf": false,
      "pendente": 0,
      "moscow": "1, Não precisa ter",
      "entrega": "Pós-MVP",
      "criterios": [
        "Do backlog (10.1), a reescrever em Dado/Quando/Então: O documento já registrado pode ser substituído ou ter seus dados alterados, mantendo o vínculo com a doação ou recurso. A versão atualizada é exibida na consulta."
      ],
      "rns": [],
      "rnfs": [
        "RNF03",
        "RNF06",
        "RNF10",
        "RNF11",
        "RNF13"
      ],
      "andamento": [
        [
          "Detalhamento",
          "Pendente",
          "",
          []
        ],
        [
          "Design do usuário (protótipo)",
          "Pendente",
          "",
          []
        ],
        [
          "Construção: início",
          "Pendente",
          "",
          []
        ],
        [
          "Construção: implementação",
          "Pendente",
          "",
          []
        ],
        [
          "Teste de aceite",
          "Pendente",
          "",
          []
        ]
      ],
      "andamento_data": "",
      "ficha_data": "30/10/2026",
      "origem_links": [],
      "ajustes": [],
      "decs": [],
      "pens": [],
      "its": [],
      "lacunas": []
    },
    "RF12": {
      "nome": "Consultar doações e prestações de contas",
      "estado": "Rascunho",
      "cp": "CP2: Registro de doações e prestação de contas",
      "ator": "(a detalhar)",
      "declaracao": "Deve ser possível à coordenação consultar o histórico consolidado de doações e prestações de contas registradas em um determinado período.",
      "entradas": "(a detalhar)",
      "pre": "(a detalhar)",
      "proc": "(a detalhar)",
      "saidas": "(a detalhar)",
      "origem": "",
      "pdf": false,
      "pendente": 0,
      "moscow": "1, Não precisa ter",
      "entrega": "Pós-MVP",
      "criterios": [
        "Do backlog (10.1), a reescrever em Dado/Quando/Então: Ao informar um período, o sistema lista as doações registradas nele com os documentos de prestação de contas vinculados. Período sem registros exibe mensagem informativa."
      ],
      "rns": [],
      "rnfs": [
        "RNF06",
        "RNF11",
        "RNF13"
      ],
      "andamento": [
        [
          "Detalhamento",
          "Pendente",
          "",
          []
        ],
        [
          "Design do usuário (protótipo)",
          "Pendente",
          "",
          []
        ],
        [
          "Construção: início",
          "Pendente",
          "",
          []
        ],
        [
          "Construção: implementação",
          "Pendente",
          "",
          []
        ],
        [
          "Teste de aceite",
          "Pendente",
          "",
          []
        ]
      ],
      "andamento_data": "",
      "ficha_data": "30/10/2026",
      "origem_links": [],
      "ajustes": [],
      "decs": [],
      "pens": [],
      "its": [],
      "lacunas": []
    },
    "RF13": {
      "nome": "Publicar conteúdo institucional",
      "estado": "Validado",
      "cp": "CP3: Gestão de conteúdo institucional",
      "ator": "Coordenação",
      "declaracao": "Deve ser possível à coordenação publicar conteúdos institucionais, como informações da organização, fotos e vídeos, no módulo público.",
      "entradas": "Título (obrigatório); texto, imagens e vídeos (opcionais)",
      "pre": "Coordenador autenticado no sistema",
      "proc": "Valida a presença do título, armazena os anexos informados e grava a publicação como visível no módulo público",
      "saidas": "Conteúdo exibido no módulo público; mensagem de erro quando o título não for informado",
      "origem": "",
      "pdf": true,
      "pendente": 0,
      "moscow": "4, Tem que ter",
      "entrega": "MVP",
      "criterios": [
        "1. Dado um conteúdo com título, quando a coordenação publica, então ele passa a ser exibido no módulo público para qualquer visitante, sem login.",
        "2. Dado um conteúdo sem título, quando a coordenação tenta publicar, então o sistema bloqueia a publicação e informa que o título é obrigatório.",
        "3. Dado um conteúdo apenas com título e imagem, quando publicado, então o sistema o aceita sem exigir texto ou vídeo."
      ],
      "rns": [
        "RN25",
        "RN26",
        "RN27"
      ],
      "rnfs": [
        "RNF01",
        "RNF02",
        "RNF07",
        "RNF09"
      ],
      "andamento": [
        [
          "Detalhamento",
          "Feito",
          "Evidência do detalhamento",
          [
            {
              "rotulo": "Evidência do detalhamento",
              "url": "historico/detalhamento_iteracao5.md"
            }
          ]
        ],
        [
          "Design do usuário (protótipo)",
          "Feito",
          "Evidência design user; aprovado na ata de 30/10",
          [
            {
              "rotulo": "Evidência design user",
              "url": "historico/designUser_iteracao5.md"
            },
            {
              "rotulo": "ata de 30/10",
              "url": "historico/organizacao_e_planejamento/atas_reunioes/cliente/ata_reuniao_30_10.md"
            }
          ]
        ],
        [
          "Construção: início",
          "Feito",
          "Issue #39",
          [
            {
              "rotulo": "Issue #39",
              "url": "https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SigCecp/issues/39"
            }
          ]
        ],
        [
          "Construção: implementação",
          "Feito",
          "Testes automatizados em `tests/conteudo`; versão final integrada na `main` pelo PR #65 em 25/11/2026",
          []
        ],
        [
          "Teste de aceite",
          "Feito",
          "Executado com o cliente na ata de 10/11; resultado por critério ainda não registrado",
          [
            {
              "rotulo": "ata de 10/11",
              "url": "historico/organizacao_e_planejamento/atas_reunioes/cliente/ata_reuniao_10_11.md"
            }
          ]
        ]
      ],
      "andamento_data": "29/11/2026",
      "ficha_data": "29/11/2026",
      "origem_links": [],
      "ajustes": [],
      "decs": [
        "DEC03",
        "DEC06",
        "DEC07",
        "DEC13",
        "DEC22"
      ],
      "pens": [],
      "its": [
        "Iteração 5",
        "Iteração 6"
      ],
      "lacunas": []
    },
    "RF14": {
      "nome": "Editar conteúdo institucional",
      "estado": "Validado",
      "cp": "CP3: Gestão de conteúdo institucional",
      "ator": "Coordenação",
      "declaracao": "Deve ser possível à coordenação editar conteúdos institucionais já publicados, como informações da organização, fotos e vídeos, no módulo público.",
      "entradas": "Título, texto, imagens e vídeos (alterados, adicionados ou removidos)",
      "pre": "Coordenador autenticado; conteúdo institucional já publicado",
      "proc": "Carrega o conteúdo existente, permite alterar texto e substituir ou remover fotos e vídeos, valida o título e grava as alterações",
      "saidas": "Conteúdo atualizado exibido no módulo público",
      "origem": "",
      "pdf": true,
      "pendente": 0,
      "moscow": "3, Deveria ter",
      "entrega": "MVP",
      "criterios": [
        "1. Dado um conteúdo publicado, quando a coordenação altera o texto e salva, então a nova versão é exibida no módulo público.",
        "2. Dado um conteúdo com vídeo ou foto, quando a coordenação os remove ou substitui, então o módulo público exibe apenas a mídia atual.",
        "3. Dado que a coordenação apagou o título, quando tenta salvar, então o sistema bloqueia a gravação."
      ],
      "rns": [
        "RN25",
        "RN26",
        "RN28"
      ],
      "rnfs": [
        "RNF01",
        "RNF02",
        "RNF07",
        "RNF09",
        "RNF10"
      ],
      "andamento": [
        [
          "Detalhamento",
          "Feito",
          "Evidência do detalhamento",
          [
            {
              "rotulo": "Evidência do detalhamento",
              "url": "historico/detalhamento_iteracao5.md"
            }
          ]
        ],
        [
          "Design do usuário (protótipo)",
          "Feito",
          "Evidência design user; aprovado na ata de 30/10",
          [
            {
              "rotulo": "Evidência design user",
              "url": "historico/designUser_iteracao5.md"
            },
            {
              "rotulo": "ata de 30/10",
              "url": "historico/organizacao_e_planejamento/atas_reunioes/cliente/ata_reuniao_30_10.md"
            }
          ]
        ],
        [
          "Construção: início",
          "Feito",
          "Issue #40",
          [
            {
              "rotulo": "Issue #40",
              "url": "https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SigCecp/issues/40"
            }
          ]
        ],
        [
          "Construção: implementação",
          "Feito",
          "Testes automatizados em `tests/conteudo`; versão final integrada na `main` pelo PR #65 em 25/11/2026",
          []
        ],
        [
          "Teste de aceite",
          "Feito",
          "Executado com o cliente na ata de 10/11; resultado por critério ainda não registrado",
          [
            {
              "rotulo": "ata de 10/11",
              "url": "historico/organizacao_e_planejamento/atas_reunioes/cliente/ata_reuniao_10_11.md"
            }
          ]
        ]
      ],
      "andamento_data": "29/11/2026",
      "ficha_data": "29/11/2026",
      "origem_links": [],
      "ajustes": [],
      "decs": [
        "DEC03",
        "DEC06",
        "DEC07",
        "DEC08",
        "DEC13",
        "DEC22"
      ],
      "pens": [],
      "its": [
        "Iteração 5",
        "Iteração 6"
      ],
      "lacunas": []
    },
    "RF15": {
      "nome": "Consultar conteúdo institucional",
      "estado": "Validado",
      "cp": "CP3: Gestão de conteúdo institucional",
      "ator": "Visitante (qualquer pessoa)",
      "declaracao": "Deve ser possível a qualquer visitante consultar as informações institucionais publicadas, sem necessidade de autenticação.",
      "entradas": "Acesso ao módulo público",
      "pre": "Existir ao menos um conteúdo institucional publicado",
      "proc": "Recupera os conteúdos publicados e os exibe com título, texto, fotos e vídeos",
      "saidas": "Lista e visualização dos conteúdos institucionais; mensagem informativa quando não houver conteúdo publicado",
      "origem": "Imagem expansível ao clicar, pedida pelo cliente no teste de 10/11/2026",
      "pdf": true,
      "pendente": 0,
      "moscow": "4, Tem que ter",
      "entrega": "MVP",
      "criterios": [
        "1. Dado um visitante não autenticado, quando acessa o módulo público, então visualiza os conteúdos institucionais publicados.",
        "2. Dado um conteúdo removido pela coordenação, quando o visitante consulta, então ele não aparece.",
        "3. Dada uma imagem exibida, quando o visitante clica nela, então ela é mostrada ampliada (pedido do cliente em 10/11)."
      ],
      "rns": [
        "RN29"
      ],
      "rnfs": [
        "RNF02",
        "RNF07",
        "RNF09"
      ],
      "andamento": [
        [
          "Detalhamento",
          "Feito",
          "Evidência do detalhamento",
          [
            {
              "rotulo": "Evidência do detalhamento",
              "url": "historico/detalhamento_iteracao5.md"
            }
          ]
        ],
        [
          "Design do usuário (protótipo)",
          "Feito",
          "Evidência design user; aprovado na ata de 30/10",
          [
            {
              "rotulo": "Evidência design user",
              "url": "historico/designUser_iteracao5.md"
            },
            {
              "rotulo": "ata de 30/10",
              "url": "historico/organizacao_e_planejamento/atas_reunioes/cliente/ata_reuniao_30_10.md"
            }
          ]
        ],
        [
          "Construção: início",
          "Feito",
          "Issue #41",
          [
            {
              "rotulo": "Issue #41",
              "url": "https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SigCecp/issues/41"
            }
          ]
        ],
        [
          "Construção: implementação",
          "Feito",
          "Testes automatizados em `tests/conteudo`; versão final integrada na `main` pelo PR #65 em 25/11/2026",
          []
        ],
        [
          "Teste de aceite",
          "Feito",
          "Executado com o cliente na ata de 10/11; resultado por critério ainda não registrado",
          [
            {
              "rotulo": "ata de 10/11",
              "url": "historico/organizacao_e_planejamento/atas_reunioes/cliente/ata_reuniao_10_11.md"
            }
          ]
        ]
      ],
      "andamento_data": "29/11/2026",
      "ficha_data": "29/11/2026",
      "origem_links": [],
      "ajustes": [
        {
          "ajuste": "imagem ampliada ao clicar, critério 3",
          "etapas": [
            [
              "Pedido",
              "Feito",
              "Pedido pelo cliente no teste de 10/11/2026 (ata de 10/11)",
              [
                {
                  "rotulo": "ata de 10/11",
                  "url": "historico/organizacao_e_planejamento/atas_reunioes/cliente/ata_reuniao_10_11.md"
                }
              ]
            ],
            [
              "Refeito",
              "Feito",
              "Construído em 15/11/2026: a imagem do detalhe do conteúdo abre em tela cheia",
              []
            ],
            [
              "Reaprovado",
              "Feito",
              "Aprovado pelo cliente na ata de 20/11",
              [
                {
                  "rotulo": "ata de 20/11",
                  "url": "historico/organizacao_e_planejamento/atas_reunioes/cliente/ata_reuniao_20_11.md"
                }
              ]
            ]
          ]
        }
      ],
      "decs": [
        "DEC03",
        "DEC07",
        "DEC13",
        "DEC22"
      ],
      "pens": [],
      "its": [
        "Iteração 5",
        "Iteração 6"
      ],
      "lacunas": []
    },
    "RF16": {
      "nome": "Remover conteúdo institucional",
      "estado": "Validado",
      "cp": "CP3: Gestão de conteúdo institucional",
      "ator": "Coordenação",
      "declaracao": "Deve ser possível à coordenação remover um conteúdo institucional publicado.",
      "entradas": "Identificação do conteúdo a ser removido; confirmação da remoção",
      "pre": "Coordenador autenticado; conteúdo institucional existente",
      "proc": "Solicita confirmação, exclui o conteúdo e seus anexos do sistema",
      "saidas": "Confirmação da remoção; conteúdo deixa de ser exibido a qualquer usuário",
      "origem": "DEC02: confirmação antes de ações críticas",
      "pdf": true,
      "pendente": 0,
      "moscow": "4, Tem que ter",
      "entrega": "MVP",
      "criterios": [
        "1. Dado um conteúdo publicado, quando a coordenação confirma a remoção, então ele deixa de ser exibido no módulo público e na área da coordenação.",
        "2. Dado um usuário sem perfil de coordenação, quando tenta remover, então o sistema nega a operação."
      ],
      "rns": [
        "RN26",
        "RN30"
      ],
      "rnfs": [
        "RNF02",
        "RNF07",
        "RNF09",
        "RNF10"
      ],
      "andamento": [
        [
          "Detalhamento",
          "Feito",
          "Evidência do detalhamento",
          [
            {
              "rotulo": "Evidência do detalhamento",
              "url": "historico/detalhamento_iteracao5.md"
            }
          ]
        ],
        [
          "Design do usuário (protótipo)",
          "Feito",
          "Evidência design user; aprovado na ata de 30/10",
          [
            {
              "rotulo": "Evidência design user",
              "url": "historico/designUser_iteracao5.md"
            },
            {
              "rotulo": "ata de 30/10",
              "url": "historico/organizacao_e_planejamento/atas_reunioes/cliente/ata_reuniao_30_10.md"
            }
          ]
        ],
        [
          "Construção: início",
          "Feito",
          "Issue #42",
          [
            {
              "rotulo": "Issue #42",
              "url": "https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SigCecp/issues/42"
            }
          ]
        ],
        [
          "Construção: implementação",
          "Feito",
          "Testes automatizados em `tests/conteudo`; versão final integrada na `main` pelo PR #65 em 25/11/2026",
          []
        ],
        [
          "Teste de aceite",
          "Feito",
          "Executado com o cliente na ata de 10/11; resultado por critério ainda não registrado",
          [
            {
              "rotulo": "ata de 10/11",
              "url": "historico/organizacao_e_planejamento/atas_reunioes/cliente/ata_reuniao_10_11.md"
            }
          ]
        ]
      ],
      "andamento_data": "29/11/2026",
      "ficha_data": "29/11/2026",
      "origem_links": [
        {
          "rotulo": "DEC02",
          "url": "painel.md#DEC02"
        }
      ],
      "ajustes": [],
      "decs": [
        "DEC02",
        "DEC03",
        "DEC07",
        "DEC08",
        "DEC13",
        "DEC17",
        "DEC22"
      ],
      "pens": [],
      "its": [
        "Iteração 5",
        "Iteração 6"
      ],
      "lacunas": []
    },
    "RF17": {
      "nome": "Publicar evento",
      "estado": "Validado",
      "cp": "CP3: Gestão de conteúdo institucional",
      "ator": "Coordenação",
      "declaracao": "Deve ser possível à coordenação publicar um evento ou campeonato, informando: nome do evento ou competição, data, local, horário e descrição.",
      "entradas": "Obrigatórias: título, nome do evento/competição, data, horário (início e término), local, descrição, informação sobre alimentação (haverá ou não), informação sobre pesagem (haverá ou não, quando aplicável), informações de pagamento (se é cobrado, valor, data limite e meio de pagamento, como PIX). Opcionais: subtítulo, vídeo e imagens",
      "pre": "Coordenador autenticado",
      "proc": "Valida todos os campos obrigatórios, grava o evento, define seu estado conforme a data e o torna visível no módulo público",
      "saidas": "Evento exibido no módulo público; mensagem indicando os campos pendentes quando a validação falhar",
      "origem": "",
      "pdf": true,
      "pendente": 0,
      "moscow": "3, Deveria ter",
      "entrega": "MVP",
      "criterios": [
        "1. Dado um evento com todos os campos obrigatórios, quando a coordenação publica, então ele aparece no módulo público.",
        "2. Dado um evento com qualquer campo obrigatório vazio, quando a coordenação tenta publicar, então o sistema bloqueia a publicação e indica o que falta.",
        "3. Dado um evento sem vídeo, quando publicado, então o sistema o aceita normalmente.",
        "4. Dado o formulário com algum campo obrigatório vazio, então o botão de publicar fica desabilitado.",
        "5. Dado um evento gratuito, então as informações de pagamento não são exibidas."
      ],
      "rns": [
        "RN26",
        "RN31",
        "RN32",
        "RN33"
      ],
      "rnfs": [
        "RNF01",
        "RNF02",
        "RNF07",
        "RNF09"
      ],
      "andamento": [
        [
          "Detalhamento",
          "Feito",
          "Evidência do detalhamento",
          [
            {
              "rotulo": "Evidência do detalhamento",
              "url": "historico/detalhamento_iteracao5.md"
            }
          ]
        ],
        [
          "Design do usuário (protótipo)",
          "Feito",
          "Evidência design user; aprovado na ata de 30/10",
          [
            {
              "rotulo": "Evidência design user",
              "url": "historico/designUser_iteracao5.md"
            },
            {
              "rotulo": "ata de 30/10",
              "url": "historico/organizacao_e_planejamento/atas_reunioes/cliente/ata_reuniao_30_10.md"
            }
          ]
        ],
        [
          "Construção: início",
          "Feito",
          "Issue #43",
          [
            {
              "rotulo": "Issue #43",
              "url": "https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SigCecp/issues/43"
            }
          ]
        ],
        [
          "Construção: implementação",
          "Feito",
          "Ajuste em 15/11/2026: depois de publicar, a coordenação volta à lista de eventos da coordenação, em vez do módulo público; testes automatizados em `tests/eventos`; versão final integrada na `main` pelo PR #65 em 25/11/2026",
          []
        ],
        [
          "Teste de aceite",
          "Feito",
          "Executado com o cliente na ata de 10/11; resultado por critério ainda não registrado",
          [
            {
              "rotulo": "ata de 10/11",
              "url": "historico/organizacao_e_planejamento/atas_reunioes/cliente/ata_reuniao_10_11.md"
            }
          ]
        ]
      ],
      "andamento_data": "29/11/2026",
      "ficha_data": "29/11/2026",
      "origem_links": [],
      "ajustes": [],
      "decs": [
        "DEC03",
        "DEC07",
        "DEC13",
        "DEC22",
        "DEC27"
      ],
      "pens": [],
      "its": [
        "Iteração 5",
        "Iteração 6"
      ],
      "lacunas": []
    },
    "RF18": {
      "nome": "Editar evento",
      "estado": "Validado",
      "cp": "CP3: Gestão de conteúdo institucional",
      "ator": "Coordenação",
      "declaracao": "Deve ser possível à coordenação editar os dados de um evento ou campeonato já publicado.",
      "entradas": "Qualquer dado do evento (data, horário, local, descrição, informações de pagamento, mídias etc.)",
      "pre": "Coordenador autenticado; evento já publicado",
      "proc": "Carrega os dados atuais, aplica as alterações, revalida os campos obrigatórios e grava",
      "saidas": "Evento atualizado exibido no módulo público",
      "origem": "",
      "pdf": true,
      "pendente": 0,
      "moscow": "3, Deveria ter",
      "entrega": "MVP",
      "criterios": [
        "1. Dado um evento com data incorreta, quando a coordenação corrige e salva, então a nova data é exibida no módulo público.",
        "2. Dado que a coordenação esvaziou um campo obrigatório, quando tenta salvar, então o sistema bloqueia a gravação.",
        "3. Dado um evento sem subtítulo, quando a coordenação salva, então a gravação é aceita, porque o subtítulo é opcional (DEC27).",
        "4. Dado o formulário com algum campo obrigatório vazio, então o botão de salvar fica desabilitado."
      ],
      "rns": [
        "RN26",
        "RN31",
        "RN34"
      ],
      "rnfs": [
        "RNF01",
        "RNF02",
        "RNF07",
        "RNF09",
        "RNF10"
      ],
      "andamento": [
        [
          "Detalhamento",
          "Feito",
          "Evidência do detalhamento",
          [
            {
              "rotulo": "Evidência do detalhamento",
              "url": "historico/detalhamento_iteracao5.md"
            }
          ]
        ],
        [
          "Design do usuário (protótipo)",
          "Feito",
          "Evidência design user; aprovado na ata de 30/10",
          [
            {
              "rotulo": "Evidência design user",
              "url": "historico/designUser_iteracao5.md"
            },
            {
              "rotulo": "ata de 30/10",
              "url": "historico/organizacao_e_planejamento/atas_reunioes/cliente/ata_reuniao_30_10.md"
            }
          ]
        ],
        [
          "Construção: início",
          "Feito",
          "Issue #44",
          [
            {
              "rotulo": "Issue #44",
              "url": "https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SigCecp/issues/44"
            }
          ]
        ],
        [
          "Construção: implementação",
          "Feito",
          "Correção em 15/11/2026: a edição com nova imagem ou vídeo era recusada (o formulário não enviava os arquivos); depois de salvar, a coordenação volta à lista de eventos da coordenação; testes automatizados em `tests/eventos`; versão final integrada na `main` pelo PR #65 em 25/11/2026",
          []
        ],
        [
          "Teste de aceite",
          "Feito",
          "Executado com o cliente na ata de 10/11; resultado por critério ainda não registrado",
          [
            {
              "rotulo": "ata de 10/11",
              "url": "historico/organizacao_e_planejamento/atas_reunioes/cliente/ata_reuniao_10_11.md"
            }
          ]
        ]
      ],
      "andamento_data": "29/11/2026",
      "ficha_data": "29/11/2026",
      "origem_links": [],
      "ajustes": [],
      "decs": [
        "DEC03",
        "DEC07",
        "DEC08",
        "DEC13",
        "DEC22",
        "DEC27"
      ],
      "pens": [],
      "its": [
        "Iteração 5",
        "Iteração 6"
      ],
      "lacunas": []
    },
    "RF19": {
      "nome": "Remover evento",
      "estado": "Validado",
      "cp": "CP3: Gestão de conteúdo institucional",
      "ator": "Coordenação",
      "declaracao": "Deve ser possível à coordenação remover um evento ou campeonato.",
      "entradas": "Identificação do evento; confirmação da remoção",
      "pre": "Coordenador autenticado; evento existente",
      "proc": "Solicita confirmação e exclui o evento e seus anexos",
      "saidas": "Confirmação da remoção; evento deixa de ser exibido",
      "origem": "DEC02: confirmação antes de ações críticas",
      "pdf": true,
      "pendente": 0,
      "moscow": "3, Deveria ter",
      "entrega": "MVP",
      "criterios": [
        "1. Dado um evento publicado, quando a coordenação confirma a remoção, então ele deixa de aparecer em qualquer listagem.",
        "2. Dado um usuário sem perfil de coordenação, quando tenta remover, então o sistema nega a operação."
      ],
      "rns": [
        "RN26",
        "RN30"
      ],
      "rnfs": [
        "RNF02",
        "RNF07",
        "RNF09",
        "RNF10"
      ],
      "andamento": [
        [
          "Detalhamento",
          "Feito",
          "Evidência do detalhamento",
          [
            {
              "rotulo": "Evidência do detalhamento",
              "url": "historico/detalhamento_iteracao5.md"
            }
          ]
        ],
        [
          "Design do usuário (protótipo)",
          "Feito",
          "Evidência design user; aprovado na ata de 30/10",
          [
            {
              "rotulo": "Evidência design user",
              "url": "historico/designUser_iteracao5.md"
            },
            {
              "rotulo": "ata de 30/10",
              "url": "historico/organizacao_e_planejamento/atas_reunioes/cliente/ata_reuniao_30_10.md"
            }
          ]
        ],
        [
          "Construção: início",
          "Feito",
          "Issue #45",
          [
            {
              "rotulo": "Issue #45",
              "url": "https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SigCecp/issues/45"
            }
          ]
        ],
        [
          "Construção: implementação",
          "Feito",
          "Testes automatizados em `tests/eventos`; versão final integrada na `main` pelo PR #65 em 25/11/2026",
          []
        ],
        [
          "Teste de aceite",
          "Feito",
          "Executado com o cliente na ata de 10/11; resultado por critério ainda não registrado",
          [
            {
              "rotulo": "ata de 10/11",
              "url": "historico/organizacao_e_planejamento/atas_reunioes/cliente/ata_reuniao_10_11.md"
            }
          ]
        ]
      ],
      "andamento_data": "29/11/2026",
      "ficha_data": "29/11/2026",
      "origem_links": [
        {
          "rotulo": "DEC02",
          "url": "painel.md#DEC02"
        }
      ],
      "ajustes": [],
      "decs": [
        "DEC02",
        "DEC03",
        "DEC07",
        "DEC08",
        "DEC13",
        "DEC17",
        "DEC22"
      ],
      "pens": [],
      "its": [
        "Iteração 5",
        "Iteração 6"
      ],
      "lacunas": []
    },
    "RF20": {
      "nome": "Consultar eventos",
      "estado": "Validado",
      "cp": "CP3: Gestão de conteúdo institucional",
      "ator": "Visitante (consulta pública, sem login) e coordenação (acesso às ações de editar e remover)",
      "declaracao": "Deve ser possível consultar os eventos ou campeonatos já publicados, em uma listagem que indique o estado de cada um.",
      "entradas": "Acesso à listagem de eventos",
      "pre": "Existir ao menos um evento publicado. Não exige autenticação para visitantes",
      "proc": "Recupera os eventos, calcula o estado de cada um e os exibe em lista; a coordenação acessa também as opções de editar e remover",
      "saidas": "Lista com título, data, local e estado (Em breve, Em andamento, Encerrado); detalhes completos ao selecionar um evento",
      "origem": "Imagem expansível ao clicar, pedida pelo cliente no teste de 10/11/2026",
      "pdf": true,
      "pendente": 0,
      "moscow": "3, Deveria ter",
      "entrega": "MVP",
      "criterios": [
        "1. Dado um visitante, quando acessa a listagem, então vê eventos futuros, em andamento e encerrados, cada um com seu estado.",
        "2. Dado um evento cuja data já passou, quando listado, então aparece como Encerrado.",
        "3. Dado um coordenador autenticado, quando consulta um evento, então tem acesso às ações de editar e remover.",
        "4. Dada uma imagem exibida, quando o visitante clica nela, então ela é mostrada ampliada (pedido do cliente em 10/11)."
      ],
      "rns": [
        "RN33"
      ],
      "rnfs": [
        "RNF02",
        "RNF07",
        "RNF09"
      ],
      "andamento": [
        [
          "Detalhamento",
          "Feito",
          "Evidência do detalhamento",
          [
            {
              "rotulo": "Evidência do detalhamento",
              "url": "historico/detalhamento_iteracao5.md"
            }
          ]
        ],
        [
          "Design do usuário (protótipo)",
          "Feito",
          "Evidência design user; aprovado na ata de 30/10",
          [
            {
              "rotulo": "Evidência design user",
              "url": "historico/designUser_iteracao5.md"
            },
            {
              "rotulo": "ata de 30/10",
              "url": "historico/organizacao_e_planejamento/atas_reunioes/cliente/ata_reuniao_30_10.md"
            }
          ]
        ],
        [
          "Construção: início",
          "Feito",
          "Issue #46",
          [
            {
              "rotulo": "Issue #46",
              "url": "https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SigCecp/issues/46"
            }
          ]
        ],
        [
          "Construção: implementação",
          "Feito",
          "Testes automatizados em `tests/eventos`; versão final integrada na `main` pelo PR #65 em 25/11/2026",
          []
        ],
        [
          "Teste de aceite",
          "Feito",
          "Executado com o cliente na ata de 10/11; resultado por critério ainda não registrado",
          [
            {
              "rotulo": "ata de 10/11",
              "url": "historico/organizacao_e_planejamento/atas_reunioes/cliente/ata_reuniao_10_11.md"
            }
          ]
        ]
      ],
      "andamento_data": "29/11/2026",
      "ficha_data": "29/11/2026",
      "origem_links": [],
      "ajustes": [
        {
          "ajuste": "imagem ampliada ao clicar, critério 4",
          "etapas": [
            [
              "Pedido",
              "Feito",
              "Pedido pelo cliente no teste de 10/11/2026 (ata de 10/11)",
              [
                {
                  "rotulo": "ata de 10/11",
                  "url": "historico/organizacao_e_planejamento/atas_reunioes/cliente/ata_reuniao_10_11.md"
                }
              ]
            ],
            [
              "Refeito",
              "Feito",
              "Construído em 15/11/2026: a imagem do detalhe do evento abre em tela cheia",
              []
            ],
            [
              "Reaprovado",
              "Feito",
              "Aprovado pelo cliente na ata de 20/11",
              [
                {
                  "rotulo": "ata de 20/11",
                  "url": "historico/organizacao_e_planejamento/atas_reunioes/cliente/ata_reuniao_20_11.md"
                }
              ]
            ]
          ]
        }
      ],
      "decs": [
        "DEC03",
        "DEC07",
        "DEC13",
        "DEC22"
      ],
      "pens": [],
      "its": [
        "Iteração 5",
        "Iteração 6"
      ],
      "lacunas": []
    },
    "RF21": {
      "nome": "Cadastrar aluno",
      "estado": "Validado",
      "cp": "CP4: Cadastro e histórico de alunos",
      "ator": "Coordenação",
      "declaracao": "Deve ser possível à coordenação cadastrar um novo aluno, registrando seus dados cadastrais e a documentação exigida pelo CECP, por uma ficha de inscrição digital que substitui a ficha de papel.",
      "entradas": "Obrigatórios: nome completo; data de início; documento de identificação; nome da mãe; telefone da mãe; celular; tipo de escola; informação se há problema de saúde (sim/não); questionário de liberação respondido por completo; aceite do termo único (responsabilidade, uso de imagem e política de dados); graduação; modalidade, dias e horário.\nOpcionais: telefone do pai; telefone de emergência; nome da escola; foto do aluno; foto 3x4; atestado para prática de esporte; comprovante de residência; certificado de graduação; laudo.",
      "pre": "Coordenador autenticado; turma cadastrada (RN22)",
      "proc": "Valida os campos obrigatórios, grava o aluno e seus anexos e o associa à turma",
      "saidas": "Aluno cadastrado; mensagem de erro indicando os campos obrigatórios ausentes",
      "origem": "Protótipo aprovado pelo cliente em 10/11/2026; o retorno das demais pessoas do CECP também foi positivo",
      "pdf": false,
      "pendente": 0,
      "moscow": "4, Tem que ter",
      "entrega": "MVP",
      "criterios": [
        "1. Dado o preenchimento de todos os obrigatórios, quando a coordenação salva, então o aluno é cadastrado.",
        "2. Dado um campo obrigatório vazio, quando tenta salvar, então o sistema bloqueia e indica o campo.",
        "3. Dado o questionário incompleto, então o sistema não libera o cadastro.",
        "4. Dado problema de saúde = sim, então o sistema exibe descrição e anexo de laudos, sem exigir o laudo na hora.",
        "5. Dado um aluno sem laudo, certificado, foto 3x4 ou atestado, quando salva, então o cadastro é aceito."
      ],
      "rns": [
        "RN35",
        "RN36",
        "RN37",
        "RN38",
        "RN39",
        "RN08",
        "RN40"
      ],
      "rnfs": [
        "RNF01",
        "RNF03",
        "RNF11",
        "RNF12",
        "RNF13"
      ],
      "andamento": [
        [
          "Detalhamento",
          "Feito",
          "Feito sem gravação nem ata; o resultado foi validado pelo protótipo aprovado em 10/11",
          []
        ],
        [
          "Design do usuário (protótipo)",
          "Feito",
          "Aprovado pelo representante do cliente na ata de 10/11",
          [
            {
              "rotulo": "ata de 10/11",
              "url": "historico/organizacao_e_planejamento/atas_reunioes/cliente/ata_reuniao_10_11.md"
            }
          ]
        ],
        [
          "Construção: início",
          "Feito",
          "Issue #53",
          [
            {
              "rotulo": "Issue #53",
              "url": "https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SigCecp/issues/53"
            }
          ]
        ],
        [
          "Construção: implementação",
          "Feito",
          "Construído antes da validação de 20/11/2026, com testes automatizados em `tests/alunos`; integrado na `main` pelo PR #65 em 25/11/2026",
          [
            {
              "rotulo": "PR #65",
              "url": "https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SigCecp/pull/65"
            }
          ]
        ],
        [
          "Teste de aceite",
          "Feito",
          "Executado com o cliente na ata de 20/11, no fluxo integrado do MVP; resultado por critério ainda não registrado",
          [
            {
              "rotulo": "ata de 20/11",
              "url": "historico/organizacao_e_planejamento/atas_reunioes/cliente/ata_reuniao_20_11.md"
            }
          ]
        ]
      ],
      "andamento_data": "29/11/2026",
      "ficha_data": "29/11/2026",
      "origem_links": [],
      "ajustes": [],
      "decs": [
        "DEC03",
        "DEC18",
        "DEC25",
        "DEC32",
        "DEC33",
        "DEC36"
      ],
      "pens": [],
      "its": [
        "Iteração 10"
      ],
      "lacunas": []
    },
    "RF22": {
      "nome": "Editar aluno",
      "estado": "Validado",
      "cp": "CP4: Cadastro e histórico de alunos",
      "ator": "Coordenação",
      "declaracao": "Deve ser possível à coordenação editar os dados do aluno e acrescentar documentos posteriormente.",
      "entradas": "Qualquer campo da ficha; anexos (imagens digitalizadas, textos)",
      "pre": "Aluno cadastrado; coordenador autenticado",
      "proc": "Valida e atualiza os dados e armazena os novos anexos",
      "saidas": "Ficha atualizada; mensagem de erro se um campo obrigatório for esvaziado",
      "origem": "Protótipo aprovado pelo cliente em 10/11/2026; o retorno das demais pessoas do CECP também foi positivo\nCritério 3 incluído pela DEC35: a retirada ou troca de turma é feita na ficha; confirmado com a coordenação em 20/11/2026 (ata de 20/11)\nDEC36: a foto 3x4 deixou de ser pedida à parte, porque duplicava a foto do aluno",
      "pdf": false,
      "pendente": 0,
      "moscow": "4, Tem que ter",
      "entrega": "MVP",
      "criterios": [
        "1. Dado um aluno sem laudo, quando a coordenação anexa o laudo, então ele passa a constar na ficha.",
        "2. Dada a edição de um campo obrigatório para vazio, quando tenta salvar, então o sistema bloqueia.",
        "3. Dado um aluno associado a uma turma, quando a coordenação troca ou retira a turma na ficha, então o aluno deixa de constar na turma anterior e o histórico da associação é preservado."
      ],
      "rns": [
        "RN41",
        "RN42",
        "RN43"
      ],
      "rnfs": [
        "RNF03",
        "RNF06",
        "RNF10",
        "RNF11",
        "RNF12",
        "RNF13"
      ],
      "andamento": [
        [
          "Detalhamento",
          "Feito",
          "Feito sem gravação nem ata; o resultado foi validado pelo protótipo aprovado em 10/11",
          []
        ],
        [
          "Design do usuário (protótipo)",
          "Feito",
          "Aprovado pelo representante do cliente na ata de 10/11",
          [
            {
              "rotulo": "ata de 10/11",
              "url": "historico/organizacao_e_planejamento/atas_reunioes/cliente/ata_reuniao_10_11.md"
            }
          ]
        ],
        [
          "Construção: início",
          "Feito",
          "Issue #54",
          [
            {
              "rotulo": "Issue #54",
              "url": "https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SigCecp/issues/54"
            }
          ]
        ],
        [
          "Construção: implementação",
          "Feito",
          "Construído antes da validação de 20/11/2026, com testes automatizados em `tests/alunos`; integrado na `main` pelo PR #65 em 25/11/2026",
          [
            {
              "rotulo": "PR #65",
              "url": "https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SigCecp/pull/65"
            }
          ]
        ],
        [
          "Teste de aceite",
          "Feito",
          "Executado com o cliente na ata de 20/11, no fluxo integrado do MVP; resultado por critério ainda não registrado",
          [
            {
              "rotulo": "ata de 20/11",
              "url": "historico/organizacao_e_planejamento/atas_reunioes/cliente/ata_reuniao_20_11.md"
            }
          ]
        ]
      ],
      "andamento_data": "29/11/2026",
      "ficha_data": "29/11/2026",
      "origem_links": [
        {
          "rotulo": "DEC35",
          "url": "painel.md#DEC35"
        },
        {
          "rotulo": "ata de 20/11",
          "url": "historico/organizacao_e_planejamento/atas_reunioes/cliente/ata_reuniao_20_11.md"
        },
        {
          "rotulo": "DEC36",
          "url": "painel.md#DEC36"
        }
      ],
      "ajustes": [],
      "decs": [
        "DEC03",
        "DEC35",
        "DEC36"
      ],
      "pens": [],
      "its": [
        "Iteração 10"
      ],
      "lacunas": []
    },
    "RF23": {
      "nome": "Consultar ficha do aluno",
      "estado": "Validado",
      "cp": "CP4: Cadastro e histórico de alunos",
      "ator": "Coordenação",
      "declaracao": "Deve ser possível à coordenação consultar a ficha de um aluno, incluindo seus dados cadastrais e histórico de participação em turmas.",
      "entradas": "Seleção do aluno na listagem",
      "pre": "Coordenador autenticado",
      "proc": "Exibe a listagem (foto e nome completo) e, ao selecionar o aluno, o perfil com dados cadastrais, anexos e histórico de turmas",
      "saidas": "Ficha exibida; documentos baixáveis; pendências visíveis; contagem de alunos ativos e inativos",
      "origem": "Protótipo aprovado pelo cliente em 10/11/2026; o retorno das demais pessoas do CECP também foi positivo",
      "pdf": false,
      "pendente": 0,
      "moscow": "4, Tem que ter",
      "entrega": "MVP",
      "criterios": [
        "1. Dado um aluno, quando selecionado, então a ficha exibe dados cadastrais, anexos e histórico de participação em turmas.",
        "2. Dado um documento anexado, então a coordenação consegue baixá-lo.",
        "3. Dado um documento ausente, então a ficha deixa visível a pendência.",
        "4. Dada uma ficha aberta, então ela pode ser impressa."
      ],
      "rns": [
        "RN44",
        "RN45",
        "RN46"
      ],
      "rnfs": [
        "RNF01",
        "RNF06",
        "RNF11",
        "RNF13"
      ],
      "andamento": [
        [
          "Detalhamento",
          "Feito",
          "Feito sem gravação nem ata; o resultado foi validado pelo protótipo aprovado em 10/11",
          []
        ],
        [
          "Design do usuário (protótipo)",
          "Feito",
          "Aprovado pelo representante do cliente na ata de 10/11",
          [
            {
              "rotulo": "ata de 10/11",
              "url": "historico/organizacao_e_planejamento/atas_reunioes/cliente/ata_reuniao_10_11.md"
            }
          ]
        ],
        [
          "Construção: início",
          "Feito",
          "Issue #55",
          [
            {
              "rotulo": "Issue #55",
              "url": "https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SigCecp/issues/55"
            }
          ]
        ],
        [
          "Construção: implementação",
          "Feito",
          "Construído antes da validação de 20/11/2026, com testes automatizados em `tests/alunos`; integrado na `main` pelo PR #65 em 25/11/2026",
          [
            {
              "rotulo": "PR #65",
              "url": "https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SigCecp/pull/65"
            }
          ]
        ],
        [
          "Teste de aceite",
          "Feito",
          "Executado com o cliente na ata de 20/11, no fluxo integrado do MVP; resultado por critério ainda não registrado",
          [
            {
              "rotulo": "ata de 20/11",
              "url": "historico/organizacao_e_planejamento/atas_reunioes/cliente/ata_reuniao_20_11.md"
            }
          ]
        ]
      ],
      "andamento_data": "29/11/2026",
      "ficha_data": "29/11/2026",
      "origem_links": [],
      "ajustes": [],
      "decs": [
        "DEC03",
        "DEC29",
        "DEC36"
      ],
      "pens": [],
      "its": [
        "Iteração 10"
      ],
      "lacunas": []
    },
    "RF24": {
      "nome": "Inativar aluno",
      "estado": "Validado",
      "cp": "CP4: Cadastro e histórico de alunos",
      "ator": "Coordenação",
      "declaracao": "Deve ser possível à coordenação marcar um aluno como inativo, preservando seu histórico no sistema.",
      "entradas": "Aluno; confirmação",
      "pre": "Aluno ativo; coordenador autenticado",
      "proc": "Exibe confirmação (\"Deseja inativar [nome]?\") e, ao confirmar, altera o status para inativo mantendo todos os dados",
      "saidas": "Aluno exibido como inativo, com a data da inativação; aviso de que a inativação foi feita; contagem de ativos/inativos atualizada",
      "origem": "DEC02: confirmação antes de ações críticas\nProtótipo aprovado pelo cliente em 10/11/2026; o retorno das demais pessoas do CECP também foi positivo",
      "pdf": false,
      "pendente": 0,
      "moscow": "3, Deveria ter",
      "entrega": "MVP",
      "criterios": [
        "1. Dado um aluno ativo, quando a coordenação confirma a inativação, então ele passa a inativo com histórico preservado.",
        "2. Dada a ação cancelada na confirmação, então o status não muda.",
        "3. Dado um aluno inativado, então a ficha mostra a data em que ele foi inativado."
      ],
      "rns": [
        "RN47",
        "RN01",
        "RN48"
      ],
      "rnfs": [
        "RNF03",
        "RNF10",
        "RNF11",
        "RNF13"
      ],
      "andamento": [
        [
          "Detalhamento",
          "Feito",
          "Feito sem gravação nem ata; o resultado foi validado pelo protótipo aprovado em 10/11",
          []
        ],
        [
          "Design do usuário (protótipo)",
          "Feito",
          "Aprovado pelo representante do cliente na ata de 10/11",
          [
            {
              "rotulo": "ata de 10/11",
              "url": "historico/organizacao_e_planejamento/atas_reunioes/cliente/ata_reuniao_10_11.md"
            }
          ]
        ],
        [
          "Construção: início",
          "Feito",
          "Issue #56",
          [
            {
              "rotulo": "Issue #56",
              "url": "https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SigCecp/issues/56"
            }
          ]
        ],
        [
          "Construção: implementação",
          "Feito",
          "Construído antes da validação de 20/11/2026, com testes automatizados em `tests/alunos`; integrado na `main` pelo PR #65 em 25/11/2026",
          [
            {
              "rotulo": "PR #65",
              "url": "https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SigCecp/pull/65"
            }
          ]
        ],
        [
          "Teste de aceite",
          "Feito",
          "Executado com o cliente na ata de 20/11, no fluxo integrado do MVP; resultado por critério ainda não registrado",
          [
            {
              "rotulo": "ata de 20/11",
              "url": "historico/organizacao_e_planejamento/atas_reunioes/cliente/ata_reuniao_20_11.md"
            }
          ]
        ]
      ],
      "andamento_data": "29/11/2026",
      "ficha_data": "29/11/2026",
      "origem_links": [
        {
          "rotulo": "DEC02",
          "url": "painel.md#DEC02"
        }
      ],
      "ajustes": [],
      "decs": [
        "DEC02",
        "DEC03",
        "DEC17",
        "DEC35"
      ],
      "pens": [],
      "its": [
        "Iteração 10"
      ],
      "lacunas": []
    },
    "RF25": {
      "nome": "Remover dados do aluno",
      "estado": "Rascunho",
      "cp": "CP4: Cadastro e histórico de alunos",
      "ator": "Coordenação",
      "declaracao": "Deve ser possível à coordenação remover do sistema os documentos de identificação de um aluno (identidade, CPF e comprovante de residência), mediante pedido do responsável legal ou do próprio aluno, caso ele tenha 18 anos ou mais. Os demais registros (histórico de participação e frequência) são mantidos, porque o aluno não é excluído (RN01).",
      "entradas": "(a detalhar)",
      "pre": "(a detalhar)",
      "proc": "(a detalhar)",
      "saidas": "(a detalhar)",
      "origem": "DEC02: confirmação antes de ações críticas",
      "pdf": false,
      "pendente": 0,
      "moscow": "1, Não precisa ter",
      "entrega": "Pós-MVP",
      "criterios": [
        "Do backlog (10.1), a reescrever em Dado/Quando/Então: A remoção só é executada após confirmação e mediante pedido do responsável legal ou do próprio aluno, se ele tiver 18 anos ou mais. São removidos a identidade, o CPF e o comprovante de residência, e os demais registros são mantidos. A remoção é registrada em log."
      ],
      "rns": [],
      "rnfs": [
        "RNF03",
        "RNF10",
        "RNF11",
        "RNF13"
      ],
      "andamento": [
        [
          "Detalhamento",
          "Pendente",
          "",
          []
        ],
        [
          "Design do usuário (protótipo)",
          "Pendente",
          "",
          []
        ],
        [
          "Construção: início",
          "Pendente",
          "",
          []
        ],
        [
          "Construção: implementação",
          "Pendente",
          "",
          []
        ],
        [
          "Teste de aceite",
          "Pendente",
          "",
          []
        ]
      ],
      "andamento_data": "",
      "ficha_data": "14/11/2026",
      "origem_links": [
        {
          "rotulo": "DEC02",
          "url": "painel.md#DEC02"
        }
      ],
      "ajustes": [],
      "decs": [
        "DEC02",
        "DEC17"
      ],
      "pens": [],
      "its": [],
      "lacunas": []
    },
    "RF26": {
      "nome": "Registrar frequência",
      "estado": "Rascunho",
      "cp": "CP5: Acompanhamento de frequência e disciplinar do aluno",
      "ator": "(a detalhar)",
      "declaracao": "Deve ser possível à coordenação registrar a frequência dos alunos em cada aula de uma turma.",
      "entradas": "(a detalhar)",
      "pre": "(a detalhar)",
      "proc": "(a detalhar)",
      "saidas": "(a detalhar)",
      "origem": "",
      "pdf": false,
      "pendente": 0,
      "moscow": "2, Poderia ter",
      "entrega": "Pós-MVP",
      "criterios": [
        "Do backlog (10.1), a reescrever em Dado/Quando/Então: Para cada aula de uma turma, a presença ou falta de cada aluno associado é registrada com a data da aula e passa a constar no histórico de frequência do aluno."
      ],
      "rns": [],
      "rnfs": [
        "RNF01",
        "RNF03",
        "RNF06",
        "RNF11",
        "RNF13"
      ],
      "andamento": [
        [
          "Detalhamento",
          "Pendente",
          "",
          []
        ],
        [
          "Design do usuário (protótipo)",
          "Pendente",
          "",
          []
        ],
        [
          "Construção: início",
          "Pendente",
          "",
          []
        ],
        [
          "Construção: implementação",
          "Pendente",
          "",
          []
        ],
        [
          "Teste de aceite",
          "Pendente",
          "",
          []
        ]
      ],
      "andamento_data": "",
      "ficha_data": "30/10/2026",
      "origem_links": [],
      "ajustes": [],
      "decs": [
        "DEC15"
      ],
      "pens": [],
      "its": [],
      "lacunas": []
    },
    "RF27": {
      "nome": "Consultar frequência",
      "estado": "Rascunho",
      "cp": "CP5: Acompanhamento de frequência e disciplinar do aluno",
      "ator": "(a detalhar)",
      "declaracao": "Deve ser possível à coordenação consultar o histórico de frequência de um aluno.",
      "entradas": "(a detalhar)",
      "pre": "(a detalhar)",
      "proc": "(a detalhar)",
      "saidas": "(a detalhar)",
      "origem": "",
      "pdf": false,
      "pendente": 0,
      "moscow": "2, Poderia ter",
      "entrega": "Pós-MVP",
      "criterios": [
        "Do backlog (10.1), a reescrever em Dado/Quando/Então: O histórico de frequência de um aluno lista as aulas com a data e a situação (presença ou falta) de cada uma."
      ],
      "rns": [],
      "rnfs": [
        "RNF01",
        "RNF06",
        "RNF11",
        "RNF13"
      ],
      "andamento": [
        [
          "Detalhamento",
          "Pendente",
          "",
          []
        ],
        [
          "Design do usuário (protótipo)",
          "Pendente",
          "",
          []
        ],
        [
          "Construção: início",
          "Pendente",
          "",
          []
        ],
        [
          "Construção: implementação",
          "Pendente",
          "",
          []
        ],
        [
          "Teste de aceite",
          "Pendente",
          "",
          []
        ]
      ],
      "andamento_data": "",
      "ficha_data": "30/10/2026",
      "origem_links": [],
      "ajustes": [],
      "decs": [
        "DEC15"
      ],
      "pens": [],
      "its": [],
      "lacunas": []
    },
    "RF28": {
      "nome": "Emitir alerta de faltas críticas",
      "estado": "Rascunho",
      "cp": "CP5: Acompanhamento de frequência e disciplinar do aluno",
      "ator": "(a detalhar)",
      "declaracao": "O sistema deve gerar uma notificação para a coordenação quando um aluno atingir o número crítico de faltas definido pelo parâmetro configurado.",
      "entradas": "(a detalhar)",
      "pre": "(a detalhar)",
      "proc": "(a detalhar)",
      "saidas": "(a detalhar)",
      "origem": "",
      "pdf": false,
      "pendente": 0,
      "moscow": "2, Poderia ter",
      "entrega": "Pós-MVP",
      "criterios": [
        "Do backlog (10.1), a reescrever em Dado/Quando/Então: Quando o número de faltas de um aluno atinge o limite configurado (inicialmente 8 faltas), o sistema gera uma notificação para a coordenação. Abaixo do limite, nenhuma notificação é gerada."
      ],
      "rns": [],
      "rnfs": [
        "RNF03",
        "RNF06",
        "RNF11",
        "RNF13"
      ],
      "andamento": [
        [
          "Detalhamento",
          "Pendente",
          "",
          []
        ],
        [
          "Design do usuário (protótipo)",
          "Pendente",
          "",
          []
        ],
        [
          "Construção: início",
          "Pendente",
          "",
          []
        ],
        [
          "Construção: implementação",
          "Pendente",
          "",
          []
        ],
        [
          "Teste de aceite",
          "Pendente",
          "",
          []
        ]
      ],
      "andamento_data": "",
      "ficha_data": "14/11/2026",
      "origem_links": [],
      "ajustes": [],
      "decs": [
        "DEC15"
      ],
      "pens": [
        "PEN15"
      ],
      "its": [],
      "lacunas": [
        "PEN15: Definir a regra de contagem de faltas do alerta: período (mês, semestre), reinício da contagem e tratamento de faltas justificadas"
      ]
    },
    "RF29": {
      "nome": "Registrar medida disciplinar",
      "estado": "Rascunho",
      "cp": "CP5: Acompanhamento de frequência e disciplinar do aluno",
      "ator": "(a detalhar)",
      "declaracao": "Deve ser possível à coordenação registrar uma medida disciplinar aplicada a um aluno, como advertência, suspensão ou desligamento, vinculada ao seu histórico.",
      "entradas": "(a detalhar)",
      "pre": "(a detalhar)",
      "proc": "(a detalhar)",
      "saidas": "(a detalhar)",
      "origem": "DEC02: confirmação antes de ações críticas",
      "pdf": false,
      "pendente": 0,
      "moscow": "3, Deveria ter",
      "entrega": "Pós-MVP",
      "criterios": [
        "Do backlog (10.1), a reescrever em Dado/Quando/Então: A medida (advertência, suspensão ou desligamento) só é salva após confirmação e passa a constar no histórico do aluno."
      ],
      "rns": [],
      "rnfs": [
        "RNF03",
        "RNF10",
        "RNF11",
        "RNF13"
      ],
      "andamento": [
        [
          "Detalhamento",
          "Pendente",
          "",
          []
        ],
        [
          "Design do usuário (protótipo)",
          "Pendente",
          "",
          []
        ],
        [
          "Construção: início",
          "Pendente",
          "",
          []
        ],
        [
          "Construção: implementação",
          "Pendente",
          "",
          []
        ],
        [
          "Teste de aceite",
          "Pendente",
          "",
          []
        ]
      ],
      "andamento_data": "",
      "ficha_data": "14/11/2026",
      "origem_links": [
        {
          "rotulo": "DEC02",
          "url": "painel.md#DEC02"
        }
      ],
      "ajustes": [],
      "decs": [
        "DEC02",
        "DEC03",
        "DEC15",
        "DEC17"
      ],
      "pens": [
        "PEN13"
      ],
      "its": [],
      "lacunas": [
        "PEN13: Definir quem registra uma medida disciplinar, se a data é a da ocorrência ou a do registro, e o efeito de suspensão e desligamento sobre a matrícula e a turma"
      ]
    },
    "RF30": {
      "nome": "Publicar aviso",
      "estado": "Rascunho",
      "cp": "CP6: Comunicação com voluntários e famílias",
      "ator": "(a detalhar)",
      "declaracao": "Deve ser possível à coordenação publicar avisos no módulo público.",
      "entradas": "(a detalhar)",
      "pre": "(a detalhar)",
      "proc": "(a detalhar)",
      "saidas": "(a detalhar)",
      "origem": "",
      "pdf": false,
      "pendente": 0,
      "moscow": "2, Poderia ter",
      "entrega": "Pós-MVP",
      "criterios": [
        "Do backlog (10.1), a reescrever em Dado/Quando/Então: O aviso publicado, com destinatário voluntários, familiares ou ambos, passa a ser exibido no módulo público."
      ],
      "rns": [],
      "rnfs": [
        "RNF01",
        "RNF03",
        "RNF11",
        "RNF13"
      ],
      "andamento": [
        [
          "Detalhamento",
          "Pendente",
          "",
          []
        ],
        [
          "Design do usuário (protótipo)",
          "Pendente",
          "",
          []
        ],
        [
          "Construção: início",
          "Pendente",
          "",
          []
        ],
        [
          "Construção: implementação",
          "Pendente",
          "",
          []
        ],
        [
          "Teste de aceite",
          "Pendente",
          "",
          []
        ]
      ],
      "andamento_data": "",
      "ficha_data": "30/10/2026",
      "origem_links": [],
      "ajustes": [],
      "decs": [],
      "pens": [],
      "its": [],
      "lacunas": []
    },
    "RF31": {
      "nome": "Consultar avisos",
      "estado": "Rascunho",
      "cp": "CP6: Comunicação com voluntários e famílias",
      "ator": "(a detalhar)",
      "declaracao": "Deve ser possível aos voluntários e familiares consultar os avisos no módulo público.",
      "entradas": "(a detalhar)",
      "pre": "(a detalhar)",
      "proc": "(a detalhar)",
      "saidas": "(a detalhar)",
      "origem": "",
      "pdf": false,
      "pendente": 0,
      "moscow": "2, Poderia ter",
      "entrega": "Pós-MVP",
      "criterios": [
        "Do backlog (10.1), a reescrever em Dado/Quando/Então: Voluntários e familiares visualizam no módulo público os avisos publicados. Aviso removido não é exibido."
      ],
      "rns": [],
      "rnfs": [
        "RNF01",
        "RNF06",
        "RNF11",
        "RNF13"
      ],
      "andamento": [
        [
          "Detalhamento",
          "Pendente",
          "",
          []
        ],
        [
          "Design do usuário (protótipo)",
          "Pendente",
          "",
          []
        ],
        [
          "Construção: início",
          "Pendente",
          "",
          []
        ],
        [
          "Construção: implementação",
          "Pendente",
          "",
          []
        ],
        [
          "Teste de aceite",
          "Pendente",
          "",
          []
        ]
      ],
      "andamento_data": "",
      "ficha_data": "30/10/2026",
      "origem_links": [],
      "ajustes": [],
      "decs": [],
      "pens": [],
      "its": [],
      "lacunas": []
    },
    "RF32": {
      "nome": "Editar aviso",
      "estado": "Rascunho",
      "cp": "CP6: Comunicação com voluntários e famílias",
      "ator": "(a detalhar)",
      "declaracao": "Deve ser possível à coordenação editar um aviso para voluntários, familiares ou ambos já publicado no módulo público.",
      "entradas": "(a detalhar)",
      "pre": "(a detalhar)",
      "proc": "(a detalhar)",
      "saidas": "(a detalhar)",
      "origem": "",
      "pdf": false,
      "pendente": 0,
      "moscow": "2, Poderia ter",
      "entrega": "Pós-MVP",
      "criterios": [
        "Do backlog (10.1), a reescrever em Dado/Quando/Então: As alterações salvas no aviso são exibidas atualizadas no módulo público."
      ],
      "rns": [],
      "rnfs": [
        "RNF03",
        "RNF11",
        "RNF13"
      ],
      "andamento": [
        [
          "Detalhamento",
          "Pendente",
          "",
          []
        ],
        [
          "Design do usuário (protótipo)",
          "Pendente",
          "",
          []
        ],
        [
          "Construção: início",
          "Pendente",
          "",
          []
        ],
        [
          "Construção: implementação",
          "Pendente",
          "",
          []
        ],
        [
          "Teste de aceite",
          "Pendente",
          "",
          []
        ]
      ],
      "andamento_data": "",
      "ficha_data": "30/10/2026",
      "origem_links": [],
      "ajustes": [],
      "decs": [],
      "pens": [],
      "its": [],
      "lacunas": []
    },
    "RF33": {
      "nome": "Remover aviso",
      "estado": "Rascunho",
      "cp": "CP6: Comunicação com voluntários e famílias",
      "ator": "(a detalhar)",
      "declaracao": "Deve ser possível à coordenação remover um aviso para voluntários, familiares ou ambos já publicado no módulo público.",
      "entradas": "(a detalhar)",
      "pre": "(a detalhar)",
      "proc": "(a detalhar)",
      "saidas": "(a detalhar)",
      "origem": "",
      "pdf": false,
      "pendente": 0,
      "moscow": "2, Poderia ter",
      "entrega": "Pós-MVP",
      "criterios": [
        "Do backlog (10.1), a reescrever em Dado/Quando/Então: Após a confirmação, o aviso deixa de ser exibido no módulo público."
      ],
      "rns": [],
      "rnfs": [
        "RNF03",
        "RNF11",
        "RNF13"
      ],
      "andamento": [
        [
          "Detalhamento",
          "Pendente",
          "",
          []
        ],
        [
          "Design do usuário (protótipo)",
          "Pendente",
          "",
          []
        ],
        [
          "Construção: início",
          "Pendente",
          "",
          []
        ],
        [
          "Construção: implementação",
          "Pendente",
          "",
          []
        ],
        [
          "Teste de aceite",
          "Pendente",
          "",
          []
        ]
      ],
      "andamento_data": "",
      "ficha_data": "14/11/2026",
      "origem_links": [],
      "ajustes": [],
      "decs": [
        "DEC17"
      ],
      "pens": [],
      "its": [],
      "lacunas": []
    },
    "RF34": {
      "nome": "Consultar histórico de avisos",
      "estado": "Rascunho",
      "cp": "CP6: Comunicação com voluntários e famílias",
      "ator": "(a detalhar)",
      "declaracao": "Deve ser possível à coordenação consultar os avisos publicados anteriormente, incluindo seus destinatários e data de publicação.",
      "entradas": "(a detalhar)",
      "pre": "(a detalhar)",
      "proc": "(a detalhar)",
      "saidas": "(a detalhar)",
      "origem": "",
      "pdf": false,
      "pendente": 0,
      "moscow": "1, Não precisa ter",
      "entrega": "Pós-MVP",
      "criterios": [
        "Do backlog (10.1), a reescrever em Dado/Quando/Então: O sistema lista os avisos publicados anteriormente com seus destinatários e a data de publicação."
      ],
      "rns": [],
      "rnfs": [
        "RNF01",
        "RNF06",
        "RNF10",
        "RNF11",
        "RNF13"
      ],
      "andamento": [
        [
          "Detalhamento",
          "Pendente",
          "",
          []
        ],
        [
          "Design do usuário (protótipo)",
          "Pendente",
          "",
          []
        ],
        [
          "Construção: início",
          "Pendente",
          "",
          []
        ],
        [
          "Construção: implementação",
          "Pendente",
          "",
          []
        ],
        [
          "Teste de aceite",
          "Pendente",
          "",
          []
        ]
      ],
      "andamento_data": "",
      "ficha_data": "30/10/2026",
      "origem_links": [],
      "ajustes": [],
      "decs": [],
      "pens": [],
      "its": [],
      "lacunas": []
    },
    "RF35": {
      "nome": "Solicitar matrícula online",
      "estado": "Rascunho",
      "cp": "CP7: Matrícula online",
      "ator": "Interessado (aluno maior de idade ou responsável legal)",
      "declaracao": "Deve ser possível a qualquer interessado enviar, por um formulário público e sem login, a solicitação de matrícula de um aluno, com os dados do aluno, do responsável legal (se menor de idade) e das pessoas autorizadas a retirá-lo. A solicitação fica registrada para análise da coordenação (RF42); a matrícula só é efetivada presencialmente (RN02).",
      "entradas": "Aluno: nome, data de nascimento, contato e modalidade ou turma de interesse (antigo RF36).\nResponsável legal, se o aluno tiver menos de 18 anos: nome, contato e vínculo (antigo RF37).\nPessoas autorizadas a retirar o aluno, se menor de idade: ao menos uma, com nome e contato, ou a indicação de que pode ir embora sozinho (antigo RF40).\nTermos: aceite de dados (RF38) e resposta ao termo de imagem (RF39).",
      "pre": "Nenhuma: o formulário é público",
      "proc": "(a detalhar)",
      "saidas": "Solicitação registrada e número de protocolo (RF41); ou indicação dos campos que faltam",
      "origem": "",
      "pdf": false,
      "pendente": 0,
      "moscow": "4, Tem que ter",
      "entrega": "Pós-MVP",
      "criterios": [
        "1. Dado um visitante sem login, quando abre o link público, então vê o formulário.",
        "2. Dado um campo do aluno vazio, quando tenta enviar, então o envio é bloqueado e o campo é indicado.",
        "3. Dada uma data de nascimento de menor de 18 anos, então o formulário exige nome, contato e vínculo do responsável legal e ao menos uma pessoa autorizada (ou a indicação de que o menor pode ir embora sozinho).",
        "4. Dado um aluno com 18 anos ou mais, então os dados do responsável e das pessoas autorizadas não são exigidos.",
        "5. Dado o formulário completo e o termo de dados aceito, quando envia, então a solicitação é registrada e o protocolo é exibido."
      ],
      "rns": [
        "RN02",
        "RN07",
        "RN10"
      ],
      "rnfs": [
        "RNF01",
        "RNF02",
        "RNF03",
        "RNF09",
        "RNF13"
      ],
      "andamento": [
        [
          "Detalhamento",
          "Pendente",
          "",
          []
        ],
        [
          "Design do usuário (protótipo)",
          "Pendente",
          "",
          []
        ],
        [
          "Construção: início",
          "Pendente",
          "",
          []
        ],
        [
          "Construção: implementação",
          "Pendente",
          "",
          []
        ],
        [
          "Teste de aceite",
          "Pendente",
          "",
          []
        ]
      ],
      "andamento_data": "",
      "ficha_data": "14/11/2026",
      "origem_links": [],
      "ajustes": [],
      "decs": [
        "DEC03",
        "DEC16",
        "DEC18"
      ],
      "pens": [],
      "its": [],
      "lacunas": []
    },
    "RF36": {
      "nome": "Preencher dados do aluno (incorporado ao RF35)",
      "estado": "Retirado",
      "cp": "CP7: Matrícula online",
      "ator": "(a detalhar)",
      "declaracao": "Incorporado ao RF35 em 14/11/2026: era uma etapa do formulário de matrícula, e não uma operação completa. O código não é reutilizado. Texto original: Deve ser possível o interesado inserir, no formulário, os dados do aluno (nome, data de nascimento, contato e modalidade ou turma de interesse).",
      "entradas": "(a detalhar)",
      "pre": "(a detalhar)",
      "proc": "(a detalhar)",
      "saidas": "(a detalhar)",
      "origem": "",
      "pdf": false,
      "pendente": 0,
      "moscow": "4, Tem que ter",
      "entrega": "Pós-MVP",
      "criterios": [
        "Do backlog (10.1), a reescrever em Dado/Quando/Então: O formulário aceita nome, data de nascimento, contato e modalidade ou turma de interesse do aluno. O envio é bloqueado enquanto algum desses campos estiver vazio."
      ],
      "rns": [],
      "rnfs": [],
      "andamento": [
        [
          "Detalhamento",
          "Pendente",
          "",
          []
        ],
        [
          "Design do usuário (protótipo)",
          "Pendente",
          "",
          []
        ],
        [
          "Construção: início",
          "Pendente",
          "",
          []
        ],
        [
          "Construção: implementação",
          "Pendente",
          "",
          []
        ],
        [
          "Teste de aceite",
          "Pendente",
          "",
          []
        ]
      ],
      "andamento_data": "",
      "ficha_data": "14/11/2026",
      "origem_links": [],
      "ajustes": [],
      "decs": [
        "DEC03",
        "DEC16"
      ],
      "pens": [],
      "its": [],
      "lacunas": []
    },
    "RF37": {
      "nome": "Informar dados do responsável legal (incorporado ao RF35)",
      "estado": "Retirado",
      "cp": "CP7: Matrícula online",
      "ator": "(a detalhar)",
      "declaracao": "Incorporado ao RF35 em 14/11/2026: era uma etapa do formulário de matrícula, e não uma operação completa. O código não é reutilizado. Texto original: Deve ser possível inserir os dados do responsável legal (nome, contato e vínculo) quando o aluno tiver menos de 18 anos.",
      "entradas": "(a detalhar)",
      "pre": "(a detalhar)",
      "proc": "(a detalhar)",
      "saidas": "(a detalhar)",
      "origem": "",
      "pdf": false,
      "pendente": 0,
      "moscow": "3, Deveria ter",
      "entrega": "Pós-MVP",
      "criterios": [
        "Do backlog (10.1), a reescrever em Dado/Quando/Então: Quando a data de nascimento indica aluno menor de 18 anos, o formulário exige nome, contato e vínculo do responsável legal. Para aluno com 18 anos ou mais, esses dados não são exigidos."
      ],
      "rns": [],
      "rnfs": [],
      "andamento": [
        [
          "Detalhamento",
          "Pendente",
          "",
          []
        ],
        [
          "Design do usuário (protótipo)",
          "Pendente",
          "",
          []
        ],
        [
          "Construção: início",
          "Pendente",
          "",
          []
        ],
        [
          "Construção: implementação",
          "Pendente",
          "",
          []
        ],
        [
          "Teste de aceite",
          "Pendente",
          "",
          []
        ]
      ],
      "andamento_data": "",
      "ficha_data": "14/11/2026",
      "origem_links": [],
      "ajustes": [],
      "decs": [
        "DEC03",
        "DEC16"
      ],
      "pens": [],
      "its": [],
      "lacunas": []
    },
    "RF38": {
      "nome": "Registrar consentimento de dados pessoais",
      "estado": "Rascunho",
      "cp": "CP7: Matrícula online",
      "ator": "(a detalhar)",
      "declaracao": "Deve ser possível ao aluno, ou ao responsável legal no caso de menores, aceitar o termo de tratamento de dados pessoais, sendo o aceite condição para o envio e registrado com data, hora, versão do termo e identificação de quem aceitou.",
      "entradas": "(a detalhar)",
      "pre": "(a detalhar)",
      "proc": "(a detalhar)",
      "saidas": "(a detalhar)",
      "origem": "",
      "pdf": false,
      "pendente": 0,
      "moscow": "4, Tem que ter",
      "entrega": "Pós-MVP",
      "criterios": [
        "Do backlog (10.1), a reescrever em Dado/Quando/Então: O envio do formulário só é permitido após o aceite do termo de tratamento de dados pessoais. O aceite é registrado com data, hora, versão do termo e identificação de quem aceitou (aluno ou responsável legal)."
      ],
      "rns": [
        "RN16"
      ],
      "rnfs": [
        "RNF03",
        "RNF10",
        "RNF13"
      ],
      "andamento": [
        [
          "Detalhamento",
          "Pendente",
          "",
          []
        ],
        [
          "Design do usuário (protótipo)",
          "Pendente",
          "",
          []
        ],
        [
          "Construção: início",
          "Pendente",
          "",
          []
        ],
        [
          "Construção: implementação",
          "Pendente",
          "",
          []
        ],
        [
          "Teste de aceite",
          "Pendente",
          "",
          []
        ]
      ],
      "andamento_data": "",
      "ficha_data": "03/11/2026",
      "origem_links": [],
      "ajustes": [],
      "decs": [
        "DEC03",
        "DEC25"
      ],
      "pens": [
        "PEN14"
      ],
      "its": [],
      "lacunas": [
        "PEN14: Definir como as versões dos termos (dados e imagem) são criadas e guardadas, para que o aceite registre a versão vigente"
      ]
    },
    "RF39": {
      "nome": "Registrar termo de uso de imagem",
      "estado": "Rascunho",
      "cp": "CP7: Matrícula online",
      "ator": "(a detalhar)",
      "declaracao": "Deve ser possível ao aluno ou ao responsável legal aceitar, separadamente do consentimento de dados, o termo de uso de imagem.",
      "entradas": "(a detalhar)",
      "pre": "(a detalhar)",
      "proc": "(a detalhar)",
      "saidas": "(a detalhar)",
      "origem": "",
      "pdf": false,
      "pendente": 0,
      "moscow": "4, Tem que ter",
      "entrega": "Pós-MVP",
      "criterios": [
        "Do backlog (10.1), a reescrever em Dado/Quando/Então: O termo de uso de imagem é apresentado em item separado do consentimento de dados pessoais, e a resposta do aluno ou do responsável legal é registrada."
      ],
      "rns": [
        "RN16"
      ],
      "rnfs": [
        "RNF03",
        "RNF10",
        "RNF13"
      ],
      "andamento": [
        [
          "Detalhamento",
          "Pendente",
          "",
          []
        ],
        [
          "Design do usuário (protótipo)",
          "Pendente",
          "",
          []
        ],
        [
          "Construção: início",
          "Pendente",
          "",
          []
        ],
        [
          "Construção: implementação",
          "Pendente",
          "",
          []
        ],
        [
          "Teste de aceite",
          "Pendente",
          "",
          []
        ]
      ],
      "andamento_data": "",
      "ficha_data": "03/11/2026",
      "origem_links": [],
      "ajustes": [],
      "decs": [
        "DEC03",
        "DEC25"
      ],
      "pens": [
        "PEN14"
      ],
      "its": [],
      "lacunas": [
        "PEN14: Definir como as versões dos termos (dados e imagem) são criadas e guardadas, para que o aceite registre a versão vigente"
      ]
    },
    "RF40": {
      "nome": "Informar pessoas autorizadas a retirar o aluno (incorporado ao RF35)",
      "estado": "Retirado",
      "cp": "CP7: Matrícula online",
      "ator": "(a detalhar)",
      "declaracao": "Incorporado ao RF35 em 14/11/2026: era uma etapa do formulário de matrícula, e não uma operação completa. O código não é reutilizado. Texto original: Deve ser possível inserir ao menos uma pessoa autorizada a retirar o aluno quando ele for menor de idade, com nome e contato, ou se o menor pode ir embora só.",
      "entradas": "(a detalhar)",
      "pre": "(a detalhar)",
      "proc": "(a detalhar)",
      "saidas": "(a detalhar)",
      "origem": "",
      "pdf": false,
      "pendente": 0,
      "moscow": "2, Poderia ter",
      "entrega": "Pós-MVP",
      "criterios": [
        "Do backlog (10.1), a reescrever em Dado/Quando/Então: Para aluno menor de idade, o formulário exige ao menos uma pessoa autorizada, com nome e contato, ou a indicação de que o menor pode ir embora sozinho. Para aluno maior de idade, essa informação não é exigida."
      ],
      "rns": [],
      "rnfs": [],
      "andamento": [
        [
          "Detalhamento",
          "Pendente",
          "",
          []
        ],
        [
          "Design do usuário (protótipo)",
          "Pendente",
          "",
          []
        ],
        [
          "Construção: início",
          "Pendente",
          "",
          []
        ],
        [
          "Construção: implementação",
          "Pendente",
          "",
          []
        ],
        [
          "Teste de aceite",
          "Pendente",
          "",
          []
        ]
      ],
      "andamento_data": "",
      "ficha_data": "14/11/2026",
      "origem_links": [],
      "ajustes": [],
      "decs": [
        "DEC16"
      ],
      "pens": [],
      "its": [],
      "lacunas": []
    },
    "RF41": {
      "nome": "Emitir comprovante de solicitação",
      "estado": "Rascunho",
      "cp": "CP7: Matrícula online",
      "ator": "(a detalhar)",
      "declaracao": "Deve ser possível ao solicitante receber, após o envio, um número de protocolo.",
      "entradas": "(a detalhar)",
      "pre": "(a detalhar)",
      "proc": "(a detalhar)",
      "saidas": "(a detalhar)",
      "origem": "",
      "pdf": false,
      "pendente": 0,
      "moscow": "3, Deveria ter",
      "entrega": "Pós-MVP",
      "criterios": [
        "Do backlog (10.1), a reescrever em Dado/Quando/Então: Após o envio bem-sucedido do formulário, o sistema exibe ao solicitante um número de protocolo. Cada solicitação recebe um número de protocolo distinto."
      ],
      "rns": [],
      "rnfs": [
        "RNF03",
        "RNF06"
      ],
      "andamento": [
        [
          "Detalhamento",
          "Pendente",
          "",
          []
        ],
        [
          "Design do usuário (protótipo)",
          "Pendente",
          "",
          []
        ],
        [
          "Construção: início",
          "Pendente",
          "",
          []
        ],
        [
          "Construção: implementação",
          "Pendente",
          "",
          []
        ],
        [
          "Teste de aceite",
          "Pendente",
          "",
          []
        ]
      ],
      "andamento_data": "",
      "ficha_data": "03/11/2026",
      "origem_links": [],
      "ajustes": [],
      "decs": [
        "DEC03"
      ],
      "pens": [],
      "its": [],
      "lacunas": []
    },
    "RF42": {
      "nome": "Analisar solicitações de matrícula",
      "estado": "Rascunho",
      "cp": "CP7: Matrícula online",
      "ator": "Coordenação",
      "declaracao": "Deve ser possível à coordenação consultar as solicitações recebidas (RF35) e defini-las como aprovada, recusada ou em lista de espera. A aprovação não cria o cadastro definitivo: o aluno aprovado é convocado para a confirmação presencial, com assinatura dos termos (RN02), e só então é cadastrado (RF21), aproveitando os dados da solicitação.",
      "entradas": "(a detalhar)",
      "pre": "(a detalhar)",
      "proc": "(a detalhar)",
      "saidas": "(a detalhar)",
      "origem": "DEC02: confirmação antes de ações críticas",
      "pdf": false,
      "pendente": 0,
      "moscow": "3, Deveria ter",
      "entrega": "Pós-MVP",
      "criterios": [
        "Do backlog (10.1), a reescrever em Dado/Quando/Então: A coordenação consulta as solicitações recebidas e define cada uma como aprovada, recusada ou em lista de espera. O status definido é exibido atualizado na consulta."
      ],
      "rns": [
        "RN02"
      ],
      "rnfs": [
        "RNF03",
        "RNF10",
        "RNF11",
        "RNF13"
      ],
      "andamento": [
        [
          "Detalhamento",
          "Pendente",
          "",
          []
        ],
        [
          "Design do usuário (protótipo)",
          "Pendente",
          "",
          []
        ],
        [
          "Construção: início",
          "Pendente",
          "",
          []
        ],
        [
          "Construção: implementação",
          "Pendente",
          "",
          []
        ],
        [
          "Teste de aceite",
          "Pendente",
          "",
          []
        ]
      ],
      "andamento_data": "",
      "ficha_data": "14/11/2026",
      "origem_links": [
        {
          "rotulo": "DEC02",
          "url": "painel.md#DEC02"
        }
      ],
      "ajustes": [],
      "decs": [
        "DEC02",
        "DEC03",
        "DEC17",
        "DEC18"
      ],
      "pens": [
        "PEN12"
      ],
      "its": [],
      "lacunas": [
        "PEN12: Definir o que a aprovação de uma solicitação de matrícula gera: reserva de vaga na turma, prazo para a confirmação presencial e documentos que ficam pendentes. Afeta só a matrícula online (pós-MVP); o cadastro definitivo continua sendo feito pelo RF21"
      ]
    }
  },
  "rn": {
    "RN01": "Preservação de Histórico de Alunos: O aluno nunca pode ser excluído do sistema. A única ação permitida é a inativação, preservando todo o histórico de participação e frequência. Validação: aceita em demonstração (ata 20/11: inativar não é remover, e a ficha continua acessível; histórico de turmas mostrado em 10/11).",
    "RN02": "Assinatura Presencial Obrigatória: Toda inscrição, mesmo que iniciada remotamente via pré-cadastro / formulário online, exige a presença física do responsável legal para a assinatura presencial dos termos.",
    "RN03": "Autorização e Validade do Uso de Imagem: O uso da imagem do aluno depende de autorização assinada pelo responsável legal, com validade vinculada à sua permanência no projeto e por um período adicional após a saída.",
    "RN04": "Manutenção de Documentação Institucional: A documentação institucional da ONG (certidões OSCIP, FGTS, CND, CNPJ, Fazenda) precisa estar sempre atualizada para viabilizar a participação em editais de doação e recursos (pendências fiscais ou veiculares impedem a emissão de certidões).",
    "RN05": "Política de Aceite de Doações: A ONG evita recusar doações (mesmo quando o custo de frete ou conserto supera o benefício imediato) para preservar o relacionamento com os órgãos e parceiros doadores.",
    "RN06": "Comprovação Fotográfica em Prestação de Contas: Órgãos públicos doadores (ex.: Ministério Público) exigem registros fotográficos ou audiovisuais dos beneficiados como parte obrigatória da prestação de contas.",
    "RN07": "Documentação de Maior de Idade: Para alunos maiores de 18 anos, não é necessária a documentação nem a autorização de um responsável legal, visto que o próprio aluno responde legalmente por si.",
    "RN08": "Tolerância para Atestado Médico: Existe uma tolerância de aproximadamente 30 a 35 dias para a entrega do atestado médico para prática de esportes, em razão do tempo necessário para consulta médica. Validação: aceita em demonstração (atas 10/11 e 20/11: o atestado aparece como documento pendente e pode ser anexado depois); o prazo de 30 a 35 dias não aparece nas atas.",
    "RN09": "Autorização para Retirada de Menores: A retirada de alunos menores de idade deve seguir estritamente as autorizações e registros formais cadastrados na instituição.",
    "RN10": "Indicação Obrigatória de Pessoas Autorizadas a Retirar Menores: No cadastro de alunos menores de idade, é obrigatório informar o nome e contato de pelo menos uma pessoa autorizada a retirar o menor.",
    "RN11": "Atualização de Autorização de Retirada: Alterações nas pessoas autorizadas a retirar um menor de idade precisam ser formalmente comunicadas e atualizadas no registro da instituição.",
    "RN12": "Manutenção de Domínio: O domínio do site institucional da ONG permanece ativo.",
    "RN13": "Diversidade de Recursos: O recebimento de recursos ocorre por múltiplos canais (doações diretas, bens físicos e parcerias/ofícios).",
    "RN14": "Fluxo de Prestação de Contas: A prestação de contas de recursos envolve orçamentos prévios, aprovação, nota fiscal e registros fotográficos/audiovisuais.",
    "RN15": "Vínculo Socioeducacional e Permanência: A regra de negócio central do CECP condiciona a permanência e a evolução do aluno no projeto social esportivo ao acompanhamento direto de sua frequência nas aulas do CECP e de seu desempenho/assiduidade na escola formal de origem.",
    "RN16": "Separação de Consentimento de Dados e Termo de Imagem: O aceite do termo de tratamento de dados pessoais (LGPD) e do termo de uso de imagem são tratados de forma independente. A recusa do termo de imagem impede a realização da matrícula. Vale para a matrícula online; no cadastro presencial, o termo é único (DEC25).",
    "RN17": "O encerramento é total; para voltar à área de coordenação é preciso informar usuário e senha novamente. Validação: aceita em demonstração (ata 10/11); o trecho do encerramento não consta na transcrição e foi confirmado pela equipe em 14/11 (PEN21).",
    "RN18": "Na reunião o cliente admitiu redirecionar também para um modo público; a tela de login é o comportamento adotado. Validação: aceita em demonstração (protótipo aprovado em 10/11, DEC04); a fala do cliente sobre o modo público vem de reunião sem data.",
    "RN19": "Não há autocadastro; a tela de login não oferece opção de cadastro. Validação: aceita em demonstração (ata 20/11: o site não tem link de cadastro).",
    "RN20": "Existe um único nível de acesso (coordenador). Validação: aceita em demonstração (protótipo de 10/11); revista pela DEC37 em 20/11, que criou a conta principal (Root) para gerir os coordenadores.",
    "RN21": "O acesso inicial é feito por um usuário administrador padrão, entregue ao responsável do projeto, que repassa aos demais. Validação: aceita em demonstração (10/11: o cliente criou seu usuário pelo terminal); revista pela DEC37 e usada pela coordenação em 20/11.",
    "RN22": "O sistema inicia vazio, então cadastrar turma é a primeira ação necessária. Validação: aceita em demonstração (protótipo de 10/11 e ata 20/11: a turma é cadastrada antes do aluno).",
    "RN23": "Modalidade, dias e horários fazem parte da ficha do aluno. Validação: confirmada expressamente (ata 20/11 e DEC35: a coordenação confirmou a troca de turma pela edição da ficha; o registro vem do relato de Marcos, fora da transcrição).",
    "RN24": "A listagem de alunos segue o padrão mostrado na reunião (foto e nome completo). Validação: aceita em demonstração (lista de alunos mostrada em 20/11); o padrão de foto e nome vem de reunião sem ata (PEN22) e não aparece nas atas de 10/11 e 20/11.",
    "RN25": "Todo conteúdo institucional deve ter título.",
    "RN26": "Apenas a coordenação pode publicar, editar e remover conteúdos institucionais e eventos; professores solicitam à coordenação.",
    "RN27": "Não há conjunto fixo de campos além do título (exemplo a publicação pode ser só uma imagem que já contém todas as informações).",
    "RN28": "O sistema não precisa sinalizar ao visitante que o conteúdo foi editado; a coordenação é responsável por comunicar mudanças relevantes (por exemplo, publicando um novo aviso institucional).",
    "RN29": "A consulta é pública e não exige login nem cadastro.",
    "RN30": "A remoção é total e definitiva; o conteúdo deixa de ser visível para todos.",
    "RN31": "O evento só pode ser publicado com todos os campos obrigatórios preenchidos; não se publica evento vago.",
    "RN32": "O vídeo é opcional.",
    "RN33": "O estado do evento é Em breve, Em andamento ou Encerrado.",
    "RN34": "A coordenação é responsável por avisar os interessados sobre alterações (por exemplo, publicando um aviso institucional); o sistema não precisa sinalizar a edição ao visitante.",
    "RN35": "Sem o questionário respondido, o cadastro não é liberado. Validação: aceita em demonstração (ata 20/11: questionário de prontidão no cadastro); a obrigatoriedade para liberar o cadastro não é citada nas atas.",
    "RN36": "A graduação é obrigatória, mas o certificado não é exigido no ato; o aluno é cadastrado com a graduação declarada e o certificado é anexado depois. A coordenação cobra o certificado de qualquer faixa acima da branca; sem ele, o aluno não é graduado. Validação: aceita em demonstração (ata 20/11: graduação obrigatória e certificado anexado depois; o exemplo da ata é a faixa marrom).",
    "RN37": "O aluno com problema de saúde ou necessidade especial deve ter isso declarado no cadastro. O laudo pode ser entregue depois, em prazo definido pela coordenação (ex.: duas semanas), sob pena de suspensão da matrícula. O prazo é controle manual da coordenação. Validação: aceita em demonstração (ata 20/11: laudo opcional no cadastro e anexado pela edição); o prazo e a suspensão não aparecem nas atas.",
    "RN38": "Ao marcar \"sim\" para problema de saúde, o sistema exibe campos para descrição e anexo de laudos; ao marcar \"não\", segue o fluxo normal. Validação: aceita em demonstração (ata 20/11: descrição obrigatória e laudo anexado pela edição).",
    "RN39": "O cadastro pode ser concluído com documentos faltantes, desde que os campos obrigatórios estejam preenchidos. Validação: aceita em demonstração (ata 20/11: documentos completados depois, pela edição; campos obrigatórios definidos com Pedro).",
    "RN40": "O uso de imagem deve aparecer com destaque, conforme a LGPD, e o cliente quer o termo de responsabilidade, de imagem e de dados juntos em um único termo. O cliente enviará o modelo ou pedirá a remodelagem ao time. Validação: confirmada expressamente (ata 20/11: o cliente aprovou o termo único e o conteúdo do termo).",
    "RN41": "A edição serve principalmente para completar documentos pendentes (laudo, certificado, atestado, foto do aluno, comprovante). Validação: aceita em demonstração (ata 20/11: edição de saúde e anexos).",
    "RN42": "Os documentos podem ser anexados como imagem digitalizada ou pdf. Validação: aceita em demonstração (ata 20/11: laudo anexado como foto ou PDF).",
    "RN43": "A edição preserva as regras de obrigatoriedade do cadastro (RF21). Validação: consolidada pela equipe (decorre do RF21; não aparece nas atas).",
    "RN44": "A consulta serve, por exemplo, para checar a documentação na época da graduação. Validação: consolidada pela equipe (a consulta da ficha foi aprovada em 20/11, mas a finalidade citada não aparece nas atas).",
    "RN45": "A ficha pode ser impressa; o sistema não bloqueia a impressão. Validação: aceita em demonstração (botão de imprimir em 10/11; ficha impressa em 20/11).",
    "RN46": "O sistema exibe a contagem de ativos e inativos. Validação: aceita em demonstração (ata 20/11: a lista mostra total, ativos e inativos).",
    "RN47": "A inativação é manual, feita pela coordenação (ex.: aluno muito faltoso); o sistema não inativa sozinho. Validação: aceita em demonstração (inativação pela coordenação mostrada em 20/11); o exemplo do aluno faltoso não aparece nas atas.",
    "RN48": "A confirmação é exibida antes da inativação (cliente aprovou a tela de confirmação, pedida para evitar ações acidentais). Validação: aceita em demonstração (confirmação mostrada em 10/11 e 20/11; ver DEC02)."
  },
  "rnf": {
    "RNF01": {
      "nome": "Facilidade de aprendizado",
      "desc": "Um voluntário sem experiência técnica deve conseguir concluir as tarefas do sistema sem treinamento prévio (CP1, CP3, CP4, CP5).",
      "crit": "Em teste com usuários que nunca usaram o sistema e não receberam treinamento, pelo menos 80% concluem a tarefa proposta em até 8 minutos, contados do início da tarefa."
    },
    "RNF02": {
      "nome": "Interface responsiva do módulo público",
      "desc": "O módulo público deve adaptar sua interface ao tamanho da tela, mantendo a legibilidade e a organização dos conteúdos em diferentes resoluções.",
      "crit": "Conteúdos de divulgação institucional devem ser exibidos sem sobreposição ou corte em resoluções ≥ 360px."
    },
    "RNF03": {
      "nome": "Feedback em ações críticas",
      "desc": "Feedback ao usuário em ações críticas, como registrar frequência, aplicar medida disciplinar e inativar aluno ou turma.",
      "crit": "Mensagem de sucesso/erro exibida em até 2s após a ação (ex.: registrar frequência, aplicar medida disciplinar)."
    },
    "RNF04": {
      "nome": "Preservação de histórico (retirado)",
      "desc": "Retirado: descrevia um comportamento funcional já especificado em RN01 (o aluno nunca é excluído, só inativado) e nos critérios de RF05 e RF24. Não é um atributo de qualidade.",
      "crit": "— (verificado pelos critérios de aceitação dos RFs)"
    },
    "RNF05": {
      "nome": "Confirmação antes de ações críticas (retirado)",
      "desc": "Retirado: descrevia um comportamento funcional de interação, já registrado na DEC02 e nos critérios dos RFs afetados (por exemplo, RN48 no RF24). Não é um atributo de qualidade.",
      "crit": "— (verificado pelos critérios de aceitação dos RFs)"
    },
    "RNF06": {
      "nome": "Tempo de resposta das consultas internas",
      "desc": "Resposta das consultas internas em até 3s (ficha do aluno, frequência, turmas).",
      "crit": "P95 das requisições autenticadas ≤ 3s sob carga normal."
    },
    "RNF07": {
      "nome": "Carregamento da página pública",
      "desc": "Carregamento da página pública em até 5s (CP3, CP7).",
      "crit": "LCP ≤ 5s em conexão 2G simulada (limitação de rede do Chrome DevTools/Lighthouse), medido pelo Lighthouse."
    },
    "RNF08": {
      "nome": "Acesso simultâneo de usuários autenticados",
      "desc": "O sistema deve suportar o acesso simultâneo de usuários autenticados sem ultrapassar os limites de desempenho definidos para as operações internas.",
      "crit": "Com 10 sessões autenticadas simultâneas, o P95 das requisições deve permanecer ≤ 3s sob carga normal."
    },
    "RNF09": {
      "nome": "Logs de operações críticas",
      "desc": "Logs de operações críticas.",
      "crit": "Toda criação, edição e inativação (turma, aluno, doação, medida disciplinar) registrada com timestamp e usuário responsável."
    },
    "RNF10": {
      "nome": "Compatibilidade com navegadores modernos",
      "desc": "O sistema deve utilizar padrões e tecnologias web atuais e amplamente adotados, garantindo compatibilidade com navegadores modernos.",
      "crit": "Compatível com Chrome, Firefox e Safari nas últimas 2 versões."
    },
    "RNF11": {
      "nome": "Controle de acesso por perfil",
      "desc": "As funcionalidades administrativas são restritas ao perfil de coordenação, o único perfil com login (RN20). Professores, voluntários e famílias não têm login: acessam apenas o módulo público.",
      "crit": "Rotas administrativas retornam 401 para requisições sem autenticação e 403 para requisições autenticadas sem o perfil de coordenação. Rotas do módulo público respondem sem autenticação."
    },
    "RNF12": {
      "nome": "Proteção de senhas e dados sensíveis",
      "desc": "Senhas com hash e dados sensíveis criptografados.",
      "crit": "Verificado por inspeção do banco e do armazenamento de anexos: (1) nenhuma senha está em texto claro, apenas o hash gerado por algoritmo próprio para senhas (por exemplo, bcrypt ou Argon2); (2) os dados de saúde do aluno (descrição do problema de saúde e laudos) e os documentos anexados (identidade, comprovante de residência) estão criptografados, e lê-los diretamente no banco ou no armazenamento não revela o conteúdo."
    },
    "RNF13": {
      "nome": "Conformidade com a LGPD",
      "desc": "O sistema deve tratar os dados pessoais de acordo com os princípios, direitos dos titulares e requisitos de segurança e tratamento estabelecidos pela Lei nº 13.709/2018 (LGPD).",
      "crit": "Aceito quando todos os itens abaixo são verificados:\n1. O cadastro só é concluído com o aceite do termo de dados registrado, com data (RN40; RF38 na matrícula online).\n2. A ficha do aluno não pede dado que não esteja na ficha de papel do CECP ou em uma regra de negócio (necessidade, art. 6º, III).\n3. Os dados de saúde ficam visíveis só na ficha do aluno, para a coordenação autenticada (RNF11).\n4. Os dados de saúde e os documentos estão protegidos conforme RNF12.\n5. A coordenação consegue atender a um pedido de eliminação (RF25) e a operação fica registrada em log (RNF09).\n6. O módulo público informa quais dados são coletados e para quê (art. 14, §2º)."
    }
  },
  "dec": [
    {
      "id": "DEC02",
      "data": "22/09/2026, reforçada em 24/09/2026 e prototipada em 30/10/2026",
      "texto": "Ações críticas (inativar aluno ou turma, aplicar medida disciplinar, remover) exigem confirmação antes de serem executadas. Era o RNF05, retirado em 14/11/2026 por ser comportamento funcional; a regra vale por esta decisão e pelos critérios de cada RF. Para conteúdo institucional e eventos, a tela de confirmação de remoção foi apresentada no protótipo",
      "rfs": [
        "RF05",
        "RF16",
        "RF19",
        "RF24",
        "RF25",
        "RF29",
        "RF42"
      ],
      "fonte": "Ata 22/09, ata 24/09, ata 30/10",
      "links": [
        {
          "rotulo": "Ata 22/09",
          "url": "historico/organizacao_e_planejamento/atas_reunioes/cliente/ata_reuniao_22_09.md"
        },
        {
          "rotulo": "ata 24/09",
          "url": "historico/organizacao_e_planejamento/atas_reunioes/cliente/ata_reuniao_24_09.md"
        },
        {
          "rotulo": "ata 30/10",
          "url": "historico/organizacao_e_planejamento/atas_reunioes/cliente/ata_reuniao_30_10.md"
        }
      ]
    },
    {
      "id": "DEC03",
      "data": "30/10/2026",
      "texto": "O MVP foi redefinido pela matriz 4 × 4 final: entram os RFs com valor de negócio 3 ou 4 e esforço técnico 1 ou 2 (18 de 43). Saem do MVP e viram pós-MVP os RFs com valor alto e esforço alto. O cliente validou esse escopo na reunião de 30/10. Esta matriz conclui a nova priorização começada em 08/10, quando o MoSCoW foi reclassificado com o cliente depois de explicar o conceito de MVP, porque a primeira priorização (24/09) deixava cerca de 36 dos 42 requisitos no MVP; os valores de negócio daquela reclassificação seguem vigentes",
      "rfs": [
        "RF00",
        "RF01",
        "RF02",
        "RF03",
        "RF06",
        "RF07",
        "RF13",
        "RF14",
        "RF15",
        "RF16",
        "RF17",
        "RF18",
        "RF19",
        "RF20",
        "RF21",
        "RF22",
        "RF23",
        "RF24",
        "RF29",
        "RF35",
        "RF36",
        "RF37",
        "RF38",
        "RF39",
        "RF41",
        "RF42"
      ],
      "fonte": "Backlog 10.2.2, priorização, ata 08/10, ata 30/10",
      "links": [
        {
          "rotulo": "Backlog 10.2.2",
          "url": "historico/10_backlog_produto.md"
        },
        {
          "rotulo": "priorização",
          "url": "historico/priorizacao_geral_e_mvp.md"
        },
        {
          "rotulo": "ata 08/10",
          "url": "historico/organizacao_e_planejamento/atas_reunioes/cliente/ata_reuniao_09_10.md"
        },
        {
          "rotulo": "ata 30/10",
          "url": "historico/organizacao_e_planejamento/atas_reunioes/cliente/ata_reuniao_30_10.md"
        }
      ]
    },
    {
      "id": "DEC04",
      "data": "10/11/2026 (a reunião em que o comportamento foi discutido pela primeira vez continua sem data)",
      "texto": "Após encerrar a sessão, o sistema redireciona para a tela de login (o cliente admitiu também o modo público). O protótipo aprovado em 10/11 mostra esse comportamento",
      "rfs": [
        "RF00"
      ],
      "fonte": "Ata 10/11 (protótipo aprovado)",
      "links": [
        {
          "rotulo": "Ata 10/11",
          "url": "historico/organizacao_e_planejamento/atas_reunioes/cliente/ata_reuniao_10_11.md"
        }
      ]
    },
    {
      "id": "DEC06",
      "data": "21/10/2026",
      "texto": "Conteúdo institucional: o único campo obrigatório é o título. Texto, imagem e vídeo são opcionais; áudio não é necessário. A ONG não tem modelo nem regra de formato para as publicações",
      "rfs": [
        "RF13",
        "RF14"
      ],
      "fonte": "Ata 21/10, RN25, RN27",
      "links": [
        {
          "rotulo": "Ata 21/10",
          "url": "historico/organizacao_e_planejamento/atas_reunioes/cliente/ata_reuniao_21_10.md"
        },
        {
          "rotulo": "RN25",
          "url": "painel.md#RN25"
        },
        {
          "rotulo": "RN27",
          "url": "painel.md#RN27"
        }
      ]
    },
    {
      "id": "DEC07",
      "data": "21/10/2026",
      "texto": "Somente a coordenação publica, edita e remove conteúdo institucional e eventos; professores solicitam à coordenação. A consulta é pública, sem login nem cadastro",
      "rfs": [
        "RF13",
        "RF14",
        "RF15",
        "RF16",
        "RF17",
        "RF18",
        "RF19",
        "RF20"
      ],
      "fonte": "Ata 21/10, RN26, RN29",
      "links": [
        {
          "rotulo": "Ata 21/10",
          "url": "historico/organizacao_e_planejamento/atas_reunioes/cliente/ata_reuniao_21_10.md"
        },
        {
          "rotulo": "RN26",
          "url": "painel.md#RN26"
        },
        {
          "rotulo": "RN29",
          "url": "painel.md#RN29"
        }
      ]
    },
    {
      "id": "DEC08",
      "data": "21/10/2026",
      "texto": "A remoção é total e definitiva. O sistema não sinaliza ao visitante que um conteúdo ou evento foi editado; a coordenação é responsável por avisar os interessados, por exemplo com um aviso institucional",
      "rfs": [
        "RF14",
        "RF16",
        "RF18",
        "RF19"
      ],
      "fonte": "Ata 21/10, RN28, RN30, RN34",
      "links": [
        {
          "rotulo": "Ata 21/10",
          "url": "historico/organizacao_e_planejamento/atas_reunioes/cliente/ata_reuniao_21_10.md"
        },
        {
          "rotulo": "RN28",
          "url": "painel.md#RN28"
        },
        {
          "rotulo": "RN30",
          "url": "painel.md#RN30"
        },
        {
          "rotulo": "RN34",
          "url": "painel.md#RN34"
        }
      ]
    },
    {
      "id": "DEC13",
      "data": "30/10/2026",
      "texto": "As telas da coordenação (publicar, editar, listar e remover) serão feitas somente para computador. Para celular, há quatro telas públicas: página institucional, publicação, lista de eventos e evento",
      "rfs": [
        "RF13",
        "RF14",
        "RF15",
        "RF16",
        "RF17",
        "RF18",
        "RF19",
        "RF20"
      ],
      "fonte": "Ata 30/10",
      "links": [
        {
          "rotulo": "Ata 30/10",
          "url": "historico/organizacao_e_planejamento/atas_reunioes/cliente/ata_reuniao_30_10.md"
        }
      ]
    },
    {
      "id": "DEC15",
      "data": "14/11/2026",
      "texto": "Restringir OE2 e CP5 à frequência nas aulas do CECP e às medidas disciplinares, mantendo o acompanhamento do desempenho na escola de origem (RN15) fora do sistema, sem registro de notas nem situação escolar. Era uma premissa da equipe; a coordenação a confirmou em 20/11/2026, porque o CECP não faz esse acompanhamento escolar. Encerra a PEN10",
      "rfs": [
        "RF26",
        "RF27",
        "RF28",
        "RF29"
      ],
      "fonte": "Decisão da equipe sobre as issues #24 e #27, confirmada pelo cliente na ata de 20/11; solução proposta",
      "links": [
        {
          "rotulo": "ata de 20/11",
          "url": "historico/organizacao_e_planejamento/atas_reunioes/cliente/ata_reuniao_20_11.md"
        },
        {
          "rotulo": "solução proposta",
          "url": "visao/contexto/2_solucao_proposta.md"
        }
      ]
    },
    {
      "id": "DEC16",
      "data": "14/11/2026",
      "texto": "RF36, RF37 e RF40 foram incorporados ao RF35, que passa a ser \"Solicitar matrícula online\": eram etapas do formulário, e não operações completas. Os códigos retirados não são reutilizados",
      "rfs": [
        "RF35",
        "RF36",
        "RF37",
        "RF40"
      ],
      "fonte": "Decisão da equipe sobre a issue #28",
      "links": []
    },
    {
      "id": "DEC17",
      "data": "14/11/2026",
      "texto": "RNF04 (preservar histórico) e RNF05 (pedir confirmação) foram retirados: descreviam comportamento funcional já coberto por RN01, DEC02 e pelos critérios dos RFs. Os códigos não são reutilizados",
      "rfs": [
        "RF05",
        "RF06",
        "RF16",
        "RF19",
        "RF24",
        "RF25",
        "RF29",
        "RF33",
        "RF42"
      ],
      "fonte": "Decisão da equipe sobre a issue #29",
      "links": []
    },
    {
      "id": "DEC18",
      "data": "14/11/2026",
      "texto": "A matrícula online é uma pré-matrícula: o interessado envia a solicitação, a coordenação a analisa e a aprovada é efetivada presencialmente, com assinatura dos termos (RN02); só então o aluno é cadastrado pelo RF21",
      "rfs": [
        "RF35",
        "RF42",
        "RF21"
      ],
      "fonte": "Ata 08/10 (pré-matrícula com aprovação presencial); consolidação pedida na issue #24",
      "links": [
        {
          "rotulo": "Ata 08/10",
          "url": "historico/organizacao_e_planejamento/atas_reunioes/cliente/ata_reuniao_09_10.md"
        }
      ]
    },
    {
      "id": "DEC22",
      "data": "10/11/2026",
      "texto": "O tamanho da letra do sistema é mantido, apesar do pedido do José Ivan por letras maiores, porque os demais que viram as telas o acharam adequado. Uma letra maior pode ser avaliada para a página institucional \"Quem somos\", depois do MVP",
      "rfs": [
        "RF13",
        "RF14",
        "RF15",
        "RF16",
        "RF17",
        "RF18",
        "RF19",
        "RF20"
      ],
      "fonte": "Ata 10/11",
      "links": [
        {
          "rotulo": "Ata 10/11",
          "url": "historico/organizacao_e_planejamento/atas_reunioes/cliente/ata_reuniao_10_11.md"
        }
      ]
    },
    {
      "id": "DEC23",
      "data": "14/11/2026",
      "texto": "Alunos inativos aparecem na lista de alunos da turma. Encerra a PEN02",
      "rfs": [
        "RF07"
      ],
      "fonte": "Confirmado pela equipe em 14/11/2026",
      "links": []
    },
    {
      "id": "DEC24",
      "data": "14/11/2026",
      "texto": "Não existe limite de alunos por turma nem regra de inscrição prévia. Encerra a PEN09",
      "rfs": [
        "RF03",
        "RF06"
      ],
      "fonte": "Confirmado pela equipe em 14/11/2026",
      "links": []
    },
    {
      "id": "DEC25",
      "data": "14/11/2026",
      "texto": "Cadastro presencial e matrícula online são fluxos distintos. No cadastro presencial, a coordenação registra um termo único (responsabilidade, uso de imagem e dados). A base é o termo de responsabilidade da ficha de inscrição em papel do CECP, que não tinha cláusulas de imagem nem de dados; a equipe acrescentou essas cláusulas ao termo do sistema, como a RN40 previa. Na matrícula online, os aceites de dados e de imagem continuam separados (RN16). Encerra a PEN03",
      "rfs": [
        "RF21",
        "RF38",
        "RF39"
      ],
      "fonte": "Confirmado pela equipe em 14/11/2026 e confirmado pelo cliente na ata de 20/11; ficha de inscrição do CECP",
      "links": [
        {
          "rotulo": "ficha de inscrição do CECP",
          "url": "visao/escopo/pdf/FICHA%20INSCRIÇÃO%20CECP%201.pdf"
        }
      ]
    },
    {
      "id": "DEC27",
      "data": "21/10/2026, reforçada em 30/10/2026",
      "texto": "O subtítulo do evento é opcional (\"se houver\"). O cliente concordou nas duas reuniões; a ficha do RF17, que o listava como obrigatório, foi corrigida. Encerra a PEN01",
      "rfs": [
        "RF17",
        "RF18"
      ],
      "fonte": "Ata 21/10, ata 30/10",
      "links": [
        {
          "rotulo": "Ata 21/10",
          "url": "historico/organizacao_e_planejamento/atas_reunioes/cliente/ata_reuniao_21_10.md"
        },
        {
          "rotulo": "ata 30/10",
          "url": "historico/organizacao_e_planejamento/atas_reunioes/cliente/ata_reuniao_30_10.md"
        }
      ]
    },
    {
      "id": "DEC28",
      "data": "14/11/2026",
      "texto": "Os usuários da coordenação continuam sendo criados pelo terminal (RN21). A tela de gestão de coordenadores, aprovada no protótipo de 10/11, fica fora do MVP e não vira RF agora. Encerra a PEN20. Revista pela DEC37",
      "rfs": [
        "RF01",
        "RF02"
      ],
      "fonte": "Decisão da equipe em 14/11/2026",
      "links": []
    },
    {
      "id": "DEC29",
      "data": "14/11/2026",
      "texto": "A \"carga normal\" dos RNF06 e RNF08 é de até 10 sessões de coordenação autenticadas e simultâneas, o mesmo número já usado no critério do RNF08. O volume de alunos, turmas e anexos usado no teste é registrado como premissa junto com o resultado. Encerra a PEN16",
      "rfs": [
        "RF02",
        "RF07",
        "RF23"
      ],
      "fonte": "Decisão da equipe em 14/11/2026",
      "links": []
    },
    {
      "id": "DEC31",
      "data": "14/11/2026, prazo definido em 15/11/2026, atualizada em 29/11/2026",
      "texto": "Situação vigente (29/11/2026): backup e HTTPS foram implementados e verificados na Iteração 10 (25 e 26/11/2026), antes do uso com dados reais (implantação): backup diário com 7 cópias locais e cópia cifrada no Google Drive da ONG por 30 dias, procedimento de restauração documentado e HTTPS pela Cloudflare. Registro original (14/11/2026): Backup/recuperação e comunicação segura (HTTPS) foram adiados porque o ambiente de hospedagem e operação ainda não estava definido, impedindo especificar e verificar essas medidas. Na Iteração 10, a equipe detalhará e consolidará os requisitos, incluindo critérios verificáveis para backup e restauração (como frequência, retenção e prazo de recuperação) e para HTTPS. Os requisitos confirmados serão implementados na Iteração 11, antes da entrada em produção com dados reais. Os controles de autenticação e proteção de dados existentes não substituem essas medidas",
      "rfs": [],
      "fonte": "Decisão da equipe em 14/11/2026; prazo definido para a issue #29 em 15/11/2026",
      "links": []
    },
    {
      "id": "DEC32",
      "data": "14/11/2026",
      "texto": "Não haverá migração em lote dos dados existentes. Depois da entrega, a coordenação cadastra aos poucos os alunos ativos pelo próprio sistema (RF21), usando as fichas em papel, com apoio da equipe na primeira semana. Encerra a PEN19. Detalhamento em 29/11/2026: o volume previsto é de mais de 100 alunos ativos. A coordenação é a responsável pelo cadastro, e a equipe apoia; o uso foi liberado na entrega de 26/11/2026 (ata de 26/11). Cada cadastro é conferido pelo processo combinado em 20/11: a ficha é impressa e conferida com o responsável, assinada por ele e pela coordenação e anexada ao aluno. As pendências de documentos ficam visíveis na ficha até serem completadas (ata de 20/11)",
      "rfs": [
        "RF21"
      ],
      "fonte": "Decisão da equipe em 14/11/2026",
      "links": []
    },
    {
      "id": "DEC33",
      "data": "14/11/2026, atualizada em 29/11/2026",
      "texto": "Situação vigente (29/11/2026): a construção dos alunos (RF21 a RF24) foi adiantada para a Iteração 9, e o RF06 foi concluído junto com o RF21. O aceite de RF03, RF06 e RF07 com o cliente aconteceu em 20/11/2026, junto com o de RF21 a RF24, no fluxo integrado (ata de 20/11). Registro original (14/11/2026): Turmas (RF03, RF06 e RF07) foram construídas na Iteração 8, e alunos (RF21 a RF24) ficam para a Iteração 10. RF03 e RF07 estão prontos; RF06 tem a tela e o serviço prontos, mas só termina com o RF21, porque a associação precisa de aluno cadastrado. Até lá, as turmas usam alunos de exemplo. O teste de aceite de RF03, RF06 e RF07 com o cliente passa para a Iteração 10. A equipe chegou a decidir construir turmas e alunos juntos, no mesmo incremento, mas construiu turmas primeiro. Encerra a PEN11",
      "rfs": [
        "RF03",
        "RF06",
        "RF07",
        "RF21"
      ],
      "fonte": "Decisão da equipe em 14/11/2026",
      "links": []
    },
    {
      "id": "DEC34",
      "data": "14/11/2026",
      "texto": "Editar e remover turma, que já existem no código da Iteração 8, ficam fora do MVP e sem acesso pela tela (os links estão desativados na lista de turmas). Editar turma é o RF04, que continua pós-MVP. Remover turma não é requisito: apagar o registro contraria o RF05, que pede inativar a turma preservando o histórico. Antes de liberar essas ações, o RF04 e o RF05 precisam ser detalhados e validados",
      "rfs": [
        "RF03",
        "RF04",
        "RF05"
      ],
      "fonte": "Decisão da equipe em 14/11/2026",
      "links": []
    },
    {
      "id": "DEC35",
      "data": "15/11/2026",
      "texto": "Retirar um aluno de uma turma ou trocá-lo de turma é feito pela edição da ficha do aluno (RF22), porque a turma faz parte da ficha (RN23); o RF06 trata só da associação. A saída do aluno do projeto continua sendo a inativação (RF24), que preserva o histórico. Por isso a sugestão da Unidade 2 de criar um RF \"Remover aluno da turma\" não foi adotada. O novo critério do RF22 foi mostrado e confirmado com a coordenação em 20/11/2026 (ata de 20/11)",
      "rfs": [
        "RF06",
        "RF22",
        "RF24"
      ],
      "fonte": "Decisão da equipe em 15/11/2026, issue #28",
      "links": []
    },
    {
      "id": "DEC36",
      "data": "25/11/2026",
      "texto": "A foto 3x4 deixa de ser um documento à parte na ficha do aluno: o sistema pedia a foto duas vezes, como \"foto do aluno\" e como \"foto 3x4\". Fica só a foto do aluno, que sai na ficha impressa. Correção feita depois da validação de 20/11, sem mudar o que o cliente aprovou",
      "rfs": [
        "RF21",
        "RF22",
        "RF23"
      ],
      "fonte": "Decisão da equipe em 25/11/2026, código da Iteração 10",
      "links": []
    },
    {
      "id": "DEC37",
      "data": "20/11/2026",
      "texto": "Revisa a DEC28: a tela de gestão de coordenadores foi construída antes da reunião de 20/11/2026 (Iteração 9) e integrada na branch main na Iteração 10 (PR #65, 25/11/2026). A conta criada pelo terminal (RN21) tem o perfil Root, e só ela cria contas de coordenador pela tela; um coordenador não acessa essa área. O terminal continua servindo para criar a conta Root e para trocar a senha dela. A tela foi mostrada e usada pela coordenação em 20/11/2026, quando foi criada a conta da Sandra",
      "rfs": [
        "RF01",
        "RF02"
      ],
      "fonte": "ata de 20/11",
      "links": [
        {
          "rotulo": "ata de 20/11",
          "url": "historico/organizacao_e_planejamento/atas_reunioes/cliente/ata_reuniao_20_11.md"
        }
      ]
    }
  ],
  "pen": [
    {
      "id": "PEN12",
      "texto": "Definir o que a aprovação de uma solicitação de matrícula gera: reserva de vaga na turma, prazo para a confirmação presencial e documentos que ficam pendentes. Afeta só a matrícula online (pós-MVP); o cadastro definitivo continua sendo feito pelo RF21",
      "rfs": [
        "RF42"
      ],
      "acao": "Aberta de propósito: o RF42 é pós-MVP (DEC03). Será resolvida com o cliente no detalhamento da matrícula online (CP7), depois da entrega do MVP; até lá não bloqueia nenhum requisito do MVP"
    },
    {
      "id": "PEN13",
      "texto": "Definir quem registra uma medida disciplinar, se a data é a da ocorrência ou a do registro, e o efeito de suspensão e desligamento sobre a matrícula e a turma",
      "rfs": [
        "RF29"
      ],
      "acao": "Confirmar com o cliente no detalhamento de CP5"
    },
    {
      "id": "PEN14",
      "texto": "Definir como as versões dos termos (dados e imagem) são criadas e guardadas, para que o aceite registre a versão vigente",
      "rfs": [
        "RF38",
        "RF39"
      ],
      "acao": "Definir com o cliente junto do modelo de termo (DEC25)"
    },
    {
      "id": "PEN15",
      "texto": "Definir a regra de contagem de faltas do alerta: período (mês, semestre), reinício da contagem e tratamento de faltas justificadas",
      "rfs": [
        "RF28"
      ],
      "acao": "Aberta de propósito: o RF28 é pós-MVP (DEC03). Será resolvida com o cliente no detalhamento de frequência (CP5), depois da entrega do MVP; até lá não bloqueia nenhum requisito do MVP"
    }
  ],
  "pen_enc": [
    {
      "id": "PEN23",
      "texto": "Não há regra nem RF para reativar um aluno inativo (por exemplo, um aluno que volta ao projeto). A lacuna apareceu ao representar o ciclo de vida do aluno",
      "rfs": [
        "RF24"
      ],
      "acao": "Encerrada em 29/11/2026: perguntada em 20/11/2026, a coordenação disse não ter interesse em reativar alunos (ata de 20/11). Não será criado RF de reativação, e o RF24 não muda"
    },
    {
      "id": "PEN10",
      "texto": "Confirmar com o cliente se o acompanhamento previsto em OE2 e CP5 deve se restringir a frequência e medidas disciplinares, como premissa da equipe na DEC15",
      "rfs": [
        "RF26",
        "RF27",
        "RF28",
        "RF29"
      ],
      "acao": "Encerrada em 29/11/2026: a coordenação confirmou a DEC15 em 20/11/2026: o CECP não acompanha o desempenho na escola de origem, e o acompanhamento fica na frequência e nas medidas disciplinares (ata de 20/11)"
    },
    {
      "id": "PEN05",
      "texto": "Data da reunião de priorização (08/10 no texto, 09/10 nos arquivos)",
      "rfs": [],
      "acao": "Encerrada em 03/11/2026: a própria ata registra 08/10/2026; 09/10 é só o nome do arquivo. A DEC01 foi atualizada."
    },
    {
      "id": "PEN21",
      "texto": "RF00 (encerrar sessão) foi construído, mas o teste com o cliente não aparece na transcrição da reunião de 10/11",
      "rfs": [
        "RF00"
      ],
      "acao": "Encerrada em 14/11/2026: a equipe confirmou que o cliente saiu do sistema e voltou à tela de login na reunião de 10/11 (DEC19)"
    },
    {
      "id": "PEN02",
      "texto": "Definir se alunos inativos aparecem na lista da turma",
      "rfs": [
        "RF07"
      ],
      "acao": "Encerrada em 14/11/2026 pela DEC23: alunos inativos aparecem na lista da turma"
    },
    {
      "id": "PEN03",
      "texto": "Conciliar o termo único do cadastro presencial (RN40, RF21) com a regra de que dados e imagem são aceites independentes na matrícula online (RN16, RF38 e RF39)",
      "rfs": [
        "RF21",
        "RF38",
        "RF39"
      ],
      "acao": "Encerrada em 14/11/2026 pela DEC25: são fluxos distintos; termo único no presencial e aceites separados na matrícula online"
    },
    {
      "id": "PEN04",
      "texto": "Completar a data e a fonte da decisão DEC05. A DEC04 passou a ter fonte: o protótipo aprovado em 10/11",
      "rfs": [
        "RF21"
      ],
      "acao": "Encerrada em 14/11/2026: a DEC04 tem fonte no protótipo de 10/11 e a DEC05 tem como fonte a ficha de inscrição do CECP (o modelo do termo)"
    },
    {
      "id": "PEN09",
      "texto": "Regra citada em 30/10 para turmas com limite de 30 alunos e inscrição prévia da pessoa ficou pouco clara",
      "rfs": [
        "RF03",
        "RF06"
      ],
      "acao": "Encerrada em 14/11/2026 pela DEC24: a regra não existe"
    },
    {
      "id": "PEN11",
      "texto": "O cronograma prevê RF06 e RF07 (Iteração 8) antes do cadastro de aluno RF21 (Iteração 10), mas associar aluno à turma depende de aluno cadastrado. O conflito entre CP3 e a autenticação já não bloqueia: as duas partes foram aceitas juntas em 10/11 (DEC19)",
      "rfs": [
        "RF01",
        "RF02",
        "RF06",
        "RF07",
        "RF13",
        "RF21"
      ],
      "acao": "Encerrada em 14/11/2026 pela DEC33: turmas na Iteração 8; RF06 termina junto com o RF21"
    },
    {
      "id": "PEN01",
      "texto": "O subtítulo do evento é opcional (\"se houver\") nas reuniões de 21/10 e 30/10, mas a ficha do RF17 o lista entre as entradas obrigatórias",
      "rfs": [
        "RF17",
        "RF18"
      ],
      "acao": "Encerrada em 14/11/2026 pela DEC27: subtítulo opcional no RF17 e no RF18"
    },
    {
      "id": "PEN08",
      "texto": "O cliente deve enviar a logo atualizada. O retorno da Sandra sobre as telas de CP3 foi positivo, conforme relatado em 10/11 (ata); falta o retorno das demais pessoas sobre as telas de acesso, turmas, alunos e coordenadores (DEC20)",
      "rfs": [
        "RF13",
        "RF14",
        "RF15",
        "RF16",
        "RF17",
        "RF18",
        "RF19",
        "RF20"
      ],
      "acao": "Encerrada em 14/11/2026: o cliente enviou a logo atualizada e o retorno das demais pessoas sobre as telas, sem ajustes pedidos (confirmado pela equipe)"
    },
    {
      "id": "PEN16",
      "texto": "Definir a \"carga normal\" dos RNF06 e RNF08: número de usuários simultâneos, volume de alunos e anexos e operações mais frequentes",
      "rfs": [
        "RF02",
        "RF07",
        "RF23"
      ],
      "acao": "Encerrada em 14/11/2026 pela DEC29: até 10 sessões de coordenação simultâneas"
    },
    {
      "id": "PEN20",
      "texto": "A tela de gestão de coordenadores (criar coordenador com nome, usuário, perfil, situação e senha inicial) foi prototipada e aprovada, mas não tem RF. Hoje o usuário é criado pelo terminal, e a RN21 fala só de um usuário administrador padrão",
      "rfs": [
        "RF01",
        "RF02"
      ],
      "acao": "Encerrada em 14/11/2026 pela DEC28: a criação de coordenadores continua pelo terminal"
    },
    {
      "id": "PEN22",
      "texto": "Não há ata nem gravação publicada da reunião em que acesso, turmas e alunos (RF00 a RF07 e RF21 a RF24) foram detalhados, embora as fichas e as regras RN17 a RN24 e RN35 a RN48 citem \"a reunião\"",
      "rfs": [
        "RF00",
        "RF01",
        "RF02",
        "RF03",
        "RF06",
        "RF07",
        "RF21",
        "RF22",
        "RF23",
        "RF24"
      ],
      "acao": "Encerrada em 14/11/2026: não houve gravação nem ata do detalhamento; o resultado foi validado pelo cliente no protótipo aprovado em 10/11 (confirmado pela equipe). O protótipo foi apresentado tela a tela, explicando o fluxo que a coordenação faria em cada uma"
    },
    {
      "id": "PEN18",
      "texto": "Atas anteriores à renumeração citam códigos de RF que hoje têm outro significado. Falta uma tabela de correspondência entre a numeração antiga e a atual",
      "rfs": [],
      "acao": "Encerrada em 14/11/2026: a tabela de correspondência está em Documentos arquivados, e as atas que usam a numeração antiga (cliente 24/09 e equipe 26/09) têm um aviso apontando para ela"
    },
    {
      "id": "PEN06",
      "texto": "Reconciliar as notas de esforço da seção 5 da priorização com a posição de esforço da matriz final (30 RFs divergem do arredondamento do ET) e documentar a regra de desempate quando a moda dos votos empata",
      "rfs": [],
      "acao": "Encerrada em 14/11/2026 com a regra registrada na priorização: a posição da matriz é a vigente; desempate pelo maior valor"
    },
    {
      "id": "PEN07",
      "texto": "Confirmar as datas das reuniões de 21/10 (detalhamento) e 30/10 (design do usuário), deduzidas dos nomes de arquivo e da data de publicação do vídeo",
      "rfs": [],
      "acao": "Encerrada em 14/11/2026: a equipe confirmou as datas de 21/10 e 30/10; as atas e as evidências foram corrigidas"
    },
    {
      "id": "PEN17",
      "texto": "Backup, recuperação de dados e comunicação segura (HTTPS) foram recusados na página de ajustes por \"já haver proteção de dados\", mas proteção de senha não garante recuperar dados perdidos",
      "rfs": [],
      "acao": "Encerrada em 14/11/2026 pela DEC31: a equipe decidiu não incluir esses RNFs agora"
    },
    {
      "id": "PEN19",
      "texto": "Planejar a carga inicial dos dados existentes: volume de fichas a migrar, quem da coordenação faz a digitação, quem da equipe apoia e como os dados são conferidos",
      "rfs": [],
      "acao": "Encerrada em 14/11/2026 pela DEC32: a coordenação cadastra os alunos ativos aos poucos, pelo sistema"
    }
  ],
  "its": [
    {
      "nome": "Iteração 0",
      "periodo": "28/08/2026 - 19/09/2026",
      "foco": "Entrega unidade 1 (08/09)",
      "entregas": "Documento de visão versão 1.1 e git pages",
      "rfs": [],
      "situacao": "Concluída. Unidade 1 entregue. Reunião realizada em 17/09 (ata)"
    },
    {
      "nome": "Iteração 1",
      "periodo": "20/09/2026 - 27/09/2026",
      "foco": "Planejamento de Requisitos: Elicitação e ajuste da lista de RFs e RNFs, preparação para validação",
      "entregas": "Atualização da documentação do git pages com a prévia dos principais requisitos",
      "rfs": [],
      "situacao": "Concluída. Reuniões realizadas em 22/09, 24/09 (primeira priorização MoSCoW) e 26/09 (atas)"
    },
    {
      "nome": "Iteração 2",
      "periodo": "28/09/2026 - 04/10/2026",
      "foco": "Planejamento de Requisitos: Validação final da lista de RFs e RNFs (29/09); avaliação de valor de negócio com o cliente e de esforço técnico pela equipe; construção da matriz 4×4; definição do MVP",
      "entregas": "Lista validada de RFs/RNFs; matriz 4×4 de priorização; lista de RFs selecionados para o MVP",
      "rfs": [],
      "situacao": "Concluída. A votação de esforço da equipe ocorreu em 26/09; a matriz e o MVP foram refeitos depois (DEC03)"
    },
    {
      "nome": "Iteração 3",
      "periodo": "05/10/2026 - 11/10/2026",
      "foco": "Planejamento de Requisitos: definição do backlog, DoR e DoD com base no MVP validado; preparação da documentação para a entrega da Unidade 2",
      "entregas": "Backlog, DoR e DoD definidos",
      "rfs": [],
      "situacao": "Concluída. Nova priorização com o cliente em 08/10 (ata, DEC03); DoR e DoD escritos em 10/10"
    },
    {
      "nome": "Iteração 4",
      "periodo": "12/10/2026 - 18/10/2026",
      "foco": "Entrega da Unidade 2 (13/10)",
      "entregas": "Documento de visão versão 1.2; requisitos detalhados de turmas e conteúdo institucional/eventos",
      "rfs": [],
      "situacao": "Concluída. Unidade 2 entregue. Nenhuma reunião com o cliente registrada"
    },
    {
      "nome": "Iteração 5",
      "periodo": "19/10/2026 - 25/10/2026",
      "foco": "Planejamento: detalhamento dos requisitos do módulo público (publicações e eventos)\n\nDesign do Usuário: Protótipo da tela de publicação, edição e consulta de conteúdo institucional e eventos; protótipo inicial das telas de turmas (cadastro de turma, RF03, e lista de alunos da turma, RF07)\n\nConstrução: início da implementação do módulo de conteúdo institucional/eventos",
      "entregas": "Detalhamento de RF13 a RF20 com o cliente; protótipo de RF13 a RF20 pronto para avaliação",
      "rfs": [
        "RF13",
        "RF14",
        "RF15",
        "RF16",
        "RF17",
        "RF18",
        "RF19",
        "RF20"
      ],
      "situacao": "Concluída. Detalhamento de RF13 a RF20 com o cliente em 21/10 (ata)"
    },
    {
      "nome": "Iteração 6",
      "periodo": "26/10/2026 - 01/11/2026",
      "foco": "Planejamento: detalhamento de todos os requisitos restantes do MVP\n\nDesign do Usuário: avaliação do protótipo de RF13 a RF20 com o cliente e ajustes\n\nConstrução: implementação de RF13 a RF20 após a aprovação do protótipo",
      "entregas": "Protótipo de RF13 a RF20 aprovado pelo cliente; RF13 a RF20 em construção",
      "rfs": [
        "RF13",
        "RF14",
        "RF15",
        "RF16",
        "RF17",
        "RF18",
        "RF19",
        "RF20"
      ],
      "situacao": "Concluída. Protótipo de CP3 aprovado e MVP validado em 30/10 (ata, DEC03)"
    },
    {
      "nome": "Iteração 7",
      "periodo": "02/11/2026 - 08/11/2026",
      "foco": "Design do Usuário: prototipação das telas de autenticação, avaliação com o cliente na reunião da iteração e ajustes\n\nConstrução: implementação dos RF00, RF01 e RF02, pré-requisito das ações da coordenação em RF13 a RF24\n\nTransição: teste de aceite dos requisitos implementados nesta construção",
      "entregas": "RF00, RF01 e RF02 implementados e testados",
      "rfs": [
        "RF00",
        "RF01",
        "RF02"
      ],
      "situacao": "Concluída.\nConstruído: RF00 a RF02 (e RF13 a RF20, vindos da Iteração 6).\nTestado internamente: testes automatizados de autenticação e de conteúdo e eventos.\nAceito pelo cliente: RF00 a RF02 e RF13 a RF20 em 10/11, já no início da Iteração 8 (ata de 10/11).\nTransferido: nada"
    },
    {
      "nome": "Iteração 8",
      "periodo": "09/11/2026 - 15/11/2026",
      "foco": "Design do Usuário: prototipação das telas de gestão de turmas, avaliação com o cliente e ajustes\n\nConstrução: implementação dos RF03, RF06 e RF07\n\nTransição: teste de aceite dos requisitos implementados nesta construção; treinamento inicial e capacitação da ONG",
      "entregas": "RF03, RF06 e RF07 implementados e testados",
      "rfs": [
        "RF03",
        "RF06",
        "RF07"
      ],
      "situacao": "Concluída em parte.\nDesign do Usuário: protótipo de turmas (RF03, RF06 e RF07) e de alunos (RF21 a RF24) aprovado em 10/11 (ata de 10/11).\nConstruído: RF03 e RF07; RF06 em parte, porque a gravação do aluno dependia do RF21 (DEC33). Ajustes de 15/11: imagem em tela cheia (RF15 e RF20, pedido de 10/11), menu da coordenação e correção da edição de evento (RF18).\nTestado internamente: testes automatizados de turmas.\nAceito pelo cliente: nada nas datas previstas (12/11 e 13/11).\nTransferido: teste de aceite de RF03, RF06 e RF07, reaprovação dos ajustes de 15/11 e capacitação da ONG; foram feitos em 20/11, na Iteração 9"
    },
    {
      "nome": "Iteração 9",
      "periodo": "16/11/2026 - 22/11/2026",
      "foco": "Entrega da unidade 3 (17/11)\n\nConstrução: sem requisitos novos do MVP; a matrícula online (RF35, RF38 e RF39) é incremento pós-MVP e só entra se houver capacidade e validação do cliente (DEC03)",
      "entregas": "Nova versão do documento de visão 1.3; issues anteriores fechadas",
      "rfs": [],
      "situacao": "Concluída, com mudança no plano. Unidade 3 entregue em 17/11.\nConstruído: RF21 a RF24 e conclusão do RF06, adiantados da Iteração 10; tela de gestão de coordenadores pela conta Root (DEC37).\nTestado internamente: testes automatizados de alunos e de turmas.\nAceito pelo cliente: o MVP completo em 20/11, sem pedidos de ajuste, incluindo o termo único e os ajustes de 15/11. O sistema rodava no computador da equipe, por um túnel (ata de 20/11).\nCapacitação: a coordenação criou uma turma e cadastrou uma aluna sozinha, na mesma reunião.\nTransferido: nada. A matrícula online não entrou, como previsto"
    },
    {
      "nome": "Iteração 10",
      "periodo": "23/11/2026 - 29/11/2026",
      "foco": "Design do Usuário: protótipo da ficha do aluno, avaliação com o cliente e ajustes\n\nConstrução: cadastro, edição, consulta e inativação do aluno (ficha do aluno), e conclusão de RF06 com a gravação da associação aluno–turma. A remoção de dados (RF25) é pós-MVP\n\nTransição: teste de aceite de RF03, RF06 e RF07, vindos da Iteração 8; capacitação inicial da ONG; início do cadastro dos alunos ativos pela própria coordenação, pelo sistema, com apoio da equipe (DEC32); testes de segurança; testes de aceite do MVP completo; validação com a coordenação em 26/11 ou 27/11; treinamento final",
      "entregas": "MVP concluído e validado; ficha de aluno funcional, com cadastro e histórico; coordenação pronta para cadastrar os alunos ativos pelo sistema",
      "rfs": [
        "RF21",
        "RF22",
        "RF23",
        "RF24"
      ],
      "situacao": "Concluída, com mudança no plano: a validação já tinha sido feita em 20/11, e a iteração ficou para a implantação.\nConstruído: código integrado na `main` em 25/11 (PR #65); publicação em `sistema.centroesportivocecp.org` com HTTPS; correções de produção (issues #81 a #85 e #87, PRs #86 e #88); backup diário com cópia cifrada no Google Drive da ONG.\nTestado internamente: 517 testes automatizados; teste de carga em 25 e 26/11; testes de reinício e de desligamento (implantação).\nAceito pelo cliente: entrega do servidor na sede da ONG e dos acessos em 26/11, com orientações de uso (ata de 26/11).\nTransferido: o cadastro dos alunos ativos pela coordenação (DEC32) e o retorno de uso, que leva à fase 2, ficam para depois da entrega"
    },
    {
      "nome": "Iteração 11",
      "periodo": "30/11/2026 - 01/12/2026",
      "foco": "Entrega da unidade 4 (01/12)\n\nTransição: correções a partir da validação de 26/11 ou 27/11, nova execução dos testes afetados e confirmação dos ajustes com o cliente por WhatsApp ou reunião curta; último deploy; finalização do projeto. A janela é curta (28/11 a 01/12): só entram correções, sem funcionalidade nova",
      "entregas": "Última versão do documento de visão 1.4; projeto entregue",
      "rfs": [],
      "situacao": "Em andamento.\nCorreções: como o MVP foi validado em 20/11 sem pedidos de ajuste, a janela de correções prevista não precisou ser usada.\nBackup e HTTPS: a DEC31 os previa para esta iteração, mas foram feitos na Iteração 10 (implantação).\nFalta: documentação final e entrega da Unidade 4 em 01/12"
    }
  ],
  "cron_nota": "Critério de transição entre fases: as macrofases de Design, Construção e Transição do RAD só entram em foco a partir da Iteração 5, após a validação formal dos requisitos, priorização via matriz 4×4, definição do MVP e formalização do backlog/DoR/DoD na Entrega da Unidade 2 (13/10). Até lá, o esforço da equipe está inteiramente concentrado em Planejamento de Requisitos. O cronograma é uma previsão e que pode sofrer mudanças no decorrer do desenvolvimento para melhor adequação do projeto.",
  "cron_data": "29/11/2026",
  "alertas": []
};
