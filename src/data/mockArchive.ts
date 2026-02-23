export type Question = {
  id: string;
  level: 'JHS' | 'SHS' | 'NOVDEC';
  subject: string;
  year: number;
  title: string;
  content: string;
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
    2024: `SECTION A: OBJECTIVE TEST\n1. If P = {factors of 12} and Q = {multiples of 3 less than 15}, find P ∩ Q.\n2. Express 0.00345 in standard form.\n3. Solve for x in the equation: 2(x - 3) = 5x + 3.\n4. A car travels 120km in 2 hours. Calculate its average speed in m/s.\n5. Find the value of y in the diagram where the sum of angles on a straight line is 180.\n\nSECTION B: ESSAY\n1. (a) In a class of 50 students, 30 like Rice, 25 like Yam and 10 like both.\n(i) Draw a Venn diagram to illustrate this information.\n(ii) How many students like neither Rice nor Yam?\n(b) Using a ruler and a pair of compasses only, construct a triangle ABC such that |AB| = 8cm, angle ABC = 60° and |BC| = 7cm.`,
    2023: `SECTION A: OBJECTIVE TEST\n1. Simplify: (2/3 - 1/4) ÷ 5/6.\n2. Find the set of integers for which 2x + 1 < 7.\n3. Calculate the volume of a cylinder with radius 3.5cm and height 10cm.\n4. If a:b = 3:4 and b:c = 5:6, find a:c.\n\nSECTION B: ESSAY\n1. (a) A woman sold an item for GH₵ 600.00 at a profit of 20%. Find the cost price.\n(b) The marks of 10 students in a test are: 5, 8, 4, 7, 6, 8, 9, 5, 8, 4.\nFind: (i) the mode; (ii) the median; (iii) the mean.`
  },
  'English Language': {
    2024: `SECTION A: ESSAY WRITING\n1. Write a letter to your headteacher discussing two reasons why students should be allowed to use the school library after closing hours.\n2. You were the main speaker in a recent school debate. Write your speech for or against the motion: "Digital learning is better than traditional classroom learning."\n\nSECTION B: COMPREHENSION\nRead the passage below carefully and answer the questions that follow...`,
    2023: `SECTION A: ESSAY WRITING\n1. Write a letter to your friend in another school describing how you spent your last vacation.\n2. Write an article for publication in your school magazine on the topic: "The effects of plastic waste in our community."\n\nSECTION B: SUMMARY\nSummarize the three main reasons why the author believes rural-urban migration is increasing based on the passage.`
  },
  'Integrated Science': {
    2024: `SECTION A: OBJECTIVES\n1. Which of the following is a fundamental quantity? (A) Force (B) Length (C) Volume (D) Density.\n2. The process of removing toxic waste products from the body is...\n3. An example of a simple machine that works like a first-class lever is...\n\nSECTION B: ESSAY\n1. (a) Define 'Soil Profile'.\n(b) State three ways of maintaining soil fertility.\n(c) Explain the difference between 'Physical change' and 'Chemical change' with one example each.`,
    2023: `SECTION A: OBJECTIVES\n1. The chemical formula for water is...\n2. The planet closest to the sun is...\n3. An organism that lives on another for food and causes harm is a...\n\nSECTION B: ESSAY\n1. (a) Describe the life cycle of a mosquito.\n(b) List three symptoms of Malaria.\n(c) Explain how a clinical thermometer differs from a laboratory thermometer.`
  },
  'Social Studies': {
    2024: `SECTION A: OBJECTIVES\n1. The most important social institution in Ghana is the...\n2. Which of the following is a physical feature? (A) Road (B) Mountain (C) School (D) Bridge.\n\nSECTION B: ESSAY\n1. (a) Explain the term 'Nationalism'.\n(b) Describe four ways by which Ghanaians can show their sense of national identity.\n(c) State three benefits of the 1992 Constitution to the people of Ghana.`,
    2023: `SECTION A: OBJECTIVES\n1. Colonization in Ghana ended in the year...\n2. The main source of energy for the earth is the...\n\nSECTION B: ESSAY\n1. (a) Define 'Culture'.\n(b) Discuss four negative effects of western culture on Ghanaian traditional values.\n(c) Suggest two ways of promoting tourism in Ghana.`
  }
};
const WASSCE_HIGH_FIDELITY: Record<string, Record<number, string>> = {
  'Core Mathematics': {
    2024: `SECTION A: OBJECTIVE TEST\n1. Given that log 2 = 0.3010 and log 3 = 0.4771, find the value of log 72.\n2. Solve the inequality: 3(x + 1) ≤ 5(x + 2) + 15.\n3. If 2^x = 32, find x.\n\nSECTION B: THEORY\n1. (a) The sum of the ages of a father and his son is 45 years. Five years ago, the father was four times as old as his son. Find their present ages.\n(b) Simplify: (���5 + √3) / (√5 - √3).`,
    2023: `SECTION A: OBJECTIVE TEST\n1. Find the 10th term of the AP: 2, 5, 8, 11...\n2. Calculate the total surface area of a closed cylinder of radius 7cm and height 10cm.\n\nSECTION B: THEORY\n1. (a) Use logarithm tables to evaluate (35.61 * 0.0048) / 0.924.\n(b) A car moves from rest with a uniform acceleration of 2m/s². Find its velocity after 10 seconds.`
  },
  'English Language': {
    2024: `SECTION A: ESSAY WRITING\n1. Write a letter to the editor of a national newspaper expressing your views on the increasing rate of cybercrime among the youth.\n2. Write a story to illustrate the saying: "A bird in hand is worth two in the bush."\n\nSECTION B: COMPREHENSION\nRead the following passage and answer the questions...`,
    2023: `SECTION A: ESSAY WRITING\n1. Write a letter to your uncle who is abroad, thanking him for his contribution towards your education.\n2. Write an article suitable for publication in a national daily on the need for vocational education in your country.\n\nSECTION B: SUMMARY\nIn six sentences, summarize the author's arguments against the abolition of capital punishment.`
  }
};
const NOVDEC_HIGH_FIDELITY: Record<string, Record<number, string>> = {
  'Core Mathematics': {
    2023: `SECTION A: OBJECTIVE TEST\n1. Solve for x in the equation: log x + log(x-3) = 1.\n2. Find the gradient of the line passing through (2, -3) and (5, 4).\n\nSECTION B: THEORY\n1. (a) A man spends 1/3 of his salary on food and 1/4 on rent. If he has GH₵ 500 left, find his total salary.\n(b) Solve the simultaneous equations: 3x - y = 7 and 2x + 3y = 1.`
  },
  'English Language': {
    2023: `SECTION A: ESSAY WRITING\n1. Write a letter to your friend describing your plans for after your private examinations.\n2. Write a speech to be delivered at a community meeting on the importance of sanitation.\n\nSECTION B: COMPREHENSION\nRead the passage and answer questions...`
  }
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
        } else if (level === 'SHS' && WASSCE_HIGH_FIDELITY[subject]?.[year]) {
          content = WASSCE_HIGH_FIDELITY[subject][year];
          foundHighFidelity = true;
        } else if (level === 'NOVDEC' && NOVDEC_HIGH_FIDELITY[subject]?.[year]) {
          content = NOVDEC_HIGH_FIDELITY[subject][year];
          foundHighFidelity = true;
        }
        if (!foundHighFidelity) {
          content = `SECTION A: OBJECTIVE TEST\n\n1. This is a practice objective question for ${subject} ${year}.\n2. Please choose the most correct answer from options A, B, C, or D.\n\nSECTION B: ESSAY\n\n1. (a) Discuss the core concepts of ${subject} as outlined in the ${level} syllabus.\n(b) Provide examples of practical applications in the Ghanaian context.`;
        }
        const baseId = `${level.toLowerCase()}-${year}-${subject.toLowerCase().replace(/\s/g, '-')}`;
        const examType = level === 'JHS' ? 'BECE' : level === 'SHS' ? 'WASSCE' : 'Private (NOV/DEC)';
        // Paper 1 (Objectives)
        questions.push({
          id: `${baseId}-p1`,
          level,
          subject,
          year,
          title: `${year} ${examType} ${subject} P1`,
          content: content.split('SECTION B')[0]
        });
        // Paper 2 (Theory/Essay)
        questions.push({
          id: `${baseId}-p2`,
          level,
          subject,
          year,
          title: `${year} ${examType} ${subject} P2`,
          content: content.includes('SECTION B') ? 'SECTION B' + content.split('SECTION B')[1] : content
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