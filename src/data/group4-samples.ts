/** Free sample questions, copied from the app's question bank (rows marked "Verified" only). */
export interface SampleQuestion {
  id: string;
  subject: string;
  question: string;
  options: string[];
  answer: "A" | "B" | "C" | "D";
  explanation: string;
}

export const SAMPLE_QUESTIONS: SampleQuestion[] = [
  {
    id: "GS-00005",
    subject: "Indian Polity",
    question: "Which Article of the Constitution abolishes untouchability?",
    options: ["Article 14", "Article 16", "Article 21", "Article 17"],
    answer: "D",
    explanation:
      "Article 17 abolishes untouchability. Article 14 is equality before law, 16 equal opportunity in public employment and 21 protection of life and personal liberty.",
  },
  {
    id: "GS-00022",
    subject: "Indian Polity",
    question: "What is the minimum age to become a member of the Rajya Sabha?",
    options: ["21", "25", "35", "30"],
    answer: "D",
    explanation:
      "Under Article 84 it is 30 for the Rajya Sabha and 25 for the Lok Sabha. The President and Vice-President must be at least 35.",
  },
  {
    id: "GS-00003",
    subject: "History of India",
    question: "At which Indus Valley site was a dockyard found?",
    options: ["Mohenjo-daro", "Harappa", "Lothal", "Kalibangan"],
    answer: "C",
    explanation:
      "The dockyard was found at Lothal in Gujarat and points to maritime trade.",
  },
  {
    id: "GS-00019",
    subject: "Indian National Movement",
    question: "Who presided over the first session of the Indian National Congress in 1885?",
    options: ["Dadabhai Naoroji", "W.C. Bonnerjee", "A.O. Hume", "Badruddin Tyabji"],
    answer: "B",
    explanation:
      "W.C. Bonnerjee presided at Bombay. A.O. Hume played a key role in founding the Congress but did not preside.",
  },
  {
    id: "GS-00017",
    subject: "Geography",
    question: "Which is the longest river of peninsular India?",
    options: ["Krishna", "Cauvery", "Godavari", "Mahanadi"],
    answer: "C",
    explanation:
      "The Godavari rises in Nashik district, Maharashtra, runs about 1,465 km and is also called Dakshin Ganga or Vridha Ganga.",
  },
  {
    id: "GS-00016",
    subject: "General Science",
    question: "Which disease is caused by a lack of vitamin C?",
    options: ["Scurvy", "Rickets", "Night blindness", "Beriberi"],
    answer: "A",
    explanation:
      "Scurvy comes from lack of vitamin C, rickets of D, night blindness of A and beriberi of B1.",
  },
  {
    id: "GS-00023",
    subject: "Indian Economy",
    question: "Which sector was given priority in the First Five Year Plan (1951–56)?",
    options: ["Heavy industry", "Agriculture", "Tourism", "Information technology"],
    answer: "B",
    explanation:
      "The First Plan put agriculture, including irrigation, first. The Second Plan (Mahalanobis model) stressed heavy industry.",
  },
  {
    id: "APT-00006",
    subject: "Aptitude",
    question:
      "The HCF of two numbers is 12 and their LCM is 180. If one number is 36, what is the other?",
    options: ["48", "60", "72", "90"],
    answer: "B",
    explanation:
      "Product of the numbers = HCF × LCM, so the other number is 12 × 180 ÷ 36 = 60.",
  },
  {
    id: "APT-00018",
    subject: "Aptitude",
    question:
      "At simple interest, a sum doubles in 8 years. What is the yearly rate of interest?",
    options: ["8%", "10%", "25%", "12.5%"],
    answer: "D",
    explanation:
      "For the sum to double, the interest must equal the principal, so the rate is 100 ÷ 8 = 12.5%.",
  },
  {
    id: "APT-00048",
    subject: "Reasoning",
    question: "Complete the series: 2, 5, 10, 17, 26, ?",
    options: ["35", "36", "37", "39"],
    answer: "C",
    explanation: "Each term is n² + 1, so the next is 36 + 1 = 37.",
  },
];

