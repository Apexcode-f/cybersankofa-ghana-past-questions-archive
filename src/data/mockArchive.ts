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
    'ICT', 
    'Religious & Moral Education', 
    'French', 
    'Ghanaian Language'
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
    'Government',
    'History',
    'Economics',
    'Geography',
    'Financial Accounting',
    'Cost Accounting',
    'Business Management',
    'Literature in English',
    'ICT Elective'
  ],
  NOVDEC: [
    'Core Mathematics',
    'English Language',
    'Integrated Science',
    'Social Studies',
    'Economics',
    'Financial Accounting',
    'Government',
    'Business Management',
    'Biology',
    'Physics'
  ]
};
const generateMockQuestions = (): Question[] => {
  const questions: Question[] = [];
  // 1. JHS (BECE) 2015-2024 (Approx 20+ entries)
  const jhsSubjects = SUBJECTS.JHS;
  const jhsYears = [2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024];
  jhsYears.forEach(year => {
    jhsSubjects.slice(0, 3).forEach(subject => { // Take first 3 subjects for variety
      questions.push({
        id: `jhs-${year}-${subject.toLowerCase().replace(/\s/g, '-')}-p1`,
        level: 'JHS',
        subject,
        year,
        title: `${year} BECE ${subject} Paper 1 (Objectives)`,
        content: `SECTION A: OBJECTIVE TEST\n\n1. Which of the following is a primary color?\nA. Green\nB. Red\nC. Orange\nD. Purple\n\n2. Solve for x: 3x - 9 = 0.\n\n3. [Mock content for ${subject} ${year}] ...`,
        difficulty: year > 2020 ? 'Hard' : 'Medium'
      });
      questions.push({
        id: `jhs-${year}-${subject.toLowerCase().replace(/\s/g, '-')}-p2`,
        level: 'JHS',
        subject,
        year,
        title: `${year} BECE ${subject} Paper 2 (Theory)`,
        content: `SECTION B: ESSAY\n\nAnswer four questions only.\n\n1. (a) Define the term 'Atmosphere'.\n(b) State three functions of the heart.\n\n2. Discuss the importance of ${subject} in national development.`,
        difficulty: 'Medium'
      });
    });
  });
  // 2. SHS (WASSCE) 2015-2024 (Approx 20+ entries)
  const shsCore = ['Core Mathematics', 'Integrated Science', 'English Language'];
  const shsElectives = ['Elective Mathematics', 'Physics', 'Economics', 'Government'];
  const shsYears = [2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024];
  shsYears.forEach(year => {
    // Core Papers
    shsCore.forEach(subject => {
      questions.push({
        id: `shs-${year}-${subject.toLowerCase().replace(/\s/g, '-')}-p2`,
        level: 'SHS',
        subject,
        year,
        title: `WASSCE ${year} ${subject} Paper 2`,
        content: `This paper consists of two sections: A and B.\n\nSection A: Answer all questions.\n1. Simplify the expression 2/(x-1) + 3/(x+1).\n2. Explain the impact of inflation on the Ghanaian economy.`,
        difficulty: 'Hard'
      });
    });
    // Elective Papers (Selective years)
    if (year % 2 === 0) {
      shsElectives.forEach(subject => {
        questions.push({
          id: `shs-${year}-${subject.toLowerCase().replace(/\s/g, '-')}-p1`,
          level: 'SHS',
          subject,
          year,
          title: `WASSCE ${year} ${subject} Elective Paper 1`,
          content: `Objective Test: 50 Questions.\n\n1. Find the derivative of y = sin(2x).\n2. Identify the founder of the Asante Kingdom.\n3. [Mock data for ${subject}]`,
          difficulty: 'Hard'
        });
      });
    }
  });
  // 3. NOV/DEC (Private Candidates) 2020-2024 (Approx 10+ entries)
  const ndSubjects = SUBJECTS.NOVDEC;
  const ndYears = [2020, 2021, 2022, 2023, 2024];
  ndYears.forEach(year => {
    ndSubjects.slice(0, 4).forEach(subject => {
      questions.push({
        id: `nd-${year}-${subject.toLowerCase().replace(/\s/g, '-')}`,
        level: 'NOVDEC',
        subject,
        year,
        title: `${year} NOV/DEC Private Candidate ${subject} P2`,
        content: `PRIVATE CANDIDATE SERIES\n\n1. Write a letter to your friend in the UK describing the Year of Return.\n2. Solve the following simultaneous equations.\n3. State the laws of thermodynamics.`,
        difficulty: 'Medium'
      });
    });
  });
  return questions;
};
export const PAST_QUESTIONS: Question[] = generateMockQuestions();