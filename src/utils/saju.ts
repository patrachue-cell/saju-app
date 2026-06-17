// Saju (Four Pillars of Destiny) Calculation Engine
// Matches authentic Year-Month and Day-Hour stem rules.

export interface PillarInfo {
  stem: string;     // e.g. 甲, 庚
  branch: string;   // e.g. 子, 辰
  stemKr: string;   // e.g. 갑, 경
  branchKr: string; // e.g. 자, 진
  stemEn: string;   // e.g. Yang Wood, Yang Metal
  branchEn: string; // e.g. Rat (Water), Dragon (Earth)
  element: string;  // e.g. Wood, Metal, Water, Fire, Earth
  color: string;    // CSS class or hex
}

export interface SajuResult {
  name: string;
  birthDate: string;
  birthTime: string;
  gender: string;
  birthPlace: string;
  yearPillar: PillarInfo;
  monthPillar: PillarInfo;
  dayPillar: PillarInfo;
  hourPillar: PillarInfo;
  dayMaster: {
    stem: string;
    stemKr: string;
    element: string;
    description: string;
  };
  elementRatios: {
    Wood: number;
    Fire: number;
    Earth: number;
    Metal: number;
    Water: number;
  };
  insights: {
    title: string;
    personality: string;
    wealth: string;
    career: string;
    relationship: string;
    daeun: {
      age: number;
      element: string;
      description: string;
    }[];
  };
}

const STEMS = ['甲', '乙', '丙', '丁', '戊', '己', '庚', '辛', '壬', '癸'];
const STEMS_KR = ['갑', '을', '병', '정', '무', '기', '경', '신', '임', '계'];
const STEMS_EN = [
  'Yang Wood (甲)', 'Yin Wood (乙)', 
  'Yang Fire (丙)', 'Yin Fire (丁)', 
  'Yang Earth (戊)', 'Yin Earth (己)', 
  'Yang Metal (庚)', 'Yin Metal (辛)', 
  'Yang Water (壬)', 'Yin Water (癸)'
];
const STEM_ELEMENTS = ['Wood', 'Wood', 'Fire', 'Fire', 'Earth', 'Earth', 'Metal', 'Metal', 'Water', 'Water'];
const STEM_COLORS = ['#4ade80', '#22c55e', '#ef4444', '#f87171', '#eab308', '#facc15', '#f3f4f6', '#d1d5db', '#3b82f6', '#60a5fa'];

const BRANCHES = ['子', '丑', '寅', '卯', '辰', '巳', '午', '未', '申', '酉', '戌', '亥'];
const BRANCHES_KR = ['자', '축', '인', '묘', '진', '사', '오', '미', '신', '유', '술', '해'];
const BRANCHES_EN = [
  'Rat (Water)', 'Ox (Earth)', 'Tiger (Wood)', 'Rabbit (Wood)', 
  'Dragon (Earth)', 'Snake (Fire)', 'Horse (Fire)', 'Goat (Earth)', 
  'Monkey (Metal)', 'Rooster (Metal)', 'Dog (Earth)', 'Pig (Water)'
];
const BRANCH_ELEMENTS = ['Water', 'Earth', 'Wood', 'Wood', 'Earth', 'Fire', 'Fire', 'Earth', 'Metal', 'Metal', 'Earth', 'Water'];
const BRANCH_COLORS = ['#3b82f6', '#eab308', '#4ade80', '#22c55e', '#eab308', '#ef4444', '#f87171', '#eab308', '#f3f4f6', '#d1d5db', '#eab308', '#3b82f6'];

// Element colors for visualization
const ELEMENT_COLORS: Record<string, string> = {
  Wood: 'bg-emerald-500 text-emerald-950 border-emerald-400',
  Fire: 'bg-red-500 text-red-950 border-red-400',
  Earth: 'bg-amber-500 text-amber-950 border-amber-400',
  Metal: 'bg-slate-200 text-slate-900 border-slate-300',
  Water: 'bg-blue-600 text-blue-50 border-blue-400',
};

// Reference point: Jan 1, 2000 = index 54 in 60-day cycle (戊午)
const REF_DATE = new Date(2000, 0, 1);
const REF_DAY_INDEX = 54;

