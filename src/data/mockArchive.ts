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
    'Government'
  ],
  NOVDEC: [
    'Core Mathematics',
    'English Language',
    'Economics',
    'Business Management',
    'Integrated Science',
    'Social Studies'
  ]
};
const BECE_HIGH_FIDELITY: Record<string, Record<number, string>> = {
  'Mathematics': {
    2024: `SECTION A: OBJECTIVE TEST\n1. If P = {factors of 12} and Q = {multiples of 3 less than 15}, find P ∩ Q.\n2. Express 0.00345 in standard form.\n3. Solve for x in the equation: 2(x - 3) = 5x + 3.\n4. A car travels 120km in 2 hours. Calculate its average speed in m/s.\n5. Find the value of y in the diagram where the sum of angles on a straight line is 180.\n\nSECTION B: ESSAY\n1. (a) In a class of 50 students, 30 like Rice, 25 like Yam and 10 like both.\n    (i) Draw a Venn diagram to illustrate this information.\n    (ii) How many students like neither Rice nor Yam?\n(b) Using a ruler and a pair of compasses only, construct a triangle ABC such that |AB| = 8cm, angle ABC = 60° and |BC| = 7cm.`,
    2023: `SECTION A: OBJECTIVE TEST\n1. Simplify: (2/3 - 1/4) ÷ 5/6.\n2. Find the set of integers for which 2x + 1 < 7.\n3. Calculate the volume of a cylinder with radius 3.5cm and height 10cm.\n4. If a:b = 3:4 and b:c = 5:6, find a:c.\n\nSECTION B: ESSAY\n1. (a) A woman sold an item for GH��� 600.00 at a profit of 20%. Find the cost price.\n(b) The marks of 10 students in a test are: 5, 8, 4, 7, 6, 8, 9, 5, 8, 4.\n    Find: (i) the mode; (ii) the median; (iii) the mean.`
  },
  'English Language': {
    2024: `SECTION A: ESSAY WRITING\n1. Write a letter to your headteacher discussing two reasons why students should be allowed to use the school library after closing hours.\n\n2. You were the main speaker in a recent school debate. Write your speech for or against the motion: "Digital learning is better than traditional classroom learning."\n\nSECTION B: COMPREHENSION\nRead the passage below carefully and answer the questions that follow...`,
    2023: `SECTION A: ESSAY WRITING\n1. Write a letter to your friend in another school describing how you spent your last vacation.\n\n2. Write an article for publication in your school magazine on the topic: "The effects of plastic waste in our community."\n\nSECTION B: SUMMARY\nSummarize the three main reasons why the author believes rural-urban migration is increasing based on the passage.`
  }
};
const generateMockAnswers = (level: string, subject: string, year: number, isPaper2: boolean): string => {
  if (isPaper2) {
    return `OFFICIAL MARKING GUIDE (P2)\n\n1. Question Analysis:\n   - Definition of terms: 2 marks\n   - Logical progression: 3 marks\n   - Examples relevant to Ghana: 5 marks\n\n2. Key Discussion Points:\n   - Point A: Identification of core ${subject} principles.\n   - Point B: Historical context for ${year} syllabus updates.\n   - Point C: Impact on ${level} academic standards.\n\n3. Conclusion:\n   - Synthesis of arguments: 2 marks\n   - Clarity of expression: 3 marks`;
  }
  return `OFFICIAL ANSWER KEY (P1)\n\n1. A\n2. C\n3. B\n4. D\n5. A\n6. B\n7. C\n8. A\n9. D\n10. C\n\nNote: All objective questions are graded as 1 mark each. Total: 10 marks.`;
};
const generateMockQuestions = (): Question[] => {
  const questions: Question[] = [];
  const years = [2018, 2019, 2020, 2021, 2022, 2023, 2024];
  const levels: ('JHS' | 'SHS' | 'NOVDEC')[] = ['JHS', 'SHS', 'NOVDEC'];
  levels.forEach(level => {
    const subjects = SUBJECTS[level];
    years.forEach(year => {
      subjects.forEach(subject => {
        let content = "";
        let foundHighFidelity = false;
        if (level === 'JHS' && BECE_HIGH_FIDELITY[subject]?.[year]) {
          content = BECE_HIGH_FIDELITY[subject][year];
          foundHighFidelity = true;
        }
        if (!foundHighFidelity) {
          content = `SECTION A: OBJECTIVE TEST\n\n1. This is a practice objective question for ${subject} ${year}.\n2. Please choose the most correct answer from options A, B, C, or D.\n\nSECTION B: THEORY/ESSAY\n\n1. (a) Discuss the core concepts of ${subject} as outlined in the ${level} syllabus.\n(b) Provide examples of practical applications in the Ghanaian context.`;
        }
        const baseId = `${level.toLowerCase()}-${year}-${subject.toLowerCase().replace(/\s/g, '-')}`;
        const examType = level === 'JHS' ? 'BECE' : level === 'SHS' ? 'WASSCE' : 'Private (NOV/DEC)';
        questions.push({
          id: `${baseId}-p1`,
          level,
          subject,
          year,
          title: `${year} ${examType} ${subject} P1`,
          content: content.split('SECTION B')[0].trim(),
          answers: generateMockAnswers(level, subject, year, false)
        });
        questions.push({
          id: `${baseId}-p2`,
          level,
          subject,
          year,
          title: `${year} ${examType} ${subject} P2`,
          content: content.includes('SECTION B') ? ('SECTION B' + content.split('SECTION B')[1]).trim() : content,
          answers: generateMockAnswers(level, subject, year, true)
        });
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