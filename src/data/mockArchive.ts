export type Question = {
  id: string;
  level: 'JHS' | 'SHS';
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
    id: 'shs-7',
    level: 'SHS',
    subject: 'Financial Accounting',
    year: 2022,
    title: 'WASSCE Financial Accounting',
    content: '1. Prepare a Trading, Profit and Loss account for Kofi Enterprise.\n2. State four reasons why a trial balance may fail to agree.\n3. What is a suspense account?',
    difficulty: 'Hard'
  },
  {
    id: 'shs-8',
    level: 'SHS',
    subject: 'Government',
    year: 2023,
    title: 'WASSCE Government Paper 1',
    content: '1. Define the concept of Sovereignty.\n2. List four features of a democratic state.\n3. Explain the functions of the Public Service Commission in Ghana.',
    difficulty: 'Medium'
  },
  {
    id: 'shs-9',
    level: 'SHS',
    subject: 'Integrated Science',
    year: 2023,
    title: 'WASSCE Integrated Science',
    content: '1. Describe the carbon cycle.\n2. Explain the principle of the lever.\n3. State three methods of preserving food in rural Ghana.',
    difficulty: 'Medium'
  },
  {
    id: 'shs-10',
    level: 'SHS',
    subject: 'Physics',
    year: 2022,
    title: 'WASSCE Physics Theory',
    content: '1. State Newton’s second law of motion.\n2. Calculate the refractive index of a glass block if the angle of incidence is 45° and refraction is 30°.\n3. Define Half-life.',
    difficulty: 'Hard'
  },
  {
    id: 'shs-11',
    level: 'SHS',
    subject: 'Geography',
    year: 2021,
    title: 'WASSCE Geography (Map Work)',
    content: '1. Calculate the gradient between point A and point B on the provided contour map.\n2. Discuss the socio-economic importance of the Akosombo Dam.\n3. Define Vulcanicity.',
    difficulty: 'Hard'
  },
  {
    id: 'shs-12',
    level: 'SHS',
    subject: 'Literature in English',
    year: 2023,
    title: 'WASSCE Literature (African Prose)',
    content: '1. Discuss the theme of cultural conflict in Amma Darko’s "Faceless".\n2. Analyze the character of Okonkwo in "Things Fall Apart".\n3. Explain the use of irony in the poem "The Panic of Growing Older".',
    difficulty: 'Medium'
  },
  {
    id: 'shs-13',
    level: 'SHS',
    subject: 'History',
    year: 2020,
    title: 'WASSCE History of Ghana',
    content: '1. Account for the rise of the Asante Empire.\n2. Discuss the impact of the 1948 riots on the independence struggle.\n3. Explain the Bond of 1844.',
    difficulty: 'Easy'
  },
  {
    id: 'shs-14',
    level: 'SHS',
    subject: 'ICT',
    year: 2023,
    title: 'WASSCE ICT Elective',
    content: '1. What is an IP address?\n2. Write a simple HTML structure for a webpage.\n3. Differentiate between ROM and RAM.',
    difficulty: 'Medium'
  },
  {
    id: 'shs-15',
    level: 'SHS',
    subject: 'Business Administration',
    year: 2022,
    title: 'WASSCE Business Management',
    content: '1. Explain the Span of Control.\n2. Discuss the advantages of a partnership over a sole proprietorship.\n3. What is SWOT analysis?',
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
  ]
};