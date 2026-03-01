export type Question = {
  id: string;
  level: 'JHS' | 'SHS' | 'NOVDEC';
  subject: string;
  year: number;
  title: string;
  content: string;
  answers?: string;
};
export const SUBJECTS = {
  JHS: [
    'Mathematics',
    'Integrated Science',
    'English Language',
    'Social Studies',
    'Religious & Moral Education',
    'ICT',
    'Creative Arts & Design',
    'Career Technology'
  ],
  SHS: [
    // Core
    'Core Mathematics',
    'Integrated Science',
    'English Language',
    'Social Studies',
    // Science
    'Physics',
    'Chemistry',
    'Biology',
    'Elective Mathematics',
    // Arts
    'Government',
    'History',
    'Economics',
    'Literature-in-English',
    'Geography',
    'Christian Religious Studies',
    'French',
    'Twi',
    // Business
    'Principles of Costing',
    'Business Management',
    'Financial Accounting',
    'Elective ICT'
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
const BECE_HIGH_FIDELITY: Record<string, Record<number, string>> = {
  'Mathematics': {
    2024: `SECTION A: OBJECTIVE TEST\n1. If P = {factors of 12} and Q = {multiples of 3 less than 15}, find P ∩ Q.\n2. Express 0.00345 in standard form.\n3. Solve for x in the equation: 2(x - 3) = 5x + 3.\n\nSECTION B: ESSAY\n1. (a) In a class of 50 students, 30 like Rice, 25 like Yam and 10 like both.\n    (i) Draw a Venn diagram to illustrate this information.\n    (ii) How many students like neither Rice nor Yam?`,
    2023: `SECTION A: OBJECTIVE TEST\n1. Simplify: (2/3 - 1/4) ÷ 5/6.\n2. Find the set of integers for which 2x + 1 < 7.\n\nSECTION B: ESSAY\n1. (a) A woman sold an item for GHS 600.00 at a profit of 20%. Find the cost price.`
  }
};
const generateMockAnswers = (level: string, subject: string, year: number, paper: string): string => {
  if (paper === 'P2') {
    return `OFFICIAL MARKING GUIDE (P2)\n\n1. Question Analysis:\n   - Definition of terms: 2 marks\n   - Logical progression: 3 marks\n   - Examples relevant to Ghana: 5 marks\n\n2. Key Discussion Points for ${subject} ${year}.`;
  }
  if (paper === 'P3') {
    return `PRACTICAL/ORAL GUIDE (P3)\n\n1. Setup: 5 marks\n2. Observation/Data Recording: 10 marks\n3. Analysis of results: 5 marks\n4. Conclusion: 5 marks.`;
  }
  return `OFFICIAL ANSWER KEY (P1)\n\n1. A\n2. C\n3. B\n4. D\n5. A\n6. B\n7. C\n8. A\n9. D\n10. C`;
};
const generateMockQuestions = (): Question[] => {
  const questions: Question[] = [];
  const years = [2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024];
  const levels: ('JHS' | 'SHS' | 'NOVDEC')[] = ['JHS', 'SHS', 'NOVDEC'];
  levels.forEach(level => {
    const subjects = SUBJECTS[level];
    years.forEach(year => {
      subjects.forEach(subject => {
        const isScience = ['Physics', 'Chemistry', 'Biology', 'Integrated Science'].includes(subject);
        const isICT = subject.includes('ICT');
        const hasP3 = (isScience || isICT) && level === 'SHS';
        let contentBase = "";
        let foundHighFidelity = false;
        if (level === 'JHS' && BECE_HIGH_FIDELITY[subject]?.[year]) {
          contentBase = BECE_HIGH_FIDELITY[subject][year];
          foundHighFidelity = true;
        }
        const examType = level === 'JHS' ? 'BECE' : level === 'SHS' ? 'WASSCE' : 'Private (NOV/DEC)';
        const baseId = `${level.toLowerCase()}-${year}-${subject.toLowerCase().replace(/\s/g, '-')}`;
        // Paper 1
        questions.push({
          id: `${baseId}-p1`,
          level,
          subject,
          year,
          title: `${year} ${examType} ${subject} P1`,
          content: foundHighFidelity ? contentBase.split('SECTION B')[0].trim() : `SECTION A: OBJECTIVE TEST\n\n1. Select the correct property of ${subject} for the year ${year}.\nA) Option A\nB) Option B\nC) Option C\nD) Option D`,
          answers: generateMockAnswers(level, subject, year, 'P1')
        });
        // Paper 2
        questions.push({
          id: `${baseId}-p2`,
          level,
          subject,
          year,
          title: `${year} ${examType} ${subject} P2`,
          content: foundHighFidelity ? ('SECTION B' + contentBase.split('SECTION B')[1]).trim() : `SECTION B: THEORY/ESSAY\n\n1. (a) Examine the impact of ${subject} in the Ghanaian economy during ${year}.\n(b) Describe the methodology used in ${subject} research.`,
          answers: generateMockAnswers(level, subject, year, 'P2')
        });
        // Paper 3 (Practicals/Orals)
        if (hasP3) {
          questions.push({
            id: `${baseId}-p3`,
            level,
            subject,
            year,
            title: `${year} ${examType} ${subject} P3 (Practicals)`,
            content: `SECTION C: PRACTICAL EXAMINATION\n\nINSTRUCTIONS: Answer all questions in this section.\n\n1. (a) Identification of apparatus/specimens provided.\n(b) Carry out the experiment as described in the manual for ${subject} ${year}.\n(c) Tabulate your results clearly showing units.`,
            answers: generateMockAnswers(level, subject, year, 'P3')
          });
        }
      });
    });
  });
  return questions.sort((a, b) => b.year - a.year);
};
export const PAST_QUESTIONS: Question[] = generateMockQuestions();