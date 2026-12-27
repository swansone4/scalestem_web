// Words for the scrolling "Anatomy of a ScaleSTEM lesson" section on the FAQ page.
// anatomy.js draws and scrolls it, anatomy.css styles it; edit the words here and neither needs to change.
//
// Two rules when editing:
// 1. A step may only describe what the lesson builder does for EVERY student's lesson today. Leave out anything that
//    only a test version does, until that version is released.
// 2. `page`, `assigned`, `working`, `output` and `note` come from one generated lesson. Keep quotes word for word (mark
//    cuts with …), recompute any number you change, and leave out anything that identifies a student.
window.SCALESTEM_ANATOMY = {
  steps: [
    { id: 'project', title: 'It starts with your project.', text: 'The builder reads your brief, your background and your milestones before it writes a word.' },
    { id: 'sources', title: 'Then it reads.', text: 'It searches the web for each lesson and opens pages to read. A page it couldn’t open is never assigned to you.' },
    { id: 'write', title: 'The lesson gets written.', text: 'Theory, a figure, worked examples and questions, all aimed at your project. Broken equations are caught and repaired.' },
    { id: 'math', title: 'The math is done again.', text: 'A separate AI reviewer is told to assume nothing is correct, then recalculates the worked examples step by step.' },
    { id: 'code', title: 'The code is run.', text: 'Python in a lesson is executed, not just read. If it fails, the error goes to the reviewer to fix.' },
    { id: 'fix', title: 'Mistakes get caught.', text: 'This one is real. An answer key had it backwards for power plants that run most of the time, so it was rewritten.' },
    { id: 'ready', title: 'Then it’s yours.', text: 'A course with broken questions isn’t published. If you spot something we missed, report it and our team reviews it.' },
  ],

  inputs: [
    { name: 'Your project', text: 'The carbon footprint of nuclear power' },
    { name: 'What you know', text: 'Calculus I–II, introductory engineering' },
    { name: 'Your other lessons', text: 'Power output versus efficiency' },
    { name: 'Your milestones', text: 'What the project needs next' },
  ],

  // Search results for one lesson: 1 = opened, 0 = skipped.
  results: [1, 0, 1, 1, 0, 1],
  assigned: { name: 'Assigned reading', text: 'Life Cycle Assessment of Low-Carbon Electricity Mixes, section 3.7' },

  // What pops out as the page is written, in the order it is written.
  parts: ['Theory', 'Figure', 'Equations, checked', 'Worked example', 'Code', 'Questions with answer keys'],

  page: {
    question: 'What must count toward the carbon footprint of a kilowatt-hour from a nuclear power plant?',
    fit: '… Your project needs the electrical output that crosses the plant delivery boundary, not the efficiency by itself.',
    theory: 'Where does the generated power go?',
    source: 'For IPCC AR6 Working Group I, Chapter 7, Table 7.15, the 100-year factors used here are 1, 29.8 and 273 …',
    example: 'Worked example',
    code: ['gross_energy = gross_kw * hours_per_year * years', 'net_energy = (gross_kw - aux_kw) * hours_per_year * years', '…', 'print(f\'{1000 * numerator / denominator:.2f}\')'],
    keyTitle: 'Reading question: answer key',
    keyBefore: 'A capacity-based representation can therefore overstate the environmental effect of technologies that are installed but generate less electricity <u>or that operate at high utilization.</u>',
    keyAfter: 'Conversely, capacity weighting assigns too little weight to a technology with utilization above that average.',
    quiz: '… By what percentage is the reported intensity lower than the full net intensity?',
    options: ['30.0%', '72.0%', '2.00%', '28.0%'],
  },

  working: { name: 'Solved again', lines: ['937,000 kW × 499,320 h', '= 467,862,840,000 kWh', '1000 × 5.40 × 10⁹ kg ÷ that'], result: '11.5', verdict: 'Matches the lesson' },
  output: { name: 'Output', lines: ['10.81', '10.27', '8.11'], verdict: 'Runs, and matches the key' },
  note: { name: 'Reviewer’s note', text: '“Capacity weighting therefore gives too little weight to a technology whose utilization is above that average, not too much.”' },

  // The map at the end: each check and the part of the page it touched.
  map: [
    { name: 'Your project', block: 'open', side: 'left' },
    { name: 'Sources opened', block: 'theory', side: 'left' },
    { name: 'Mistake corrected', block: 'key', side: 'left' },
    { name: 'Math recalculated', block: 'example', side: 'right' },
    { name: 'Code run', block: 'code', side: 'right' },
    { name: 'Questions checked', block: 'quiz', side: 'right' },
  ],

  footnote: 'The page is an excerpt from a real generated lesson, made with the newest version of our lesson builder, which is still in testing. The steps shown run on every lesson today. The reviewer is an AI model: checking lowers the number of mistakes, but it can’t rule them out. Quantities are illustrative, and the drawings of each step are simplified.',
};
