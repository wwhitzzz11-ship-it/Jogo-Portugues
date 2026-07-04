/* questions.js
 * Banco de perguntas do "Desafio da Acentuação".
 * 30 perguntas divididas em 3 níveis de dificuldade:
 *   - facil    (10 perguntas): reconhecimento básico
 *   - medio    (10 perguntas): aplicação das regras
 *   - dificil  (10 perguntas): comparação, exceções e interpretação
 *
 * Cada pergunta tem: difficulty, question, options, correct (índice 0-3)
 * e explanation (regra de acentuação envolvida).
 */

const QUESTIONS = [

  /* =========================================================
     🟢 FÁCIL — reconhecimento básico (10 perguntas)
     ========================================================= */
  {
    difficulty: "facil",
    question: "Qual palavra está corretamente escrita?",
    options: ["Arvore", "Árvore", "Arvóre", "Árvoré"],
    correct: 1,
    explanation: "Árvore é proparoxítona (ÁR-vo-re). Toda proparoxítona é acentuada, sem exceção."
  },
  {
    difficulty: "facil",
    question: "Qual palavra está corretamente acentuada?",
    options: ["Cafe", "Café", "Cafê", "Cáfe"],
    correct: 1,
    explanation: "Café recebe acento porque é uma oxítona terminada em 'e'."
  },
  {
    difficulty: "facil",
    question: "Qual destas palavras é oxítona?",
    options: ["Sofá", "Mesa", "Túnel", "Álbum"],
    correct: 0,
    explanation: "Sofá é oxítona: a sílaba tônica é a última (so-FÁ), terminada em 'a'."
  },
  {
    difficulty: "facil",
    question: "Qual destas palavras é paroxítona?",
    options: ["Juízo", "Café", "Sofá", "Pássaro"],
    correct: 0,
    explanation: "Juízo é paroxítona: a sílaba tônica é a penúltima (ju-Í-zo), e ainda apresenta hiato."
  },
  {
    difficulty: "facil",
    question: "Qual destas palavras é proparoxítona?",
    options: ["Pássaro", "Jacaré", "Hotel", "Papel"],
    correct: 0,
    explanation: "Pássaro é proparoxítona (PÁS-sa-ro). Toda proparoxítona é acentuada."
  },
  {
    difficulty: "facil",
    question: "Qual palavra é um monossílabo tônico corretamente acentuado?",
    options: ["Se", "Só", "Dos", "Um"],
    correct: 1,
    explanation: "Só é monossílabo tônico terminado em 'o', por isso recebe acento."
  },
  {
    difficulty: "facil",
    question: "Qual destas palavras apresenta hiato?",
    options: ["Baú", "Ouro", "Cauda", "Ouvir"],
    correct: 0,
    explanation: "Baú tem hiato: o 'u' tônico forma sílaba sozinho, separado do 'a' anterior."
  },
  {
    difficulty: "facil",
    question: "Qual destas palavras está sem o acento que deveria ter?",
    options: ["Historia", "Café", "Sofá", "Baú"],
    correct: 0,
    explanation: "O certo é 'História': paroxítona terminada em ditongo crescente 'ia', por isso é acentuada."
  },
  {
    difficulty: "facil",
    question: "Qual alternativa apresenta a grafia correta da palavra?",
    options: ["Juizo", "Juízo", "Juìzo", "Juízó"],
    correct: 1,
    explanation: "Juízo é paroxítona com hiato: o 'í' tônico forma sílaba separada do 'u'."
  },
  {
    difficulty: "facil",
    question: "Qual palavra recebe acento por apresentar hiato?",
    options: ["País", "Pausa", "Caixa", "Feira"],
    correct: 0,
    explanation: "País é acentuado por hiato: o 'í' tônico rompe o que seria um ditongo com o 'a'."
  },

  /* =========================================================
     🟡 MÉDIO — aplicação das regras (10 perguntas)
     ========================================================= */
  {
    difficulty: "medio",
    question: "Por que a palavra \"caráter\" recebe acento?",
    options: [
      "Oxítona terminada em 'r'",
      "Paroxítona terminada em 'r'",
      "Proparoxítona",
      "Apresenta hiato"
    ],
    correct: 1,
    explanation: "Caráter é paroxítona terminada em 'r' (ca-RÁ-ter), e essa terminação exige acento."
  },
  {
    difficulty: "medio",
    question: "Como se classifica a palavra \"bíceps\" quanto à acentuação?",
    options: ["Oxítona", "Paroxítona", "Proparoxítona", "Monossílabo tônico"],
    correct: 1,
    explanation: "Bíceps é paroxítona terminada em 'ps' (BÍ-ceps), terminação que exige acento gráfico."
  },
  {
    difficulty: "medio",
    question: "Qual destas palavras é oxítona com ditongo aberto e continua acentuada mesmo após o Novo Acordo Ortográfico?",
    options: ["Herói", "Jiboia", "Ideia", "Boia"],
    correct: 0,
    explanation: "Herói é oxítona terminada em ditongo aberto 'ói'; oxítonas assim continuam acentuadas. As demais são paroxítonas que perderam o acento."
  },
  {
    difficulty: "medio",
    question: "Qual é o motivo da acentuação da palavra \"frequência\"?",
    options: [
      "Hiato entre 'e' e 'i'",
      "Proparoxítona",
      "Paroxítona terminada em ditongo crescente 'ia'",
      "Oxítona terminada em 'a'"
    ],
    correct: 2,
    explanation: "Frequência é paroxítona terminada em ditongo crescente 'ia' (fre-QUÊN-cia), por isso é acentuada."
  },
  {
    difficulty: "medio",
    question: "A palavra \"linguística\" é acentuada porque é:",
    options: ["Oxítona", "Paroxítona", "Proparoxítona", "Monossílabo tônico"],
    correct: 2,
    explanation: "Linguística é proparoxítona (lin-GUÍS-ti-ca). Toda proparoxítona é acentuada."
  },
  {
    difficulty: "medio",
    question: "O que \"espécie\" e \"série\" têm em comum quanto à acentuação?",
    options: [
      "Ambas são proparoxítonas",
      "Ambas são paroxítonas terminadas em ditongo crescente",
      "Ambas apresentam hiato",
      "Ambas têm acento diferencial"
    ],
    correct: 1,
    explanation: "Espécie e série são paroxítonas terminadas em ditongo crescente ('ie'), regra que exige acento."
  },
  {
    difficulty: "medio",
    question: "Qual alternativa apresenta duas proparoxítonas?",
    options: [
      "Acadêmico e Econômico",
      "Café e Sofá",
      "Pôde e Pôr",
      "Saída e Raízes"
    ],
    correct: 0,
    explanation: "Acadêmico e Econômico são proparoxítonas (a-ca-DÊ-mi-co / e-co-NÔ-mi-co), sempre acentuadas."
  },
  {
    difficulty: "medio",
    question: "Por que \"pôde\" recebe acento circunflexo?",
    options: [
      "Para diferenciar do presente 'pode'",
      "Porque é proparoxítona",
      "Porque é oxítona",
      "Porque apresenta hiato"
    ],
    correct: 0,
    explanation: "Pôde leva acento diferencial para não ser confundido com 'pode', do presente do indicativo."
  },
  {
    difficulty: "medio",
    question: "Assinale a alternativa correta sobre o acento em \"pôr\":",
    options: [
      "É acento diferencial que distingue o verbo 'pôr' da preposição 'por'",
      "É acento por proparoxítona",
      "É acento por hiato",
      "É acento por ser oxítona terminada em 'r'"
    ],
    correct: 0,
    explanation: "Pôr recebe acento diferencial para se distinguir da preposição 'por'."
  },
  {
    difficulty: "medio",
    question: "Qual regra explica a acentuação de \"saída\" e \"raízes\"?",
    options: ["Proparoxítona", "Hiato ('í' tônico após vogal)", "Oxítona", "Ditongo"],
    correct: 1,
    explanation: "Saída e raízes têm hiato: o 'í' tônico forma sílaba isolada, separada da vogal anterior."
  },

  /* =========================================================
     🔴 DIFÍCIL — comparação, exceções e interpretação (10 perguntas)
     ========================================================= */
  {
    difficulty: "dificil",
    question: "Qual alternativa apresenta apenas palavras acentuadas pela mesma regra (proparoxítona)?",
    options: [
      "Médico, Público, Sábado, Ônibus",
      "Médico, Café, Sofá, Pássaro",
      "Médico, País, Baú, Saúde",
      "Médico, Pôde, Pôr, Herói"
    ],
    correct: 0,
    explanation: "Médico, Público, Sábado e Ônibus são todas proparoxítonas, sempre acentuadas pela mesma regra."
  },
  {
    difficulty: "dificil",
    question: "Qual destas grafias está incorreta segundo o Novo Acordo Ortográfico (não deveria mais ter acento)?",
    options: ["Jibóia", "Herói", "Vírus", "Caráter"],
    correct: 0,
    explanation: "Jiboia é paroxítona com ditongo aberto 'oi' e perdeu o acento com o Acordo Ortográfico. As demais seguem regras que continuam válidas."
  },
  {
    difficulty: "dificil",
    question: "Em qual frase todas as palavras estão corretamente acentuadas?",
    options: [
      "A série possui um caráter tênue e frágil.",
      "A serie possui um carater tenue e fragil.",
      "A série possui um caráter tenue e frágil.",
      "A série possui um carater tênue e frágil."
    ],
    correct: 0,
    explanation: "Série, caráter, tênue e frágil são paroxítonas que exigem acento pelas regras já estudadas; só a primeira frase está toda correta."
  },
  {
    difficulty: "dificil",
    question: "Qual alternativa contém apenas paroxítonas?",
    options: [
      "Túnel, Amável, Repórter, Caráter",
      "Túnel, Café, Sofá, Também",
      "Repórter, Herói, País, Vírus",
      "Caráter, Médico, Único, Público"
    ],
    correct: 0,
    explanation: "Túnel, Amável, Repórter e Caráter são paroxítonas terminadas em 'l' ou 'r', terminações que exigem acento."
  },
  {
    difficulty: "dificil",
    question: "Qual conjunto apresenta somente palavras acentuadas por hiato?",
    options: [
      "Saída, Raízes, Juízo, Baú",
      "Saída, Herói, Pôde, Vírus",
      "Raízes, Caráter, Tórax, Bíceps",
      "Juízo, Médico, Público, Ônibus"
    ],
    correct: 0,
    explanation: "Saída, Raízes, Juízo e Baú são acentuadas por apresentarem hiato: a vogal tônica forma sílaba isolada."
  },
  {
    difficulty: "dificil",
    question: "Qual alternativa NÃO apresenta nenhum erro de acentuação?",
    options: [
      "Herói, Vírus, Caráter, Tórax",
      "Heroi, Vírus, Caráter, Tórax",
      "Herói, Vírus, Carater, Tórax",
      "Herói, Vírus, Caráter, Torax"
    ],
    correct: 0,
    explanation: "Herói, Vírus, Caráter e Tórax seguem, cada uma, sua própria regra de acentuação e estão todas corretas apenas na primeira alternativa."
  },
  {
    difficulty: "dificil",
    question: "Qual par de palavras é acentuado pela mesma regra?",
    options: [
      "País e Baú",
      "País e Herói",
      "Baú e Pôde",
      "Herói e Pôr"
    ],
    correct: 0,
    explanation: "País e Baú são acentuados pela mesma regra: hiato, com a vogal tônica isolada em sua própria sílaba."
  },
  {
    difficulty: "dificil",
    question: "Assinale a frase em que o acento diferencial está corretamente empregado:",
    options: [
      "Ele não pôde vir, pois teve que pôr a mesa.",
      "Ele não pode vir, pois teve que por a mesa.",
      "Ele não pôde vir, pois teve que por a mesa.",
      "Ele não pode vir, pois teve que pôr a mesa."
    ],
    correct: 0,
    explanation: "Pôde (passado) e pôr (verbo) exigem acento diferencial para não serem confundidos com 'pode' (presente) e 'por' (preposição)."
  },
  {
    difficulty: "dificil",
    question: "Qual alternativa apresenta um ditongo, e não um hiato?",
    options: ["Herói", "Saída", "Raízes", "Juízo"],
    correct: 0,
    explanation: "Herói tem ditongo ('ói', as duas vogais na mesma sílaba); as outras três apresentam hiato (vogais em sílabas separadas)."
  },
  {
    difficulty: "dificil",
    question: "Leia o trecho: \"O caráter do herói era tênue, mas sua força vinha da série de provações que viveu.\" Quantas palavras acentuadas há nesse trecho?",
    options: ["3", "4", "5", "6"],
    correct: 1,
    explanation: "São 4 palavras acentuadas no trecho: caráter, herói, tênue e série."
  }
];
