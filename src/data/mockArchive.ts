export type Question = {
  id: string;
  level: 'JHS' | 'SHS' | 'NOVDEC';
  subject: string;
  year: number;
  title: string;
  content: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
};
export const SUBJECTS = {
  JHS: [
    'Mathematics',
    'Integrated Science',
    'English Language',
    'Social Studies',
    'Religious & Moral Education',
    'ICT'
  ],
  SHS: [
    'Core Mathematics',
    'Integrated Science',
    'English Language',
    'Social Studies',
    'Elective Mathematics',
    'Physics',
    'Chemistry',
    'Biology',
    'Economics',
    'Government',
    'History',
    'Geography',
    'Financial Accounting',
    'Cost Accounting',
    'Business Management',
    'Literature in English',
    'Christian Religious Studies',
    'ICT Elective'
  ],
  NOVDEC: [
    'Core Mathematics',
    'English Language',
    'Economics',
    'Business Management',
    'Integrated Science',
    'Social Studies',
    'Government',
    'Financial Accounting'
  ]
};
const generateMockQuestions = (): Question[] => {
  const questions: Question[] = [];
  // 1. SHS (WASSCE) 2015-2024
  const shsYears = [2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024];
  shsYears.forEach(year => {
    const core = ['Core Mathematics', 'Integrated Science', 'Social Studies', 'English Language'];
    core.forEach(subject => {
      questions.push({
        id: `shs-${year}-${subject.toLowerCase().replace(/\s/g, '-')}-p1`,
        level: 'SHS',
        subject,
        year,
        title: `${year} WASSCE ${subject} P1 (Objectives)`,
        content: `WASSCE OBJECTIVE TEST\n\n1. Solve for x: 3x + 5 = 20.\n2. Which of the following is a unit of power?`,
        difficulty: 'Medium'
      });
      questions.push({
        id: `shs-${year}-${subject.toLowerCase().replace(/\s/g, '-')}-p2`,
        level: 'SHS',
        subject,
        year,
        title: `${year} WASSCE ${subject} P2 (Theory)`,
        content: `WASSCE THEORY SECTION\n\n1. (a) Define photosynthesis.\n(b) Explain the laws of thermodynamics in relation to energy flow.`,
        difficulty: 'Hard'
      });
    });
  });
  // 2. JHS (BECE) 2015-2024
  const jhsYears = [2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024];
  jhsYears.forEach(year => {
    SUBJECTS.JHS.forEach(subject => {
      questions.push({
        id: `jhs-${year}-${subject.toLowerCase().replace(/\s/g, '-')}-p1`,
        level: 'JHS',
        subject,
        year,
        title: `${year} BECE ${subject} P1 (Objectives)`,
        content: `BECE OBJECTIVE TEST\n\n1. Which of the following is a primary color?\n2. Change 0.25 to a fraction in its simplest form.`,
        difficulty: 'Easy'
      });
      questions.push({
        id: `jhs-${year}-${subject.toLowerCase().replace(/\s/g, '-')}-p2`,
        level: 'JHS',
        subject,
        year,
        title: `${year} BECE ${subject} P2 (Essay)`,
        content: `BECE ESSAY QUESTIONS\n\n1. (a) List three components of a computer system.\n(b) Describe two ways of maintaining personal hygiene.`,
        difficulty: 'Medium'
      });
    });
  });
  // 3. NOV/DEC (Private Candidates) 2020-2024
  const ndYears = [2020, 2021, 2022, 2023, 2024];
  ndYears.forEach(year => {
    const ndSubjects = ['Core Mathematics', 'English Language', 'Economics', 'Business Management'];
    ndSubjects.forEach(subject => {
      questions.push({
        id: `nd-${year}-${subject.toLowerCase().replace(/\s/g, '-')}-p2`,
        level: 'NOVDEC',
        subject,
        year,
        title: `NOV/DEC ${year} Private Candidate ${subject} P2`,
        content: `PRIVATE CANDIDATE SERIES\n\n1. Discuss the impact of inflation on small-scale businesses in Ghana.\n2. Solve the quadratic equation using the formula method.`,
        difficulty: 'Medium'
      });
    });
  });
  return questions.sort((a, b) => {
    if (b.year !== a.year) return b.year - a.year;
    const levelOrder = { SHS: 0, NOVDEC: 1, JHS: 2 };
    return levelOrder[a.level] - levelOrder[b.level];
  });
};
export const PAST_QUESTIONS: Question[] = generateMockQuestions();