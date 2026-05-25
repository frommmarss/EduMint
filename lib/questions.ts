export interface Question {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number; // index of correct option (0-based)
  topic: string;
}

/**
 * EduMint Grammar Assessment — Secondary Education Level
 *
 * To expand the curriculum, simply add more Question objects to this array.
 * The quiz engine will automatically adapt to any number of questions.
 */
export const questions: Question[] = [
  {
    id: 1,
    question:
      "Neither the teacher nor the students ____ able to solve the equation.",
    options: ["was", "were", "is", "has been"],
    correctAnswer: 1,
    topic: "Subject-Verb Agreement",
  },
  {
    id: 2,
    question:
      "By the time the lecture ends, the professor ____ for three consecutive hours.",
    options: [
      "will teach",
      "will have been teaching",
      "would teach",
      "is teaching",
    ],
    correctAnswer: 1,
    topic: "Future Perfect Continuous Tense",
  },
  {
    id: 3,
    question:
      "She is ____ only student in the class who submitted ____ assignment on time.",
    options: ["a / the", "the / the", "the / an", "an / the"],
    correctAnswer: 1,
    topic: "Articles",
  },
  {
    id: 4,
    question:
      "The research paper was divided ____ five sections and presented ____ a formal conference.",
    options: ["in / on", "into / at", "to / in", "between / on"],
    correctAnswer: 1,
    topic: "Prepositions",
  },
  {
    id: 5,
    question:
      "If the students had studied more diligently, they ____ the examination.",
    options: [
      "would pass",
      "will have passed",
      "would have passed",
      "had passed",
    ],
    correctAnswer: 2,
    topic: "Third Conditional",
  },
  {
    id: 6,
    question:
      "The scientist ____ discovery changed modern physics received the Nobel Prize.",
    options: ["who", "whom", "whose", "which"],
    correctAnswer: 2,
    topic: "Relative Clauses",
  },
  {
    id: 7,
    question:
      "The results of the experiment ____ by the research team before publication.",
    options: [
      "have verified",
      "were verified",
      "had been verifying",
      "are verifying",
    ],
    correctAnswer: 1,
    topic: "Passive Voice",
  },
  {
    id: 8,
    question:
      'The headmaster announced that the annual ceremony ____ the following week.',
    options: [
      "will be held",
      "would be held",
      "is being held",
      "has been held",
    ],
    correctAnswer: 1,
    topic: "Reported Speech",
  },
  {
    id: 9,
    question:
      "You ____ have completed the prerequisite course before enrolling in advanced literature.",
    options: ["could", "must", "would", "might"],
    correctAnswer: 1,
    topic: "Modal Verbs",
  },
  {
    id: 10,
    question: "Which sentence demonstrates correct use of the semicolon?",
    options: [
      "The lecture was cancelled; because the professor was ill.",
      "The lecture was cancelled; the professor was ill.",
      "The lecture was cancelled; and the professor was ill.",
      "The lecture; was cancelled the professor was ill.",
    ],
    correctAnswer: 1,
    topic: "Punctuation — Semicolons",
  },
];
