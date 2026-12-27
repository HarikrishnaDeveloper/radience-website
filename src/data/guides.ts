import { SAMPLE_QUESTIONS, SAMPLE_QUESTIONS_TAMIL, type SampleQuestion } from "./group4-samples";

/**
 * Search landing pages that sit under a product: /products/<productSlug>/<slug>/.
 * Each page answers one search intent, so two pages never compete for the same keyword.
 * A new product gets its own pages by adding entries with its productSlug.
 */
export interface GuideSection {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
  table?: { caption: string; head: string[]; rows: string[][] };
  questions?: SampleQuestion[];
  links?: { label: string; href: string }[];
}

export interface ProductGuide {
  productSlug: string;
  slug: string;
  /** Short name for breadcrumbs and link cards */
  label: string;
  cardDescription: string;
  language: "en" | "ta";
  heading: string;
  intro: string;
  /** ISO date of the last real content change; feeds the sitemap */
  updated: string;
  sections: GuideSection[];
  faqs: { question: string; answer: string }[];
  seo: { title: string; description: string; keywords: string[] };
}

const OFFICIAL_SYLLABUS = {
  label: "Official Group IV syllabus (TNPSC, PDF)",
  href: "https://tnpsc.gov.in/static_pdf/syllabus/496_Group%20IV%20Syllabus.pdf",
};
const OFFICIAL_SCHEME = {
  label: "Official scheme of examination (TNPSC, PDF)",
  href: "https://tnpsc.gov.in/static_pdf/syllabus/G4_Scheme_Revised_27012022.pdf",
};

