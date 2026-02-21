export type Question = {
  id: string;
  level: 'JHS' | 'SHS' | 'NOVDEC';
  subject: string;
  year: number;
  title: string;
  content: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
};
export const PAST_QUESTIONS: Question[] = [
  {
    id: '1',
    level: 'JHS',
    subject: 'Mathematics',
    year: 2023,
    title: 'BECE Math Paper 1',
    content: '1. If A = {1, 2, 3, 4} and B = {3, 4, 5, 6}, find A ∩ B.\n\n2. Solve the equation 2x + 5 = 15.\n\n3. Calculate the area of a circle with radius 7cm (Take π = 22/7).\n\n4. Simplify (2^3 * 2^2) / 2^4.',
    difficulty: 'Medium'
  },
  {
    id: '2',
    level: 'JHS',
    subject: 'Science',
    year: 2022,
    title: 'BECE Science Paper 2',
    content: 'Section A: Answer all questions.\n\n1. (a) Define a compound.\n(b) State three differences between a mixture and a compound.\n\n2. Explain the process of photosynthesis.',
    difficulty: 'Hard'
  },
  {
    id: '3',
    level: 'SHS',
    subject: 'English Language',
    year: 2023,
    title: 'WASSCE English Language',
    content: 'Part A: Essay Writing\n\nChoose one topic and write 450 words.\n1. The importance of technical education in Ghana.\n2. Write a letter to the editor of a newspaper about sanitation.',
    difficulty: 'Medium'
  },
  {
    id: '4',
    level: 'SHS',
    subject: 'Elective Mathematics',
    year: 2021,
    title: 'WASSCE Elective Math',
    content: '1. Find the roots of x^2 - 5x + 6 = 0.\n2. Evaluate ∫(3x^2 + 2x + 1) dx.\n3. Solve the trigonometric equation sin(x) = 0.5 for 0 ≤ x ≤ 360.',
    difficulty: 'Hard'
  },
  {
    id: '5',
    level: 'JHS',
    subject: 'Social Studies',
    year: 2020,
    title: 'BECE Social Studies',
    content: '1. What is the significance of the 6th of March in Ghana?\n2. Identify three major ethnic groups in Ghana.\n3. Discuss the effects of Galamsey on water bodies.',
    difficulty: 'Easy'
  },
  {
    id: 'shs-6',
    level: 'SHS',
    subject: 'Economics',
    year: 2023,
    title: 'WASSCE Economics Paper 2',
    content: '1. Define Opportunity Cost.\n2. Explain the Law of Diminishing Marginal Utility.\n3. Distinguish between a change in demand and a change in quantity demanded.',
    difficulty: 'Medium'
  },
  {
    id: 'shs-nd-1',
    level: 'SHS',
    subject: 'Mathematics',
    year: 2023,
    title: '2023 NOV/DEC Mathematics Paper 1',
    content: '1. Find the sum of the first 20 terms of an AP.\n2. In a triangle ABC, find the value of x.\n3. Simplify the expression (3x - 5)(2x + 1).',
    difficulty: 'Medium'
  },
  {
    id: 'shs-nd-2',
    level: 'SHS',
    subject: 'Integrated Science',
    year: 2022,
    title: '2022 WASSCE NOV/DEC Integrated Science',
    content: '1. Describe the structure of an atom.\n2. State three reasons for crop rotation.\n3. Explain the term "Balanced Diet".',
    difficulty: 'Hard'
  },
  {
    id: 'nd-1',
    level: 'NOVDEC',
    subject: 'Mathematics',
    year: 2023,
    title: '2023 NOV/DEC Core Math P1',
    content: '1. Solve for x: log(x+1) + log(x-1) = log(3).\n2. Calculate the volume of a sphere with diameter 10cm.\n3. Factorize completely: 4a^2 - 9b^2.',
    difficulty: 'Hard'
  },
  {
    id: 'nd-2',
    level: 'NOVDEC',
    subject: 'English Language',
    year: 2023,
    title: '2023 NOV/DEC English P2',
    content: 'Section B: Comprehension\n\nRead the passage and answer questions below regarding the impact of digital literacy in West Africa.',
    difficulty: 'Medium'
  },
  {
    id: 'nd-3',
    level: 'NOVDEC',
    subject: 'Economics',
    year: 2022,
    title: '2022 NOV/DEC Economics',
    content: '1. What is inflation?\n2. Discuss the causes of rural-urban migration in Ghana.\n3. Explain the functions of the Central Bank.',
    difficulty: 'Medium'
  },
  {
    id: 'nd-4',
    level: 'NOVDEC',
    subject: 'Social Studies',
    year: 2021,
    title: '2021 NOV/DEC Social Studies',
    content: '1. Define the term "Nationalism".\n2. Explain three ways to promote national integration.\n3. Discuss the role of the family in society.',
    difficulty: 'Easy'
  },
  {
    id: 'nd-5',
    level: 'NOVDEC',
    subject: 'Financial Accounting',
    year: 2023,
    title: '2023 NOV/DEC Accounting',
    content: '1. Explain the "Accrual Concept".\n2. Prepare a Bank Reconciliation Statement for Mary Enterprise.\n3. Define Depreciation.',
    difficulty: 'Hard'
  },
  {
    id: 'nd-6',
    level: 'NOVDEC',
    subject: 'ICT',
    year: 2023,
    title: '2023 NOV/DEC ICT Elective',
    content: '1. What is a Relational Database?\n2. Explain the purpose of a Router in a network.\n3. Write a pseudo-code for a sum operation.',
    difficulty: 'Medium'
  },
  {
    id: 'nd-7',
    level: 'NOVDEC',
    subject: 'Business Administration',
    year: 2022,
    title: '2022 NOV/DEC Business Management',
    content: '1. Define Leadership.\n2. Discuss the importance of communication in business.\n3. Explain the recruitment process.',
    difficulty: 'Medium'
  },
  {
    id: 'nd-8',
    level: 'NOVDEC',
    subject: 'Integrated Science',
    year: 2023,
    title: '2023 NOV/DEC Science P1',
    content: '1. Explain the law of conservation of energy.\n2. Define "Tissue" in biological systems.\n3. State the properties of acids.',
    difficulty: 'Medium'
  },
  {
    id: 'nd-9',
    level: 'NOVDEC',
    subject: 'History',
    year: 2021,
    title: '2021 NOV/DEC Ghana History',
    content: '1. Discuss the impact of the Trans-Atlantic Slave Trade.\n2. Explain the causes of the 1948 Accra Riots.\n3. Discuss the role of Dr. Kwame Nkrumah.',
    difficulty: 'Medium'
  },
  {
    id: 'nd-10',
    level: 'NOVDEC',
    subject: 'Government',
    year: 2023,
    title: '2023 NOV/DEC Government P1',
    content: '1. Distinguish between a Unitary and Federal state.\n2. Explain the doctrine of Separation of Powers.\n3. List functions of the Judiciary.',
    difficulty: 'Medium'
  },
  {
    id: 'nd-11',
    level: 'NOVDEC',
    subject: 'Mathematics',
    year: 2022,
    title: '2022 NOV/DEC Core Math P2',
    content: '1. Solve the quadratic equation by completing the square.\n2. Calculate the perimeter of a sector.\n3. Find the median of the given data set.',
    difficulty: 'Hard'
  },
  {
    id: 'nd-12',
    level: 'NOVDEC',
    subject: 'English Language',
    year: 2022,
    title: '2022 NOV/DEC English P1',
    content: 'Part A: Objective Tests\n\nChoose the word that is nearest in meaning to the underlined words in the sentences below.',
    difficulty: 'Easy'
  },
  {
    id: 'nd-13',
    level: 'NOVDEC',
    subject: 'Economics',
    year: 2023,
    title: '2023 NOV/DEC Economics P1',
    content: '1. Define Scarcity.\n2. Explain the types of Elasticity of Demand.\n3. What is a Monopolistic market?',
    difficulty: 'Medium'
  },
  {
    id: 'nd-14',
    level: 'NOVDEC',
    subject: 'Financial Accounting',
    year: 2021,
    title: '2021 NOV/DEC Accounting P1',
    content: '1. Prepare a Trial Balance.\n2. Explain the double-entry system.\n3. State two limitations of accounting ratios.',
    difficulty: 'Hard'
  },
  {
    id: 'nd-15',
    level: 'NOVDEC',
    subject: 'Integrated Science',
    year: 2021,
    title: '2021 NOV/DEC Integrated Science',
    content: '1. Explain the process of digestion in humans.\n2. What is a renewable energy source?\n3. Define "Density".',
    difficulty: 'Medium'
  }
];
export const SUBJECTS = {
  JHS: ['Mathematics', 'Science', 'English', 'Social Studies', 'ICT', 'Religious & Moral Education'],
  SHS: [
    'Mathematics',
    'Integrated Science',
    'English Language',
    'Social Studies',
    'Elective Mathematics',
    'Physics',
    'Chemistry',
    'Biology',
    'Government',
    'History',
    'Economics',
    'Literature in English',
    'Geography',
    'French',
    'Twi',
    'Principles of Business',
    'Business Administration',
    'Financial Accounting',
    'ICT'
  ],
  NOVDEC: [
    'Mathematics',
    'English Language',
    'Integrated Science',
    'Social Studies',
    'Economics',
    'Financial Accounting',
    'Government',
    'History',
    'Business Administration',
    'ICT'
  ]
};