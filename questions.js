/* questions.js
 * Banco de perguntas do "Desafio da Acentuação".
 * Cada pergunta tem: enunciado, 4 alternativas, índice da correta (0-3)
 * e uma explicação curta da regra de acentuação envolvida.
 */

const QUESTIONS = [
  {
    question: "Qual palavra está corretamente escrita?",
    options: ["Arvore", "Árvore", "Arvóre", "Árvoré"],
    correct: 1,
    explanation: "Árvore é proparoxítona (ÁR-vo-re). Toda proparoxítona é acentuada, sem exceção."
  },
  {
    question: "Qual palavra está corretamente acentuada?",
    options: ["Cafe", "Café", "Cafê", "Cáfe"],
    correct: 1,
    explanation: "Café recebe acento porque é uma oxítona terminada em 'e'."
  },
  {
    question: "Qual palavra está correta?",
    options: ["Lapis", "Lápis", "Lápís", "Lápiis"],
    correct: 1,
    explanation: "Lápis é paroxítona terminada em 'is', por isso recebe acento."
  },
  {
    question: "Qual palavra é oxítona?",
    options: ["Mesa", "Sofá", "Lápis", "Fácil"],
    correct: 1,
    explanation: "Sofá é oxítona: a sílaba tônica é a última (so-FÁ), terminada em 'a'."
  },
  {
    question: "Qual palavra é paroxítona?",
    options: ["Café", "Lápis", "Jacaré", "Sofá"],
    correct: 1,
    explanation: "Lápis é paroxítona: a sílaba tônica é a penúltima (LÁ-pis)."
  },
  {
    question: "Qual palavra é proparoxítona?",
    options: ["Lâmpada", "Papel", "Café", "Hotel"],
    correct: 0,
    explanation: "Lâmpada é proparoxítona. Toda proparoxítona é acentuada."
  },
  {
    question: "Toda palavra proparoxítona é:",
    options: ["Nunca acentuada", "Sempre acentuada", "Apenas às vezes", "Monossílaba"],
    correct: 1,
    explanation: "Não existe proparoxítona sem acento gráfico. É a regra mais simples da acentuação."
  },
  {
    question: "Qual palavra é um monossílabo tônico?",
    options: ["De", "Pé", "Em", "Me"],
    correct: 1,
    explanation: "Pé é monossílabo tônico terminado em 'e', por isso é acentuado."
  },
  {
    question: "Qual palavra está incorreta?",
    options: ["Pêssego", "Tênis", "Juri", "Óculos"],
    correct: 2,
    explanation: "O certo é 'júri': paroxítona terminada em 'i', que recebe acento."
  },
  {
    question: "\"Café\" recebe acento porque é:",
    options: ["Paroxítona", "Oxítona terminada em \"e\"", "Proparoxítona", "Monossílabo"],
    correct: 1,
    explanation: "Café recebe acento porque é uma oxítona terminada em 'e'."
  },
  {
    question: "Qual palavra possui hiato?",
    options: ["País", "Caixa", "Feira", "Roupa"],
    correct: 0,
    explanation: "País recebe acento por apresentar hiato: o 'i' tônico forma sílaba separada do 'a'."
  },
  {
    question: "Qual palavra possui hiato?",
    options: ["Baú", "Ouro", "Leite", "Noite"],
    correct: 0,
    explanation: "Baú tem hiato: o 'u' tônico, sozinho na sílaba, vem depois de 'a'."
  },
  {
    question: "Qual palavra perdeu o acento com o Novo Acordo Ortográfico?",
    options: ["Ideia", "Pôde", "Tênis", "Café"],
    correct: 0,
    explanation: "Paroxítonas com ditongo aberto 'ei'/'oi' (como ideia) deixaram de ser acentuadas."
  },
  {
    question: "Qual palavra perdeu o acento?",
    options: ["Jiboia", "Pêssego", "Fácil", "Herói"],
    correct: 0,
    explanation: "Jiboia é paroxítona com ditongo aberto 'oi' e, pelo acordo ortográfico, não é mais acentuada."
  },
  {
    question: "Qual palavra está correta?",
    options: ["Herói", "Heroi", "Heroí", "Héroi"],
    correct: 0,
    explanation: "Herói é oxítona terminada em ditongo aberto 'ói', e oxítonas assim continuam acentuadas."
  },
  {
    question: "Qual palavra está correta?",
    options: ["Pássaro", "Passaro", "Passáro", "Pássaró"],
    correct: 0,
    explanation: "Pássaro é proparoxítona. Toda proparoxítona é acentuada."
  },
  {
    question: "Qual palavra é acentuada por ser paroxítona terminada em \"is\"?",
    options: ["Lápis", "Sofá", "Café", "Jacaré"],
    correct: 0,
    explanation: "Lápis é paroxítona terminada em 'is', o que exige acento gráfico."
  },
  {
    question: "Qual palavra é acentuada por ser paroxítona terminada em \"us\"?",
    options: ["Vírus", "Papel", "Hotel", "Café"],
    correct: 0,
    explanation: "Vírus é paroxítona terminada em 'us', por isso recebe acento."
  },
  {
    question: "Qual palavra recebe acento por hiato?",
    options: ["Saída", "Caixa", "Feira", "Roupa"],
    correct: 0,
    explanation: "Saída tem hiato: o 'í' tônico forma sílaba sozinho depois do 'a'."
  },
  {
    question: "Qual palavra recebe acento por hiato?",
    options: ["Saúde", "Causa", "Coisa", "Louça"],
    correct: 0,
    explanation: "Saúde tem hiato: o 'ú' tônico é isolado em sua própria sílaba."
  },
  {
    question: "Qual palavra possui acento diferencial?",
    options: ["Pôde", "Pode", "Casa", "Mesa"],
    correct: 0,
    explanation: "Pôde (passado) leva acento diferencial para não ser confundido com 'pode' (presente)."
  },
  {
    question: "Qual palavra possui acento diferencial?",
    options: ["Pôr", "Por", "Com", "Sem"],
    correct: 0,
    explanation: "Pôr (verbo) recebe acento diferencial para se distinguir de 'por' (preposição)."
  },
  {
    question: "Qual palavra está correta?",
    options: ["Tênue", "Tenue", "Tênúe", "Tenué"],
    correct: 0,
    explanation: "Tênue é proparoxítona (TÊ-nu-e). Toda proparoxítona é acentuada."
  },
  {
    question: "Qual palavra é proparoxítona?",
    options: ["Médico", "Papel", "Sofá", "Hotel"],
    correct: 0,
    explanation: "Médico é proparoxítona (MÉ-di-co), por isso é acentuada."
  },
  {
    question: "Qual palavra está correta?",
    options: ["Elétrico", "Eletrico", "Elétríco", "Eletríco"],
    correct: 0,
    explanation: "Elétrico é proparoxítona. Toda proparoxítona é acentuada."
  },
  {
    question: "Qual palavra está correta?",
    options: ["Lógica", "Logica", "Lógíca", "Logíca"],
    correct: 0,
    explanation: "Lógica é proparoxítona. Toda proparoxítona é acentuada."
  },
  {
    question: "Qual palavra está correta?",
    options: ["Física", "Fisica", "Físíca", "Fisíca"],
    correct: 0,
    explanation: "Física é proparoxítona. Toda proparoxítona é acentuada."
  },
  {
    question: "Qual palavra está correta?",
    options: ["Química", "Quimica", "Químíca", "Quimíca"],
    correct: 0,
    explanation: "Química é proparoxítona. Toda proparoxítona é acentuada."
  },
  {
    question: "Qual regra explica a acentuação de \"lâmpada\"?",
    options: ["Oxítona", "Paroxítona", "Proparoxítona", "Hiato"],
    correct: 2,
    explanation: "Lâmpada é uma proparoxítona. Toda proparoxítona é acentuada."
  },
  {
    question: "Qual alternativa contém apenas palavras corretamente acentuadas?",
    options: [
      "Árvore, Juízo, Matemática, Café",
      "Arvore, Juízo, Matematica, Café",
      "Árvore, Juizo, Matemática, Cafe",
      "Arvore, Juizo, Matematica, Cafe"
    ],
    correct: 0,
    explanation: "Árvore e Matemática são proparoxítonas, Juízo tem hiato e Café é oxítona terminada em 'e' — todas seguem regras diferentes, mas todas exigem acento."
  }
];
