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
const BECE_HIGH_FIDELITY: Record<string, Record<number, string>> = {
  'Mathematics': {
    2024: `SECTION A: OBJECTIVE TEST
1. If P = {factors of 12} and Q = {multiples of 3 less than 15}, find P ��� Q.
2. Express 0.00345 in standard form.
3. Solve for x in the equation: 2(x - 3) = 5x + 3.
4. A car travels 120km in 2 hours. Calculate its average speed in m/s.
5. Find the value of y in the diagram where the sum of angles on a straight line is 180.
SECTION B: ESSAY
1. (a) In a class of 50 students, 30 like Rice, 25 like Yam and 10 like both. 
   (i) Draw a Venn diagram to illustrate this information.
   (ii) How many students like neither Rice nor Yam?
   (b) Using a ruler and a pair of compasses only, construct a triangle ABC such that |AB| = 8cm, angle ABC = 60° and |BC| = 7cm.`,
    2023: `SECTION A: OBJECTIVE TEST
1. Simplify: (2/3 - 1/4) ÷ 5/6.
2. Find the set of integers for which 2x + 1 < 7.
3. Calculate the volume of a cylinder with radius 3.5cm and height 10cm (Take π = 22/7).
4. If a:b = 3:4 and b:c = 5:6, find a:c.
SECTION B: ESSAY
1. (a) A woman sold an item for GH₵ 600.00 at a profit of 20%. Find the cost price.
   (b) The marks of 10 students in a test are: 5, 8, 4, 7, 6, 8, 9, 5, 8, 4. 
   Find: (i) the mode; (ii) the median; (iii) the mean.`
  },
  'English Language': {
    2024: `SECTION A: ESSAY WRITING
Answer one question only from this section.
1. Write a letter to your headteacher discussing two reasons why students should be allowed to use the school library after closing hours.
2. You were the main speaker in a recent school debate. Write your speech for or against the motion: "Digital learning is better than traditional classroom learning."
3. Write a story that ends with the words: "...I wish I had listened to my parents' advice."
SECTION B: COMPREHENSION
Read the passage below carefully and answer the questions that follow...`,
    2023: `SECTION A: ESSAY WRITING
1. Write a letter to your friend in another school describing how you spent your last vacation.
2. Write an article for publication in your school magazine on the topic: "The effects of plastic waste in our community."
3. As the outgoing school prefect, write a speech to be delivered at the handing-over ceremony.
SECTION B: SUMMARY
Summarize the three main reasons why the author believes rural-urban migration is increasing based on the passage.`
  },
  'Integrated Science': {
    2024: `SECTION A: OBJECTIVES
1. Which of the following is a fundamental quantity? (A) Force (B) Length (C) Volume (D) Density.
2. The process of removing toxic waste products from the body is...
3. An example of a simple machine that works like a first-class lever is...
4. Which part of the flower attracts insects for pollination?
SECTION B: ESSAY
1. (a) Define 'Soil Profile'. 
   (b) State three ways of maintaining soil fertility.
   (c) Explain the difference between 'Physical change' and 'Chemical change' with one example each.`,
    2023: `SECTION A: OBJECTIVES
1. The chemical formula for water is...
2. The planet closest to the sun is...
3. An organism that lives on another for food and causes harm is a...
4. Which nutrient is primarily responsible for tissue repair?
SECTION B: ESSAY
1. (a) Describe the life cycle of a mosquito.
   (b) List three symptoms of Malaria.
   (c) Explain how a clinical thermometer differs from a laboratory thermometer.`
  },
  'Social Studies': {
    2024: `SECTION A: OBJECTIVES
1. The most important social institution in Ghana is the...
2. Which of the following is a physical feature? (A) Road (B) Mountain (C) School (D) Bridge.
3. The primary duty of the Police is to...
SECTION B: ESSAY
1. (a) Explain the term 'Nationalism'.
   (b) Describe four ways by which Ghanaians can show their sense of national identity.
   (c) State three benefits of the 1992 Constitution to the people of Ghana.`,
    2023: `SECTION A: OBJECTIVES
1. Colonization in Ghana ended in the year...
2. The main source of energy for the earth is the...
3. Productivity in an organization can be improved through...
SECTION B: ESSAY
1. (a) Define 'Culture'. 
   (b) Discuss four negative effects of western culture on Ghanaian traditional values.
   (c) Suggest two ways of promoting tourism in Ghana.`
  },
  'ICT': {
    2024: `SECTION A: OBJECTIVES
1. Which of the following is an input device? (A) Monitor (B) Printer (C) Keyboard (D) Speaker.
2. The physical parts of a computer are collectively called...
3. To save a document for the first time, you use the command...
SECTION B: ESSAY
1. (a) State the full meaning of the following: (i) URL (ii) HTTP (iii) CPU.
   (b) List three uses of the internet in education.
   (c) Describe the steps involved in shutting down a computer properly.`,
    2023: `SECTION A: OBJECTIVES
1. A folder inside another folder is called a...
2. Which key is used to start a new paragraph in MS Word?
3. The smallest unit of data in a computer is a...
SECTION B: ESSAY
1. (a) Distinguish between 'Hardware' and 'Software'.
   (b) Name four parts of a computer mouse.
   (c) Explain the importance of a password in computer security.`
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
        let content = "";
        // High-Fidelity JHS BECE 2023-2024 Expansion
        if (level === 'JHS' && (year === 2024 || year === 2023) && BECE_HIGH_FIDELITY[subject]?.[year]) {
          content = BECE_HIGH_FIDELITY[subject][year];
        } 
        // Existing SHS 2024 High-Fidelity Logic
        else if (year === 2024 && subject.includes('Math') && level === 'SHS') {
          content = `SECTION A: OBJECTIVES\n\n1. Regina is 34 years old and her daughter is n years old. In 10 years' time, the sum of their ages will be 60. Find the value of n.\n2. Solve the quadratic equation 2x² - 5x + 3 = 0.\n3. In the triangle below, find the value of the angle marked x.\n\nSECTION B: THEORY\n\n1. (a) A trader bought an item for GH₵ 450.00 and sold it at a profit of 15%. Calculate the selling price.\n(b) Using a graph paper, draw the graph of y = 2x + 3 for the interval -2 ≤ x ≤ 3. From your graph, find the slope.`;
        } 
        else {
          content = `EXAMINATION PAPER: ${subject}\nYEAR: ${year}\nLEVEL: ${level}\n\nSECTION A (OBJECTIVES)\n\nThis section consists of multiple-choice questions designed to test your core understanding of the ${subject} syllabus for ${year}.\n\nSECTION B (ESSAY/THEORY)\n\n1. (a) Discuss the primary principles of ${subject} as applied in modern Ghanaian contexts.\n(b) Provide two examples of recent developments in this field.\n\n2. Explain the impact of historical ${level} curriculum changes on student performance.`;
        }
        const baseId = `${level.toLowerCase()}-${year}-${subject.toLowerCase().replace(/\s/g, '-')}`;
        // Add Paper 1
        questions.push({
          id: `${baseId}-p1`,
          level,
          subject,
          year,
          title: `${year} ${level === 'JHS' ? 'BECE' : level === 'SHS' ? 'WASSCE' : 'Private'} ${subject} P1`,
          content: content.includes('SECTION A') ? content.split('SECTION B')[0] : content
        });
        // Add Paper 2
        questions.push({
          id: `${baseId}-p2`,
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