export const SAMPLE_QUESTIONS_TAMIL: SampleQuestion[] = [
  {
    id: "GS-00014",
    subject: "திருக்குறள்",
    question: "திருக்குறளின் பொருட்பாலில் உள்ள அதிகாரங்களின் எண்ணிக்கை எவ்வளவு?",
    options: ["25", "38", "133", "70"],
    answer: "D",
    explanation:
      "அறத்துப்பால் 38 + பொருட்பால் 70 + காமத்துப்பால் 25 = 133 அதிகாரங்கள்.",
  },
  {
    id: "GS-00012",
    subject: "தமிழக வரலாறு",
    question: "கீழடி அகழாய்வுத் தளம் எந்த ஆற்றின் கரைப்பகுதியில் அமைந்துள்ளது?",
    options: ["காவிரி", "தாமிரபரணி", "வைகை", "பாலாறு"],
    answer: "C",
    explanation:
      "கீழடி, சிவகங்கை மாவட்டத்தில் வைகை ஆற்றுப் பகுதியில் உள்ளது. தாமிரபரணிக் கரையில் ஆதிச்சநல்லூர் உள்ளது.",
  },
  {
    id: "GS-00013",
    subject: "தமிழக வரலாறு",
    question:
      "1930-இல் இராஜாஜி தலைமையில் நடைபெற்ற வேதாரண்யம் உப்புச் சத்தியாகிரக யாத்திரை எங்கிருந்து தொடங்கியது?",
    options: ["மதுரை", "திருச்சிராப்பள்ளி", "சென்னை", "தூத்துக்குடி"],
    answer: "B",
    explanation:
      "1930 ஏப்ரலில் யாத்திரை திருச்சிராப்பள்ளியில் தொடங்கி, தஞ்சைப் பகுதி வழியாக வேதாரண்யம் கடற்கரையை அடைந்தது.",
  },
  {
    id: "GS-00015",
    subject: "சமூக சீர்திருத்தம்",
    question: "1925-இல் தந்தை பெரியார் தொடங்கிய வார இதழ் எது?",
    options: ["குடி அரசு", "திராவிட நாடு", "இந்தியா", "சுதேசமித்திரன்"],
    answer: "A",
    explanation:
      "‘குடி அரசு’ 1925-இல் தொடங்கப்பட்டு சுயமரியாதைக் கருத்துகளைப் பரப்பியது. திராவிட நாடு – அண்ணா; சுதேசமித்திரன் – ஜி. சுப்பிரமணிய ஐயர்; இந்தியா இதழில் பாரதியார் ஆசிரியராகப் பணியாற்றினார்.",
  },
  {
    id: "GS-00029",
    subject: "விடுதலைப் போராட்டம்",
    question: "1906-இல் சுதேசி நீராவிக் கப்பல் நிறுவனத்தைத் தொடங்கியவர் யார்?",
    options: ["சுப்பிரமணிய சிவா", "வ.வே.சு. ஐயர்", "திருப்பூர் குமரன்", "வ.உ. சிதம்பரனார்"],
    answer: "D",
    explanation:
      "ஆங்கிலேயரின் கடல் வணிக ஆதிக்கத்துக்கு எதிராகத் தூத்துக்குடி–கொழும்பு இடையே கப்பல் இயக்கியதால் ‘கப்பலோட்டிய தமிழன்’ எனப் போற்றப்படுகிறார்.",
  },
  {
    id: "GS-00024",
    subject: "பொருளாதாரம்",
    question: "2015 ஜனவரி 1-இல் திட்டக் குழுவுக்கு மாற்றாக அமைக்கப்பட்ட அமைப்பு எது?",
    options: ["நிதி ஆயோக்", "நிதிக்குழு", "தேசிய வளர்ச்சிக் குழு", "செபி"],
    answer: "A",
    explanation:
      "1950-இல் அமைக்கப்பட்ட திட்டக் குழுவுக்கு மாற்றாக நிதி ஆயோக் உருவாக்கப்பட்டது; இதன் தலைவர் பிரதமர்.",
  },
  {
    id: "APT-00013",
    subject: "திறனறிவு",
    question:
      "12 பேர் ஒரு வேலையை 15 நாள்களில் முடிப்பர். அதே வேலையை 20 பேர் எத்தனை நாள்களில் முடிப்பர்?",
    options: ["25", "10", "12", "9"],
    answer: "D",
    explanation: "மொத்த வேலை = 12 × 15 = 180 ஆள்-நாள்கள். 180 ÷ 20 = 9 நாள்கள்.",
  },
  {
    id: "APT-00041",
    subject: "திறனறிவு",
    question: "₹5,000-க்கு ஆண்டுக்கு 6% வீதம் 3 ஆண்டுகளுக்குத் தனிவட்டி எவ்வளவு?",
    options: ["₹300", "₹955", "₹900", "₹1,500"],
    answer: "C",
    explanation: "5000 × 6 × 3 ÷ 100 = ₹900.",
  },
];