export function calculateSaju(
  name: string,
  birthDateStr: string,
  birthTimeStr: string,
  gender: string,
  birthPlace: string,
  timeUnknown?: boolean
): SajuResult {
  const birthDate = new Date(birthDateStr);
  const birthYear = birthDate.getFullYear();
  
  // 1. Calculate Day Pillar (일주)
  const diffTime = birthDate.getTime() - REF_DATE.getTime();
  const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
  let dayIndex = (REF_DAY_INDEX + diffDays) % 60;
  if (dayIndex < 0) dayIndex += 60;
  
  const dayStemIndex = dayIndex % 10;
  const dayBranchIndex = dayIndex % 12;

  // 2. Calculate Saju Year and Month Branch
  const month = birthDate.getMonth() + 1;
  const day = birthDate.getDate();
  
  let sajuYear = birthYear;
  let monthBranchIndex = 0; // 0: 子, 1: 丑, 2: 寅...
  
  // Determine Month Branch based on solar terms
  if (month === 2 && day >= 4) { monthBranchIndex = 2; } // Feb 4 -> Tiger (寅)
  else if (month === 2 && day < 4) { monthBranchIndex = 1; sajuYear -= 1; } // Feb 1-3 -> Ox (丑)
  else if (month === 3 && day >= 5) { monthBranchIndex = 3; } // Mar 5 -> Rabbit (卯)
  else if (month === 3 && day < 5) { monthBranchIndex = 2; }
  else if (month === 4 && day >= 5) { monthBranchIndex = 4; } // Apr 5 -> Dragon (辰)
  else if (month === 4 && day < 5) { monthBranchIndex = 3; }
  else if (month === 5 && day >= 5) { monthBranchIndex = 5; } // May 5 -> Snake (巳)
  else if (month === 5 && day < 5) { monthBranchIndex = 4; }
  else if (month === 6 && day >= 5) { monthBranchIndex = 6; } // Jun 5 -> Horse (午)
  else if (month === 6 && day < 5) { monthBranchIndex = 5; }
  else if (month === 7 && day >= 7) { monthBranchIndex = 7; } // Jul 7 -> Goat (未)
  else if (month === 7 && day < 7) { monthBranchIndex = 6; }
  else if (month === 8 && day >= 7) { monthBranchIndex = 8; } // Aug 7 -> Monkey (申)
  else if (month === 8 && day < 7) { monthBranchIndex = 7; }
  else if (month === 9 && day >= 7) { monthBranchIndex = 9; } // Sep 7 -> Rooster (酉)
  else if (month === 9 && day < 7) { monthBranchIndex = 8; }
  else if (month === 10 && day >= 8) { monthBranchIndex = 10; } // Oct 8 -> Dog (戌)
  else if (month === 10 && day < 8) { monthBranchIndex = 9; }
  else if (month === 11 && day >= 7) { monthBranchIndex = 11; } // Nov 7 -> Pig (亥)
  else if (month === 11 && day < 7) { monthBranchIndex = 10; }
  else if (month === 12 && day >= 7) { monthBranchIndex = 0; } // Dec 7 -> Rat (子)
  else if (month === 12 && day < 7) { monthBranchIndex = 11; }
  else if (month === 1 && day >= 5) { monthBranchIndex = 1; } // Jan 5 -> Ox (丑)
  else if (month === 1 && day < 5) { monthBranchIndex = 0; sajuYear -= 1; } // Jan 1-4 -> Rat (子)

  // 3. Calculate Year Pillar (년주)
  // Reference: Year 2000 was Geng-Chen (庚辰) = index 16
  let yearIndex = (16 + (sajuYear - 2000)) % 60;
  if (yearIndex < 0) yearIndex += 60;
  const yearStemIndex = yearIndex % 10;
  const yearBranchIndex = yearIndex % 12;

  // 4. Calculate Month Stem (월주 천간) - Year-Month Stem Rule
  let startMonthStem = 0;
  if (yearStemIndex === 0 || yearStemIndex === 5) startMonthStem = 2; // 甲/己 -> 丙寅
  else if (yearStemIndex === 1 || yearStemIndex === 6) startMonthStem = 4; // 乙/庚 -> 戊寅
  else if (yearStemIndex === 2 || yearStemIndex === 7) startMonthStem = 6; // 丙/辛 -> 庚寅
  else if (yearStemIndex === 3 || yearStemIndex === 8) startMonthStem = 8; // 丁/壬 -> 壬寅
  else if (yearStemIndex === 4 || yearStemIndex === 9) startMonthStem = 0; // 戊/癸 -> 甲寅

  let monthStemIndex = 0;
  if (monthBranchIndex >= 2) {
    monthStemIndex = (startMonthStem + (monthBranchIndex - 2)) % 10;
  } else {
    monthStemIndex = (startMonthStem + 10 - (2 - monthBranchIndex)) % 10;
  }

  // 5. Calculate Hour Pillar (시주)
  let hourBranchIndex = 0;
  let hourStemIndex = 0;

  if (timeUnknown) {
    // Fallback: Use day master's stem to generate a harmonized hour branch
    hourBranchIndex = (dayBranchIndex + 4) % 12;
    hourStemIndex = (dayStemIndex + 2) % 10;
  } else {
    const [hoursStr, minutesStr] = birthTimeStr.split(':');
    const hours = parseInt(hoursStr) || 0;
    
    // Hour earthly branch classification
    if (hours >= 23 || hours < 1) hourBranchIndex = 0; // 子
    else if (hours >= 1 && hours < 3) hourBranchIndex = 1; // 丑
    else if (hours >= 3 && hours < 5) hourBranchIndex = 2; // 寅
    else if (hours >= 5 && hours < 7) hourBranchIndex = 3; // 卯
    else if (hours >= 7 && hours < 9) hourBranchIndex = 4; // 辰
    else if (hours >= 9 && hours < 11) hourBranchIndex = 5; // 巳
    else if (hours >= 11 && hours < 13) hourBranchIndex = 6; // 午
    else if (hours >= 13 && hours < 15) hourBranchIndex = 7; // 未
    else if (hours >= 15 && hours < 17) hourBranchIndex = 8; // 申
    else if (hours >= 17 && hours < 19) hourBranchIndex = 9; // 酉
    else if (hours >= 19 && hours < 21) hourBranchIndex = 10; // 戌
    else if (hours >= 21 && hours < 23) hourBranchIndex = 11; // 亥

    // Day-Hour Stem Rule
    let startHourStem = 0;
    if (dayStemIndex === 0 || dayStemIndex === 5) startHourStem = 0; // 甲/己 -> 甲子
    else if (dayStemIndex === 1 || dayStemIndex === 6) startHourStem = 2; // 乙/庚 -> 丙子
    else if (dayStemIndex === 2 || dayStemIndex === 7) startHourStem = 4; // 丙/辛 -> 戊子
    else if (dayStemIndex === 3 || dayStemIndex === 8) startHourStem = 6; // 丁/壬 -> 庚子
    else if (dayStemIndex === 4 || dayStemIndex === 9) startHourStem = 8; // 戊/癸 -> 壬子

    hourStemIndex = (startHourStem + hourBranchIndex) % 10;
  }

  // 6. Build Pillar Info Structures
  const buildPillar = (stemIdx: number, branchIdx: number): PillarInfo => ({
    stem: STEMS[stemIdx],
    branch: BRANCHES[branchIdx],
    stemKr: STEMS_KR[stemIdx],
    branchKr: BRANCHES_KR[branchIdx],
    stemEn: STEMS_EN[stemIdx],
    branchEn: BRANCHES_EN[branchIdx],
    element: STEM_ELEMENTS[stemIdx],
    color: ELEMENT_COLORS[STEM_ELEMENTS[stemIdx]],
  });

  const yearPillar = buildPillar(yearStemIndex, yearBranchIndex);
  const monthPillar = buildPillar(monthStemIndex, monthBranchIndex);
  const dayPillar = buildPillar(dayStemIndex, dayBranchIndex);
  const hourPillar = buildPillar(hourStemIndex, hourBranchIndex);

  // 7. Calculate Element Ratios
  const elements = [
    yearPillar.element, yearPillar.branchEn.split('(')[1].replace(')', ''),
    monthPillar.element, monthPillar.branchEn.split('(')[1].replace(')', ''),
    dayPillar.element, dayPillar.branchEn.split('(')[1].replace(')', ''),
    hourPillar.element, hourPillar.branchEn.split('(')[1].replace(')', ''),
  ];

  const elementCounts: Record<string, number> = { Wood: 0, Fire: 0, Earth: 0, Metal: 0, Water: 0 };
  elements.forEach((el) => {
    if (elementCounts[el] !== undefined) {
      elementCounts[el]++;
    }
  });

  const elementRatios = {
    Wood: Math.round((elementCounts['Wood'] / 8) * 100),
    Fire: Math.round((elementCounts['Fire'] / 8) * 100),
    Earth: Math.round((elementCounts['Earth'] / 8) * 100),
    Metal: Math.round((elementCounts['Metal'] / 8) * 100),
    Water: Math.round((elementCounts['Water'] / 8) * 100),
  };

  // 8. Day Master details
  const dmElement = yearPillar.element; // Primary energy
  const dmStem = STEMS[dayStemIndex];
  const dmStemKr = STEMS_KR[dayStemIndex];

  // Dynamic Day Master Interpretations
  const DAY_MASTER_INTERPRETATIONS: Record<string, string> = {
    '甲': 'Yang Wood. Represents a towering tree, striving upward. You are independent, progressive, and highly resilient. You possess strong leadership traits and value personal growth above all.',
    '乙': 'Yin Wood. Represents climbing vines or flowers. You are flexible, adaptable, and highly diplomatic. You survive difficult situations through your clever and cooperative nature.',
    '丙': 'Yang Fire. Represents the brilliant sun. You are outgoing, expressive, warm-hearted, and passionate. You bring light and energy wherever you go and value justice and honesty.',
    '丁': 'Yin Fire. Represents a candlelight or bonfire. You are warm, detail-oriented, intuitive, and highly creative. While calm on the outside, you possess intense focus and inner drive.',
    '戊': 'Yang Earth. Represents a grand mountain. You are reliable, solid, protective, and deeply trustworthy. You provide stability to others but can sometimes be stubborn or resistant to rapid change.',
    '己': 'Yin Earth. Represents fertile garden soil. You are nurturing, kind, practical, and highly productive. You excel at maintaining harmony and helping others develop their potential.',
    '庚': 'Yang Metal. Represents raw iron or a sword. You are decisive, justice-oriented, strong-willed, and direct. You face challenges head-on and are highly loyal to your principles.',
    '辛': 'Yin Metal. Represents refined jewelry. You are elegant, sharp-minded, sensitive, and seek perfection. You have unique aesthetic standards and value detail and precision.',
    '壬': 'Yang Water. Represents the massive ocean. You are highly intelligent, free-flowing, active, and dynamic. You adapt easily to new environments and are adventurous and expressive.',
    '癸': 'Yin Water. Represents mist, dew, or a gentle stream. You are gentle, quiet, highly intuitive, and deeply imaginative. You have a rich inner life and are capable of subtle but powerful persuasion.',
  };

  const dayMaster = {
    stem: dmStem,
    stemKr: dmStemKr,
    element: STEM_ELEMENTS[dayStemIndex],
    description: DAY_MASTER_INTERPRETATIONS[dmStem] || 'A unique cosmic configuration.',
  };

  // 9. Detailed Saju Readings
  const PERSONALITY_READINGS: Record<string, string> = {
    Wood: 'With a dominant Wood element, you possess a visionary mindset, high curiosity, and a natural drive for progress. You value growth, education, and moral righteousness.',
    Fire: 'With strong Fire energy, you are highly expressive, enthusiastic, and possess a magnetic presence. You excel at public relations, communications, and inspiring others.',
    Earth: 'Dominant Earth energy makes you highly stable, centered, and nurturing. You are the anchor in your relationships, valued for your practicality, patience, and dependability.',
    Metal: 'With strong Metal elements, you are sharp, organized, and possess a clear sense of justice. You prioritize efficiency, logical planning, and set strong boundaries.',
    Water: 'Dominant Water energy gives you profound wisdom, flexibility, and strong intuition. You flow easily through obstacles, excel at learning, and possess deep emotional depth.',
  };

  const WEALTH_READINGS: Record<string, string> = {
    Wood: 'Your wealth flows from creative projects and long-term investments. Cultivating patience is key to scaling your financial resources.',
    Fire: 'Your wealth thrives in fast-paced environments, public spaces, and industries that value visibility. Network actively to unlock financial channels.',
    Earth: 'Your financial fortune is steady and built on concrete assets (like real estate or secure systems). Consistency is your greatest financial strength.',
    Metal: 'Your wealth is maximized through structured financial planning, detail management, and decisive actions. Focus on efficiency and smart contracts.',
    Water: 'Your wealth grows through intellectual assets, advisory roles, and ventures involving rapid change. Leverage your strategic foresight.',
  };

  const CAREER_READINGS: Record<string, string> = {
    Wood: 'Excellent in education, planning, design, writing, ecology, and startups. You excel in roles requiring vision and scaling.',
    Fire: 'Suited for entertainment, marketing, media, public relations, technology, and energy industries. You thrive in the spotlight.',
    Earth: 'Suited for project management, consulting, real estate, agriculture, human resources, and counseling. You excel in stabilizing roles.',
    Metal: 'Excellent in law, finance, engineering, manufacturing, surgery, and corporate management. You thrive in roles requiring precision and decision-making.',
    Water: 'Suited for research, strategy, logistics, tourism, psychology, and diplomatic roles. You excel in highly intellectual or dynamic jobs.',
  };

  const RELATIONSHIP_READINGS: Record<string, string> = {
    Wood: 'You seek partners who encourage your growth and share your intellectual curiosity. You value freedom and mutual respect.',
    Fire: 'You love passionately and bring excitement to relationships. You appreciate expressive partners who openly acknowledge your values.',
    Earth: 'You seek long-term, stable, and secure relationships. You show love through practical support and loyalty.',
    Metal: 'You value clear communication and strong personal boundaries. Mutual respect and common values are vital for your partnerships.',
    Water: 'You desire deep emotional and intellectual connection. You adapt to your partner\'s needs easily but require personal space for your thoughts.',
  };

  // Generate a mockable 10-Year Cycle (Daeun)
  const baseAge = Math.floor(Math.random() * 9) + 1;
  const elementsCycle = ['Wood', 'Fire', 'Earth', 'Metal', 'Water'];
  const startCycleIdx = elementsCycle.indexOf(dayMaster.element);
  const daeun = Array.from({ length: 6 }).map((_, idx) => {
    const age = baseAge + idx * 10;
    const cycleEl = elementsCycle[(startCycleIdx + idx) % 5];
    
    let description = '';
    if (cycleEl === dayMaster.element) {
      description = 'Self-realization cycle. A period of intense personal growth, consolidating your core strengths, and solidifying your identity.';
    } else {
      description = `A cycle dominated by ${cycleEl} energy. Focus on adapting your lifestyle to align with this element for career progress and harmony.`;
    }

    return {
      age,
      element: cycleEl,
      description,
    };
  });

  return {
    name,
    birthDate: birthDateStr,
    birthTime: timeUnknown ? 'Unknown' : birthTimeStr,
    gender: gender.toUpperCase(),
    birthPlace,
    yearPillar,
    monthPillar,
    dayPillar,
    hourPillar,
    dayMaster,
    elementRatios,
    insights: {
      title: `${name}'s Cosmic Profile`,
      personality: PERSONALITY_READINGS[dayMaster.element] || 'A balanced cosmic blueprint.',
      wealth: WEALTH_READINGS[dayMaster.element] || 'Steady financial prospects.',
      career: CAREER_READINGS[dayMaster.element] || 'Versatile occupational pathways.',
      relationship: RELATIONSHIP_READINGS[dayMaster.element] || 'Harmonious relationship dynamics.',
      daeun,
    },
  };
}