export const PRODUCT_GUIDES: ProductGuide[] = [
  {
    productSlug: "group-4",
    slug: "practice-questions",
    label: "Practice questions",
    cardDescription: "10,000 questions across 15 subjects, with free samples and explanations.",
    language: "en",
    heading: "TNPSC Group 4 Questions with Answers",
    intro:
      "Try sample TNPSC Group 4 questions below, each with its answer and explanation. Radience Group 4 has 10,000 in total, sorted by subject and topic in Tamil and English.",
    updated: "2026-12-27",
    sections: [
      { heading: "Sample TNPSC Group 4 questions", questions: SAMPLE_QUESTIONS },
      {
        heading: "Question bank by subject",
        paragraphs: [
          "The question bank follows the parts of the Group 4 paper. Every subject is divided into topics, and every topic into short stages, so you can work on one weak area at a time.",
        ],
        table: {
          caption: "Practice questions in Radience Group 4",
          head: ["Part", "Subject", "Topics", "Questions"],
          rows: [
            ["General Tamil", "Grammar", "11", "1,203"],
            ["General Tamil", "Vocabulary", "9", "741"],
            ["General Tamil", "Writing Skills", "7", "695"],
            ["General Tamil", "Technical Terms", "7", "500"],
            ["General Tamil", "Reading Comprehension", "5", "803"],
            ["General Tamil", "Simple Translation", "3", "249"],
            ["General Tamil", "Literature, Scholars & Tamil Service", "9", "730"],
            ["General Studies", "General Science", "11", "346"],
            ["General Studies", "Geography", "9", "281"],
            ["General Studies", "History, Culture of India & National Movement", "10", "683"],
            ["General Studies", "Indian Polity", "12", "711"],
            ["General Studies", "Indian Economy & Development Administration in TN", "12", "918"],
            ["General Studies", "History, Culture, Heritage & Movements of TN", "11", "930"],
            ["Aptitude & Reasoning", "Aptitude", "9", "741"],
            ["Aptitude & Reasoning", "Reasoning", "6", "469"],
          ],
        },
      },
      {
        heading: "How practice works in the app",
        bullets: [
          "Choose a subject, then a topic, and answer a short stage of questions.",
          "Score 40% or more to earn a star and open the next stage.",
          "Review every answer with its explanation at the end of the stage.",
          "Switch between Tamil and English while you practise.",
        ],
      },
    ],
    faqs: [
      {
        question: "Are the questions available in Tamil?",
        answer:
          "Yes. Every practice question, option and explanation is available in both Tamil and English.",
      },
      {
        question: "Are these real exam questions?",
        answer:
          "The practice questions are written for the Group 4 syllabus. Real questions from past exams are kept separately, in the previous year papers.",
      },
    ],
    seo: {
      title: "TNPSC Group 4 Questions with Answers | Radience Group 4",
      description:
        "Practise TNPSC Group 4 questions with answers and explanations. Free samples from General Studies, aptitude and reasoning, plus a 10,000-question bank by topic.",
      keywords: ["TNPSC Group 4 questions", "TNPSC Group 4 questions and answers", "TNPSC Group 4 question bank"],
    },
  },
  {
    productSlug: "group-4",
    slug: "online-mock-test",
    label: "Online mock test",
    cardDescription: "Timed tests on real papers, with marks, review and resume.",
    language: "en",
    heading: "TNPSC Group 4 Online Test and Mock Test",
    intro:
      "Take TNPSC Group 4 mock tests on real past papers. Exam mode runs against the clock and scores you in marks, so you can practise your timing as well as your answers.",
    updated: "2026-12-27",
    sections: [
      {
        heading: "Two ways to take a test",
        table: {
          caption: "Test modes in Radience Group 4",
          head: ["", "Exam mode", "Practice mode"],
          rows: [
            ["Timer", "90 minutes for 100 questions", "No timer"],
            ["Answers", "Shown after you submit", "Shown after each question"],
            ["Best for", "Checking speed and score", "Learning from past questions"],
          ],
        },
        paragraphs: [
          "Each test covers one 100-question half of the Group 4 paper, worth 150 marks. Take a General Tamil test and a General Studies test back to back to rehearse the full three hours.",
        ],
      },
      {
        heading: "What each mock test includes",
        bullets: [
          "A question list that shows what you have answered, skipped or marked for review",
          "Your score in marks, with correct, wrong and skipped counts",
          "A full review of every question after you submit",
          "Automatic saving, so you can close the app and resume. In exam mode the timer keeps running",
          "Your best score for each paper",
        ],
      },
      {
        heading: "The real exam pattern",
        table: {
          caption: "TNPSC Group 4 scheme of examination",
          head: ["Part", "Questions", "Marks"],
          rows: [
            ["Part A: Tamil Eligibility-cum-Scoring Test", "100", "150"],
            ["Part B: General Studies", "75", "Part B total: 150"],
            ["Part B: Aptitude and Mental Ability", "25", "Included above"],
            ["Total (3 hours)", "200", "300"],
          ],
        },
        paragraphs: [
          "You need at least 60 marks (40%) in Part A for Part B to be evaluated, and at least 90 marks out of 300 overall. Marks from both parts count towards your rank.",
        ],
        links: [OFFICIAL_SCHEME],
      },
      {
        heading: "How to use mock tests well",
        bullets: [
          "Start with one untimed paper to see which topics cost you marks.",
          "Practise those topics before taking the next test.",
          "Move to exam mode and aim for about 54 seconds a question.",
          "Review wrong and skipped answers the same day.",
        ],
      },
    ],
    faqs: [
      {
        question: "How long is a TNPSC Group 4 mock test?",
        answer:
          "Each test has 100 questions and 90 minutes in exam mode. The full Group 4 exam has 200 questions in three hours.",
      },
      {
        question: "Can I pause a test and continue later?",
        answer:
          "Yes. Your answers are saved as you go. In practice mode there is no timer; in exam mode the clock keeps running while you are away.",
      },
    ],
    seo: {
      title: "TNPSC Group 4 Online Test & Mock Test | Radience Group 4",
      description:
        "Take TNPSC Group 4 online tests on real past papers. Timed 100-question mock tests with marks, answer review and an untimed practice mode.",
      keywords: ["TNPSC Group 4 online test", "TNPSC Group 4 mock test", "TNPSC Group 4 model test"],
    },
  },
  {
    productSlug: "group-4",
    slug: "previous-year-question-papers",
    label: "Previous year papers",
    cardDescription: "20 papers from seven exams, 2012 to 2025, to attempt online.",
    language: "en",
    heading: "TNPSC Group 4 Previous Year Question Papers",
    intro:
      "Radience Group 4 includes 20 TNPSC Group 4 papers from seven exams between 2012 and 2025. That is 2,000 real questions you can attempt as a timed test or at your own pace.",
    updated: "2026-12-27",
    sections: [
      {
        heading: "Papers available by year",
        table: {
          caption: "TNPSC Group 4 previous year papers in the app",
          head: ["Exam date", "General Tamil", "General Studies", "General English", "Answer key"],
          rows: [
            ["12 July 2025", "100", "100", "100", "Final"],
            ["9 June 2024", "100", "100", "100", "Final"],
            ["24 July 2022", "100", "100", "Not included", "Final"],
            ["1 September 2019", "100", "100", "100", "Final"],
            ["11 February 2018", "100", "100", "100", "Final"],
            ["6 November 2016", "100", "100", "100", "Final"],
            ["7 July 2012", "100", "100", "100", "Tentative"],
          ],
        },
        paragraphs: [
          "Numbers show questions per paper. Answers follow the TNPSC final key wherever one is available. For 2012 only the first, tentative key is available, so a few answers may differ.",
        ],
      },
      {
        heading: "Which papers to start with",
        bullets: [
          "Begin with 2025 and 2024, which are closest to the exam you will sit.",
          "Use older papers for extra practice in polity, history, science and aptitude, where the basics change little.",
          "Treat current affairs in older papers as history. Those answers were correct on the exam date.",
          "General English is now set only for differently abled candidates, so most candidates should prioritise General Tamil.",
        ],
        links: [OFFICIAL_SYLLABUS],
      },
      {
        heading: "Attempt a paper instead of reading it",
        paragraphs: [
          "Reading a solved paper can feel like progress without testing what you remember. In the app you answer first, then check. Each paper also lists the topics it covers and how many questions came from each one.",
        ],
      },
    ],
    faqs: [
      {
        question: "Which TNPSC Group 4 papers are included?",
        answer:
          "The 2012, 2016, 2018, 2019, 2022, 2024 and 2025 exams. General Tamil and General Studies are included for all seven, and General English for all except 2022.",
      },
      {
        question: "Where can I find the original papers and answer keys?",
        answer:
          "TNPSC publishes question papers and answer keys on its official website, tnpsc.gov.in.",
      },
    ],
    seo: {
      title: "TNPSC Group 4 Previous Year Question Papers (2012–2025)",
      description:
        "TNPSC Group 4 previous year question papers from 2012 to 2025. Attempt 20 real papers and 2,000 questions with answers, timed or at your own pace.",
      keywords: [
        "TNPSC Group 4 previous year question papers",
        "TNPSC Group 4 previous year questions",
        "TNPSC Group 4 2025 question paper",
      ],
    },
  },
  {
    productSlug: "group-4",
    slug: "syllabus",
    label: "Syllabus",
    cardDescription: "Exam pattern, unit-wise question counts and qualifying marks.",
    language: "en",
    heading: "TNPSC Group 4 Syllabus and Exam Pattern",
    intro:
      "The TNPSC Group 4 exam is one objective paper at SSLC standard: 200 questions, 300 marks and three hours. This page breaks the official syllabus down by unit and number of questions.",
    updated: "2026-12-27",
    sections: [
      {
        heading: "Part A: General Tamil (100 questions)",
        table: {
          caption: "Tamil Eligibility-cum-Scoring Test",
          head: ["Unit", "Questions"],
          rows: [
            ["I. Grammar", "25"],
            ["II. Vocabulary", "15"],
            ["III. Writing Skills", "15"],
            ["IV. Technical Terms", "10"],
            ["V. Reading Comprehension", "15"],
            ["VI. Simple Translation", "5"],
            ["VII. Literature, Tamil Scholars and Tamil Service", "15"],
          ],
        },
      },
      {
        heading: "Part B: General Studies (75 questions)",
        table: {
          caption: "General Studies units",
          head: ["Unit", "Questions", "Main areas"],
          rows: [
            ["I. General Science", "5", "Physics, chemistry, life science, environment, current affairs"],
            ["II. Geography", "5", "Climate, rivers, soil, minerals, forests, population, disasters"],
            ["III. History, Culture of India and National Movement", "10", "Indus Valley to the Marathas, freedom movement, national leaders"],
            ["IV. Indian Polity", "15", "Constitution, rights, Union and State government, judiciary, elections"],
            ["V. Indian Economy and Development Administration in Tamil Nadu", "20", "Planning, RBI, GST, employment, rural welfare, health and education"],
            ["VI. History, Culture, Heritage and Socio-Political Movements of Tamil Nadu", "20", "Sangam age, Thirukkural, freedom struggle, social reformers"],
          ],
        },
      },
      {
        heading: "Part B: Aptitude and Mental Ability (25 questions)",
        bullets: [
          "Aptitude (15): simplification, percentage, HCF, LCM, ratio and proportion, simple and compound interest, area, volume, time and work",
          "Reasoning (10): logical reasoning, puzzles, dice, visual reasoning, alphanumeric reasoning, number series",
        ],
      },
      {
        heading: "Qualifying marks",
        bullets: [
          "Part A: at least 60 of 150 marks (40%). Without this, Part B is not evaluated.",
          "Overall: at least 90 of 300 marks, for all communities.",
          "Ranking uses the combined marks of both parts.",
        ],
      },
      {
        heading: "Where to put your study time",
        paragraphs: [
          "General Tamil is half the paper and also decides whether Part B is evaluated, so it deserves regular practice. In General Studies, Units IV, V and VI account for 55 of the 75 questions.",
          "This summary is based on the syllabus TNPSC dated 12 December 2024. Check the official documents and the latest notification before you plan, as TNPSC can revise them.",
        ],
        links: [OFFICIAL_SYLLABUS, OFFICIAL_SCHEME],
      },
    ],
    faqs: [
      {
        question: "Does TNPSC Group 4 have General English?",
        answer:
          "In the current syllabus, General English is set in place of General Tamil for differently abled candidates only. Other candidates take the Tamil paper.",
      },
      {
        question: "What is the standard of the TNPSC Group 4 exam?",
        answer: "All parts of the paper are set at SSLC (10th standard) level.",
      },
    ],
    seo: {
      title: "TNPSC Group 4 Syllabus & Exam Pattern: Unit-wise Marks",
      description:
        "TNPSC Group 4 syllabus explained unit by unit: question counts for General Tamil, General Studies and aptitude, plus exam pattern and qualifying marks.",
      keywords: ["TNPSC Group 4 syllabus", "TNPSC Group 4 exam pattern", "TNPSC Group 4 qualifying marks"],
    },
  },
  {
    productSlug: "group-4",
    slug: "study-materials",
    label: "Study materials",
    cardDescription: "What to read for each subject, and a simple weekly routine.",
    language: "en",
    heading: "TNPSC Group 4 Study Materials: What to Read",
    intro:
      "You do not need a shelf of guides for TNPSC Group 4. Because the exam is set at SSLC standard, Tamil Nadu school textbooks, the official syllabus and past papers cover most of the ground.",
    updated: "2026-12-27",
    sections: [
      {
        heading: "Books and sources by subject",
        table: {
          caption: "Suggested study materials",
          head: ["Subject", "Read first", "Then practise"],
          rows: [
            ["General Tamil", "Tamil textbooks, classes 6 to 10", "Grammar, vocabulary and literature questions"],
            ["General Science", "Science textbooks, classes 6 to 10", "Physics, chemistry and biology topics"],
            ["Geography", "Social Science textbooks, classes 6 to 10", "Rivers, climate, soil and population"],
            ["History", "Social Science textbooks, classes 6 to 10; class 12 History for depth", "National movement and Tamil Nadu history"],
            ["Indian Polity", "Civics units, classes 6 to 10; class 12 Political Science for depth", "Constitution, Parliament and local government"],
            ["Economy", "Economics units, classes 9 and 10; class 12 Economics for depth", "Planning, taxes and Tamil Nadu schemes"],
            ["Aptitude and Reasoning", "Maths textbooks, classes 6 to 10", "Percentage, ratio, interest and series"],
          ],
        },
      },
      {
        heading: "Free official sources",
        bullets: [
          "The TNPSC website for the syllabus, notifications, past papers and answer keys",
          "Tamil Nadu government school textbooks, which are free to download from the state textbook website",
          "A daily newspaper for current affairs and government schemes",
        ],
        links: [
          OFFICIAL_SYLLABUS,
          { label: "TNPSC official website", href: "https://tnpsc.gov.in/" },
          { label: "Tamil Nadu school textbooks", href: "https://textbookcorp.tn.gov.in/" },
        ],
      },
      {
        heading: "A weekly routine that works with a job or college",
        bullets: [
          "Four days: read one topic, then answer questions on it the same day.",
          "One day: aptitude and reasoning only.",
          "One day: attempt one previous year paper.",
          "One day: review your mistakes and read them again in the textbook.",
        ],
      },
      {
        heading: "Where Radience Group 4 fits in",
        paragraphs: [
          "Radience Group 4 is for practice and revision, alongside your textbooks. It gives you topic-wise questions with explanations in Tamil and English, and past papers to test yourself.",
        ],
      },
    ],
    faqs: [
      {
        question: "Are school textbooks enough for TNPSC Group 4?",
        answer:
          "They cover most of the static syllabus, which is set at SSLC standard. Add current affairs, Tamil Nadu government schemes and regular question practice.",
      },
      {
        question: "Does Radience Group 4 provide textbook PDFs?",
        answer:
          "No. Download textbooks from the official Tamil Nadu sources linked above, and use the app to practise what you have read.",
      },
    ],
    seo: {
      title: "TNPSC Group 4 Study Materials: Books by Subject",
      description:
        "Which books to read for TNPSC Group 4, subject by subject, with free official sources, a weekly study routine and practice in Tamil and English.",
      keywords: ["TNPSC Group 4 study materials", "TNPSC Group 4 books", "TNPSC Group 4 study plan"],
    },
  },
  {
    productSlug: "group-4",
    slug: "questions-in-tamil",
    label: "தமிழில் வினாக்கள்",
    cardDescription: "TNPSC Group 4 questions in Tamil, with answers and explanations.",
    language: "ta",
    heading: "TNPSC குரூப் 4 வினா விடை தமிழில்",
    intro:
      "TNPSC குரூப் 4 தேர்வுக்கான மாதிரி வினாக்களை விடை மற்றும் விளக்கத்துடன் தமிழில் பயிற்சி செய்யுங்கள். Radience Group 4 செயலியில் 10,000 பயிற்சி வினாக்கள் தமிழிலும் ஆங்கிலத்திலும் உள்ளன.",
    updated: "2026-12-27",
    sections: [
      { heading: "மாதிரி வினாக்கள்", questions: SAMPLE_QUESTIONS_TAMIL },
      {
        heading: "பொதுத்தமிழ்: அலகு வாரியாக வினாக்கள்",
        table: {
          caption: "தேர்வில் கேட்கப்படும் வினாக்களும் செயலியில் உள்ள வினாக்களும்",
          head: ["அலகு", "தேர்வில்", "செயலியில்"],
          rows: [
            ["இலக்கணம்", "25", "1,203"],
            ["சொல்லகராதி", "15", "741"],
            ["எழுதும் திறன்", "15", "695"],
            ["கலைச்சொற்கள்", "10", "500"],
            ["வாசித்தல் – புரிந்துகொள்ளும் திறன்", "15", "803"],
            ["எளிய மொழிபெயர்ப்பு", "5", "249"],
            ["இலக்கியம், தமிழ் அறிஞர்கள்", "15", "730"],
          ],
        },
        paragraphs: [
          "பொதுத்தமிழ் பகுதியில் 150 மதிப்பெண்களுக்குக் குறைந்தது 60 மதிப்பெண்கள் பெற வேண்டும். இல்லையெனில் பொது அறிவுப் பகுதி மதிப்பீடு செய்யப்படாது.",
        ],
      },
      {
        heading: "முந்தைய ஆண்டு வினாத்தாள்கள்",
        paragraphs: [
          "2012 முதல் 2025 வரை நடந்த ஏழு தேர்வுகளின் பொதுத்தமிழ் மற்றும் பொது அறிவு வினாத்தாள்கள் செயலியில் உள்ளன. நேரக் கட்டுப்பாட்டுடன் தேர்வாகவோ, நேரக் கட்டுப்பாடு இல்லாமல் பயிற்சியாகவோ எழுதலாம்.",
        ],
      },
    ],
    faqs: [
      {
        question: "எல்லா வினாக்களும் தமிழில் உள்ளனவா?",
        answer:
          "ஆம். பயிற்சி வினாக்கள், விடைகள், விளக்கங்கள் அனைத்தும் தமிழிலும் ஆங்கிலத்திலும் உள்ளன.",
      },
      {
        question: "குரூப் 4 தேர்வில் மொத்தம் எத்தனை வினாக்கள்?",
        answer:
          "மொத்தம் 200 வினாக்கள், 300 மதிப்பெண்கள், மூன்று மணி நேரம்.",
      },
    ],
    seo: {
      title: "TNPSC Group 4 Questions in Tamil | குரூப் 4 வினா விடை",
      description:
        "TNPSC குரூப் 4 வினா விடை தமிழில். மாதிரி வினாக்கள், விடைகள், விளக்கங்கள். TNPSC Group 4 questions in Tamil with answers.",
      keywords: [
        "TNPSC Group 4 questions in Tamil",
        "TNPSC குரூப் 4 வினா விடை",
        "குரூப் 4 மாதிரி வினாக்கள்",
      ],
    },
  },
];

export function getGuidesForProduct(productSlug: string): ProductGuide[] {
  return PRODUCT_GUIDES.filter((guide) => guide.productSlug === productSlug);
}

export function getGuide(productSlug: string, slug: string): ProductGuide | undefined {
  return PRODUCT_GUIDES.find((g) => g.productSlug === productSlug && g.slug === slug);
}
