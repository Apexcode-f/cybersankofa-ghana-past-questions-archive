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
    'Government',
    'History',
    'Geography'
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
const CONTENT_TEMPLATES: Record<string, Record<string, string[]>> = {
  Mathematics: {
    JHS: [
      "SECTION A: OBJECTIVE TEST\n\n1. In a class of 40 students, 25 speak English and 18 speak French. If 10 speak both, how many speak neither?\n2. Find the slope of the line passing through points A(2, 5) and B(4, 9).\n3. Express 0.000452 in standard form.\n\nSECTION B: ESSAY\n\n1. (a) Given that the area of a circle is 154cm², find its radius (Take π = 22/7).\n(b) Using a ruler and a pair of compasses only, construct a triangle ABC.",
      "SECTION A: OBJECTIVE TEST\n\n1. Which of the following is a prime factor of 42?\n2. Calculate the simple interest on GH₵ 500.00 for 2 years at 5% per annum.\n3. The mapping below shows a relation between set X and Y. Find the rule.\n\nSECTION B: ESSAY\n\n1. (a) Solve the inequality: 3x - 5 < 5x + 3.\n(b) The marks obtained by 10 students are: 4, 5, 8, 4, 7, 6, 4, 8, 9, 5. Find the median."
    ],
    SHS: [
      "SECTION A: OBJECTIVES\n\n1. If log 2 = 0.3010 and log 3 = 0.4771, evaluate log 1.5.\n2. Find the sum of the first 20 terms of the AP: 3, 7, 11, ...\n3. A bag contains 4 red and 6 blue balls. If two balls are picked at random without replacement, find the probability that both are red.\n\nSECTION B: THEORY\n\n1. (a) Simplify: (√5 + √3) / (√5 - √3).\n(b) The length of a rectangle is 3cm more than its width. If the perimeter is 42cm, find the dimensions.",
      "SECTION A: OBJECTIVES\n\n1. Solve for x: 2^(x+1) = 32.\n2. If f(x) = 3x�� - 5x + 2, find f(-2).\n3. Find the gradient of the curve y = x³ - 2x at the point (1, -1).\n\nSECTION B: THEORY\n\n1. (a) In a Venn diagram, U={all students}, M={Maths}, P={Physics}. If n(M)=30, n(P)=25 and n(M∩P)=10, find n(M∪P).\n(b) Prove that the sum of angles in a triangle is 180°."
    ]
  },
  'English Language': {
    All: [
      "SECTION A: ESSAY WRITING\n\nAnswer one question only from this section.\n\n1. Write a letter to your friend in another school describing a recent sporting event held in your school.\n2. As the main speaker in a school debate, write your speech for or against the motion: 'Mobile phones have done more harm than good to students.'\n\nSECTION B: COMPREHENSION\n\nRead the passage below carefully and answer the questions that follow...",
      "SECTION A: ESSAY WRITING\n\n1. Write a formal letter to the District Assembly complaining about the poor state of roads in your community.\n2. Write an article for publication in a national newspaper on the importance of girl-child education.\n\nSECTION B: SUMMARY\n\nSummarize the main points of the attached text in not more than three sentences."
    ]
  },
  'Integrated Science': {
    All: [
      "SECTION A: OBJECTIVES\n\n1. Which of the following is a physical change?\nA. Burning of wood\nB. Melting of ice\nC. Souring of milk\n\n2. The part of the flower that develops into a seed is the...\n3. Define the term 'work' in physics.\n\nSECTION B: ESSAY\n\n1. (a) State three differences between aerobic and anaerobic respiration.\n(b) Explain the importance of the nitrogen cycle to plants.",
      "SECTION A: OBJECTIVES\n\n1. An example of a renewable source of energy is...\n2. Which deficiency disease is caused by lack of Vitamin C?\n3. The process by which plants lose water through their leaves is called...\n\nSECTION B: ESSAY\n\n1. (a) Describe the process of digestion in the stomach.\n(b) State the functions of the liver in humans."
    ]
  }
};
const generateMockQuestions = (): Question[] => {
  const questions: Question[] = [];
  const years = [2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024];
  const levels: ('JHS' | 'SHS' | 'NOVDEC')[] = ['JHS', 'SHS', 'NOVDEC'];
  levels.forEach(level => {
    const subjects = SUBJECTS[level];
    years.forEach(year => {
      subjects.forEach(subject => {
        // High-Fidelity Logic for specific 2024 problems
        let content = "";
        if (year === 2024 && subject.includes('Math') && level === 'SHS') {
          content = `SECTION A: OBJECTIVES\n\n1. Regina is 34 years old and her daughter is n years old. In 10 years' time, the sum of their ages will be 60. Find the value of n.\n2. Solve the quadratic equation 2x² - 5x + 3 = 0.\n3. In the triangle below, find the value of the angle marked x.\n\nSECTION B: THEORY\n\n1. (a) A trader bought an item for GH₵ 450.00 and sold it at a profit of 15%. Calculate the selling price.\n(b) Using a graph paper, draw the graph of y = 2x + 3 for the interval -2 ≤ x ≤ 3. From your graph, find the slope.`;
        } else if (year === 2024 && subject === 'Mathematics' && level === 'JHS') {
          content = `SECTION A: OBJECTIVE TEST\n\n1. Express 25% as a fraction in its simplest form.\n2. Find the slope (gradient) of the line shown on the grid, which passes through (0,2) and (4,6).\n3. If 3x + 4 = 19, find x.\n\nSECTION B: ESSAY\n\n1. (a) A father is 4 times as old as his son. In 5 years, he will be 3 times as old. Find their current ages.\n(b) Calculate the volume of a cylinder with radius 7cm and height 10cm.`;
        } else if (subject.includes('English')) {
          const templates = CONTENT_TEMPLATES['English Language'].All;
          content = templates[Math.floor(Math.random() * templates.length)];
        } else if (subject.includes('Math')) {
          const templates = CONTENT_TEMPLATES.Mathematics[level === 'JHS' ? 'JHS' : 'SHS'];
          content = templates[Math.floor(Math.random() * templates.length)];
        } else if (subject.includes('Science')) {
          const templates = CONTENT_TEMPLATES['Integrated Science'].All;
          content = templates[Math.floor(Math.random() * templates.length)];
        } else {
          content = `EXAMINATION PAPER: ${subject}\nYEAR: ${year}\nLEVEL: ${level}\n\nSECTION A (OBJECTIVES)\n\nThis section consists of multiple-choice questions designed to test your core understanding of the ${subject} syllabus for ${year}. Ensure you shade your answers correctly on the provided scannable sheet.\n\nSECTION B (ESSAY/THEORY)\n\n1. (a) Discuss the primary principles of ${subject} as applied in modern Ghanaian contexts.\n(b) Provide two examples of recent developments in this field.\n\n2. Explain the impact of historical ${level} curriculum changes on student performance.`;
        }
        // Add Paper 1
        questions.push({
          id: `${level.toLowerCase()}-${year}-${subject.toLowerCase().replace(/\s/g, '-')}-p1`,
          level,
          subject,
          year,
          title: `${year} ${level === 'JHS' ? 'BECE' : level === 'SHS' ? 'WASSCE' : 'Private'} ${subject} P1`,
          content: content.includes('SECTION A') ? content.split('SECTION B')[0] : content
        });
        // Add Paper 2
        questions.push({
          id: `${level.toLowerCase()}-${year}-${subject.toLowerCase().replace(/\s/g, '-')}-p2`,
          level,
          subject,
          year,
          title: `${year} ${level === 'JHS' ? 'BECE' : level === 'SHS' ? 'WASSCE' : 'Private'} ${subject} P2`,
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