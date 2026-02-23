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
  // 1. HIGH-FIDELITY SHS (WASSCE) 2015-2024 (50+ entries)
  const shsYears = [2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024];
  shsYears.forEach(year => {
    // Core Subjects - Generate P1 and P2 for all years
    const core = ['Core Mathematics', 'Integrated Science', 'Social Studies'];
    core.forEach(subject => {
      questions.push({
        id: `shs-${year}-${subject.toLowerCase().replace(/\s/g, '-')}-p1`,
        level: 'SHS',
        subject,
        year,
        title: `WASSCE ${year} ${subject} Paper 1 (Objectives)`,
        content: `OBJECTIVE TEST\n45 Minutes\n\n1. If A = {x: x is a prime factor of 42}, find n(A).\nA. 2\nB. 3\nC. 4\nD. 5\n\n2. Solve for y in 2^(y+1) = 32.`,
        difficulty: 'Medium'
      });
      questions.push({
        id: `shs-${year}-${subject.toLowerCase().replace(/\s/g, '-')}-p2`,
        level: 'SHS',
        subject,
        year,
        title: `WASSCE ${year} ${subject} Paper 2 (Theory)`,
        content: `ESSAY\n2 Hours\n\nSECTION A: Answer all questions.\n1. (a) Using a ruler and a pair of compasses only, construct a triangle ABC.\n(b) Calculate the area of the inscribed circle.`,
        difficulty: 'Hard'
      });
    });
    // English Language - Specific P1, P2, and P3 (Oral)
    questions.push({
      id: `shs-${year}-english-p3`,
      level: 'SHS',
      subject: 'English Language',
      year,
      title: `WASSCE ${year} English Language Paper 3 (Oral)`,
      content: `TEST OF ORALS\nCandidates are required to choose the word that has the same vowel sound as the one represented by the underlined letter(s).\n\n1. Gate\nA. Cat\nB. Wait\nC. Task\nD. Mad`,
      difficulty: 'Medium'
    });
    // Elective Science - Include P3 (Practical)
    if (year >= 2018) {
      ['Physics', 'Chemistry', 'Biology'].forEach(subject => {
        questions.push({
          id: `shs-${year}-${subject.toLowerCase()}-p3`,
          level: 'SHS',
          subject,
          year,
          title: `WASSCE ${year} ${subject} Paper 3 (Practical)`,
          content: `PRACTICAL EXAMINATION\n\nInstructions to Candidates:\n1. You are provided with a pendulum bob, a stop clock, and a meter rule.\n2. Determine the acceleration due to gravity (g) by measuring the period of oscillation for five different lengths.`,
          difficulty: 'Hard'
        });
      });
    }
    // Arts/Business Electives - P1 and P2
    const electives = ['Economics', 'Government', 'Financial Accounting'];
    electives.forEach(subject => {
      questions.push({
        id: `shs-${year}-${subject.toLowerCase().replace(/\s/g, '-')}-p2`,
        level: 'SHS',
        subject,
        year,
        title: `WASSCE ${year} ${subject} Paper 2 (Theory)`,
        content: `SECTION B: STRUCTURED QUESTIONS\n\n1. Explain four reasons why the government of Ghana might implement a price ceiling on essential commodities.\n2. Discuss the impact of the African Continental Free Trade Area (AfCFTA) on local industries.`,
        difficulty: 'Hard'
      });
    });
  });
  // 2. JHS (BECE) 2020-2024 (Essential parity)
  [2022, 2023, 2024].forEach(year => {
    SUBJECTS.JHS.slice(0, 4).forEach(subject => {
      questions.push({
        id: `jhs-${year}-${subject.toLowerCase().replace(/\s/g, '-')}-p1`,
        level: 'JHS',
        subject,
        year,
        title: `${year} BECE ${subject} Paper 1 (Objectives)`,
        content: `SECTION A\n1. Which organ is responsible for pumping blood?\n2. What is the value of 5! ?`,
        difficulty: 'Easy'
      });
    });
  });
  // 3. NOV/DEC (Private)
  [2023, 2024].forEach(year => {
    ['Core Mathematics', 'English Language'].forEach(subject => {
      questions.push({
        id: `nd-${year}-${subject.toLowerCase().replace(/\s/g, '-')}-p2`,
        level: 'NOVDEC',
        subject,
        year,
        title: `NOV/DEC ${year} Private Candidate ${subject} P2`,
        content: `PRIVATE SERIES\nCandidates should answer five questions in all.\n1. A man spends 1/3 of his salary on rent...`,
        difficulty: 'Medium'
      });
    });
  });
  return questions.sort((a, b) => b.year - a.year);
};
export const PAST_QUESTIONS: Question[] = generateMockQuestions();