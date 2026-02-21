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
    subject: 'English',
    year: 2023,
    title: 'WASSCE English Language',
    content: 'Part A: Essay Writing\n\nChoose one topic and write 450 words.\n1. The importance of technical education in Ghana.\n2. Write a letter to the editor of a newspaper about sanitation.',
    difficulty: 'Medium'
  },
  {
    id: '4',
    level: 'SHS',
    subject: 'Mathematics',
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
  }
];
export const SUBJECTS = {
  JHS: ['Mathematics', 'Science', 'English', 'Social Studies', 'ICT', 'Religious & Moral Education'],
  SHS: ['Mathematics', 'Core Science', 'English Language', 'Social Studies', 'Elective Math', 'Physics', 'Chemistry', 'Biology']
};