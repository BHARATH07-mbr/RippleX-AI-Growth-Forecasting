// Deterministic AI-like habit impact engine
// Generates unique, personalized analysis based on habit + time invested

const HABIT_PROFILES = {
  // keyword → profile config
  read: {
    domain: 'cognitive', skills: ['comprehension', 'vocabulary', 'critical thinking', 'concentration'],
    mindsetCore: 'intellectual curiosity', identityLabel: 'lifelong learner',
    opportunities: ['writing', 'communication', 'research', 'education', 'leadership'],
  },
  book: {
    domain: 'cognitive', skills: ['knowledge synthesis', 'narrative thinking', 'empathy', 'focus'],
    mindsetCore: 'broad perspective', identityLabel: 'deep thinker',
    opportunities: ['writing', 'communication', 'mentoring', 'publishing'],
  },
  cod: {
    domain: 'technical', skills: ['logic', 'problem decomposition', 'debugging', 'system design'],
    mindsetCore: 'builder mentality', identityLabel: 'software engineer',
    opportunities: ['remote work', 'startups', 'product development', 'high income'],
  },
  program: {
    domain: 'technical', skills: ['algorithms', 'data structures', 'software architecture', 'automation'],
    mindsetCore: 'systematic thinking', identityLabel: 'developer',
    opportunities: ['tech careers', 'freelancing', 'entrepreneurship', 'open source'],
  },
  exercis: {
    domain: 'physical', skills: ['endurance', 'strength', 'body awareness', 'recovery'],
    mindsetCore: 'resilience', identityLabel: 'disciplined athlete',
    opportunities: ['health longevity', 'confidence', 'sports', 'coaching'],
  },
  workout: {
    domain: 'physical', skills: ['strength', 'cardiovascular fitness', 'discipline', 'consistency'],
    mindsetCore: 'physical mastery', identityLabel: 'fit and disciplined person',
    opportunities: ['athletic performance', 'health career', 'coaching', 'confidence'],
  },
  run: {
    domain: 'physical', skills: ['endurance', 'pacing', 'mental toughness', 'stamina'],
    mindsetCore: 'persistence', identityLabel: 'runner',
    opportunities: ['marathons', 'fitness community', 'mental clarity', 'longevity'],
  },
  meditat: {
    domain: 'mental', skills: ['focus', 'breath control', 'self-awareness', 'equanimity'],
    mindsetCore: 'inner stillness', identityLabel: 'grounded and mindful person',
    opportunities: ['leadership', 'emotional intelligence', 'therapy', 'teaching'],
  },
  mindful: {
    domain: 'mental', skills: ['presence', 'emotional regulation', 'stress management', 'clarity'],
    mindsetCore: 'present-moment awareness', identityLabel: 'mindful practitioner',
    opportunities: ['wellness', 'coaching', 'relationships', 'decision making'],
  },
  writ: {
    domain: 'creative', skills: ['clarity of expression', 'storytelling', 'persuasion', 'editing'],
    mindsetCore: 'crystallized thinking', identityLabel: 'writer and communicator',
    opportunities: ['publishing', 'content creation', 'journalism', 'thought leadership'],
  },
  journal: {
    domain: 'reflective', skills: ['self-awareness', 'emotional processing', 'pattern recognition', 'clarity'],
    mindsetCore: 'radical self-honesty', identityLabel: 'deeply self-aware individual',
    opportunities: ['mental health', 'decision making', 'writing career', 'coaching'],
  },
  language: {
    domain: 'linguistic', skills: ['pronunciation', 'grammar intuition', 'listening', 'cultural fluency'],
    mindsetCore: 'cognitive flexibility', identityLabel: 'bilingual global citizen',
    opportunities: ['global careers', 'travel', 'translation', 'international relationships'],
  },
  spanish: { domain: 'linguistic', skills: ['Spanish fluency', 'cultural understanding', 'listening comprehension'], mindsetCore: 'cultural openness', identityLabel: 'Spanish speaker', opportunities: ['Latin America travel', 'bilingual careers', 'cultural connections'] },
  french: { domain: 'linguistic', skills: ['French fluency', 'literary appreciation', 'accent mastery'], mindsetCore: 'cultural sophistication', identityLabel: 'French speaker', opportunities: ['Europe travel', 'diplomacy', 'fashion and art industries'] },
  guitar: {
    domain: 'musical', skills: ['chord transitions', 'fingerpicking', 'music theory', 'improvisation'],
    mindsetCore: 'creative expression', identityLabel: 'guitarist and musician',
    opportunities: ['performance', 'songwriting', 'band collaboration', 'teaching music'],
  },
  piano: {
    domain: 'musical', skills: ['hand coordination', 'sight-reading', 'dynamics', 'music theory'],
    mindsetCore: 'disciplined artistry', identityLabel: 'pianist',
    opportunities: ['classical performance', 'composing', 'music production', 'teaching'],
  },
  music: {
    domain: 'musical', skills: ['rhythm', 'melody recognition', 'ear training', 'performance'],
    mindsetCore: 'artistic expression', identityLabel: 'musician',
    opportunities: ['performance', 'music production', 'songwriting', 'teaching'],
  },
  draw: {
    domain: 'visual', skills: ['proportion', 'shading', 'composition', 'observational accuracy'],
    mindsetCore: 'visual intelligence', identityLabel: 'visual artist',
    opportunities: ['design', 'illustration', 'animation', 'architecture'],
  },
  paint: {
    domain: 'visual', skills: ['color theory', 'brush control', 'composition', 'artistic style'],
    mindsetCore: 'expressive creativity', identityLabel: 'painter and visual creator',
    opportunities: ['fine art', 'commercial design', 'art therapy', 'gallery exhibitions'],
  },
  speak: {
    domain: 'communication', skills: ['delivery', 'structure', 'eye contact', 'vocal control'],
    mindsetCore: 'confident communication', identityLabel: 'influential public speaker',
    opportunities: ['leadership', 'keynotes', 'sales', 'politics', 'education'],
  },
  present: {
    domain: 'communication', skills: ['slide design', 'narrative flow', 'audience engagement', 'clarity'],
    mindsetCore: 'structured thinking', identityLabel: 'compelling presenter',
    opportunities: ['corporate leadership', 'pitching', 'conferences', 'teaching'],
  },
  sav: {
    domain: 'financial', skills: ['budgeting', 'delayed gratification', 'financial planning', 'investing basics'],
    mindsetCore: 'long-term orientation', identityLabel: 'financially independent person',
    opportunities: ['investment', 'entrepreneurship', 'early retirement', 'financial freedom'],
  },
  invest: {
    domain: 'financial', skills: ['market analysis', 'risk management', 'portfolio building', 'compound growth'],
    mindsetCore: 'wealth-building mindset', identityLabel: 'investor',
    opportunities: ['passive income', 'financial freedom', 'business ownership', 'retirement'],
  },
  cook: {
    domain: 'culinary', skills: ['knife skills', 'flavor pairing', 'technique mastery', 'nutrition knowledge'],
    mindsetCore: 'creative nourishment', identityLabel: 'skilled home chef',
    opportunities: ['healthier lifestyle', 'social connection', 'food blogging', 'culinary career'],
  },
  yoga: {
    domain: 'physical', skills: ['flexibility', 'breath control', 'balance', 'body awareness'],
    mindsetCore: 'mind-body unity', identityLabel: 'yogi and wellness practitioner',
    opportunities: ['teaching yoga', 'wellness coaching', 'stress management', 'longevity'],
  },
  photograph: {
    domain: 'visual', skills: ['composition', 'lighting', 'editing', 'visual storytelling'],
    mindsetCore: 'seeing beauty in the ordinary', identityLabel: 'photographer',
    opportunities: ['freelance photography', 'exhibitions', 'content creation', 'documentary work'],
  },
};

function detectProfile(habitName) {
  if (!habitName) return null;
  const lower = habitName.toLowerCase();
  for (const [keyword, profile] of Object.entries(HABIT_PROFILES)) {
    if (lower.includes(keyword)) return profile;
  }
  return null;
}

function getSpeedLabel(minutesPerDay) {
  if (minutesPerDay >= 120) return { label: 'intensive', adverb: 'rapidly', pace: 'accelerated' };
  if (minutesPerDay >= 60)  return { label: 'dedicated', adverb: 'steadily', pace: 'strong' };
  if (minutesPerDay >= 30)  return { label: 'consistent', adverb: 'gradually', pace: 'solid' };
  return { label: 'light', adverb: 'slowly but surely', pace: 'gentle' };
}

function buildTimelineStage(stage, profile, habit, speed, hoursAtStage) {
  const h = Math.round(hoursAtStage);
  const skillsEarly = profile.skills.slice(0, 2).join(' and ');
  const skillsAll = profile.skills.join(', ');
  const opp = profile.opportunities.slice(0, 2).join(' and ');

  const templates = {
    '1 Month': {
      skillGrowth: `With ${h} hours invested, you're building foundational awareness in ${skillsEarly}. Early friction is giving way to emerging patterns and small but real wins.`,
      lifeImpact: `Daily life begins to shift in subtle ways — sessions feel less effortful, and the habit is starting to anchor into your routine. You're noticing improvements you couldn't have predicted at day one.`,
      mindsetShift: `Your mindset is transitioning from "I'm trying this" to "I do this." ${profile.mindsetCore.charAt(0).toUpperCase() + profile.mindsetCore.slice(1)} is starting to take root.`,
      futureOpportunities: `Early consistency is building the foundation that makes larger opportunities possible. You're developing the discipline that separates those who progress from those who don't.`,
    },
    '6 Months': {
      skillGrowth: `Around ${h} total hours have sharpened your abilities in ${skillsEarly} noticeably. You're moving beyond basics into genuine competence that others can observe.`,
      lifeImpact: `The habit has become a real part of your identity. You notice its effects on your confidence, energy, and how you approach challenges outside of practice itself.`,
      mindsetShift: `${profile.mindsetCore.charAt(0).toUpperCase() + profile.mindsetCore.slice(1)} is now influencing how you think — not just during practice, but in how you approach problems, make decisions, and see yourself.`,
      futureOpportunities: `Doors to ${opp} are beginning to open. Your skill level is crossing the threshold where real-world application and recognition become possible.`,
    },
    '1 Year': {
      skillGrowth: `${h} hours of deliberate practice has developed strong abilities across ${skillsEarly}. You're capable of real-world application and handle challenges that would have stopped you months ago.`,
      lifeImpact: `The transformation is visible — to you and to others. Your confidence, capability, and daily habits have been fundamentally reshaped by a year of consistent investment.`,
      mindsetShift: `You now think like a practitioner. ${profile.mindsetCore.charAt(0).toUpperCase() + profile.mindsetCore.slice(1)} isn't just something you practice — it's part of how you naturally engage with the world.`,
      futureOpportunities: `With a year of consistency behind you, opportunities in ${opp} are increasingly realistic. Your skill and discipline are the kind that attract recognition, collaboration, and advancement.`,
    },
    '5 Years': {
      skillGrowth: `${h} hours has built mastery across ${skillsAll}. You're operating at a level most people who started alongside you never reached — because most stopped.`,
      lifeImpact: `This habit has become deeply woven into your identity and daily life. The compounded benefits extend far beyond the skill itself — into discipline, confidence, opportunity, and who you are.`,
      mindsetShift: `You embody ${profile.mindsetCore}. It shapes not just your practice but your entire approach to challenge, learning, and growth. People sense it in how you carry yourself.`,
      futureOpportunities: `At this level, the opportunities are limited only by your ambition. Mastery in ${profile.domain} opens pathways to ${opp} and beyond — paths invisible to those who never committed.`,
    },
  };

  return templates[stage] || templates['5 Years'];
}

export function generateAIImpact(habitName, minutesPerDay) {
  const profile = detectProfile(habitName) || {
    domain: 'personal development',
    skills: ['focus', 'consistency', 'discipline', 'self-awareness'],
    mindsetCore: 'growth orientation',
    identityLabel: 'dedicated practitioner',
    opportunities: ['personal mastery', 'professional growth', 'community recognition', 'teaching others'],
  };

  const speed = getSpeedLabel(minutesPerDay);
  const dailyHrs = minutesPerDay / 60;
  const hours = {
    '1 Month':  dailyHrs * 30,
    '6 Months': dailyHrs * 182,
    '1 Year':   dailyHrs * 365,
    '5 Years':  dailyHrs * 1825,
  };

  const display = habitName || 'this habit';
  const capitalDisplay = display.charAt(0).toUpperCase() + display.slice(1);

  const timeline = {};
  for (const stage of ['1 Month', '6 Months', '1 Year', '5 Years']) {
    timeline[stage] = buildTimelineStage(stage, profile, display, speed, hours[stage]);
  }

  const totalHrs = Math.round(hours['5 Years']);
  const futureYou = `Five years of ${speed.label} daily practice — ${totalHrs} hours invested in ${display} — will ${speed.adverb} transform you into someone who can genuinely call themselves a ${profile.identityLabel}. The skills you build in ${profile.skills.slice(0, 2).join(' and ')} will compound into capabilities that took you from beginner to practitioner to someone others look to for guidance. But the deeper change won't just be the skill. It will be the person who showed up ${speed.label}ly, every day, even when motivation faded — and discovered that discipline, identity, and ${profile.mindsetCore} are the real returns on that investment. The opportunities that open in ${profile.opportunities.slice(0, 3).join(', ')} are real, but they'll feel like natural consequences of who you've become rather than goals you chased.`;

  const dimensions = [
    {
      icon: '🧠', category: 'Mindset & Thinking', title: `${profile.mindsetCore.charAt(0).toUpperCase() + profile.mindsetCore.slice(1)}`,
      desc: `Consistent practice of ${display} builds ${profile.mindsetCore} — a mental lens that over time transforms how you process challenges, make decisions, and perceive your own potential.`,
      strength: Math.min(70 + Math.floor(minutesPerDay / 3), 98),
    },
    {
      icon: '💪', category: 'Discipline & Consistency', title: 'Compounding Self-Control',
      desc: `Every session of ${display} you complete is a vote for your identity as someone who follows through. Over years, this discipline becomes self-reinforcing and bleeds into every other area of life.`,
      strength: Math.min(65 + Math.floor(minutesPerDay / 2.5), 97),
    },
    {
      icon: '📈', category: 'Skill Growth', title: `${profile.skills[0].charAt(0).toUpperCase() + profile.skills[0].slice(1)} & Beyond`,
      desc: `Starting with ${profile.skills[0]}, your abilities expand ${speed.adverb} to include ${profile.skills.slice(1).join(', ')}. Each skill learned accelerates the acquisition of the next.`,
      strength: Math.min(72 + Math.floor(minutesPerDay / 2.8), 99),
    },
    {
      icon: '❤️', category: 'Wellbeing & Mental Health', title: 'Purpose and Momentum',
      desc: `Having a dedicated ${speed.label} daily practice gives your life structure, direction, and meaning — reducing the background anxiety that comes from feeling like time passes without progress.`,
      strength: Math.min(68 + Math.floor(minutesPerDay / 3.5), 95),
    },
    {
      icon: '🌍', category: 'Opportunities', title: `Access to ${profile.opportunities[0].charAt(0).toUpperCase() + profile.opportunities[0].slice(1)}`,
      desc: `Deep competence in ${display} opens doors to ${profile.opportunities.join(', ')} — opportunities that are invisible at the start but become increasingly tangible as skill compounds.`,
      strength: Math.min(60 + Math.floor(minutesPerDay / 2), 96),
    },
    {
      icon: '🎯', category: 'Identity Transformation', title: `The ${profile.identityLabel.charAt(0).toUpperCase() + profile.identityLabel.slice(1)}`,
      desc: `After years of consistent practice, ${display} stops being something you do and becomes part of who you are. You carry the identity of a ${profile.identityLabel} — and that identity shapes everything else.`,
      strength: Math.min(75 + Math.floor(minutesPerDay / 3), 99),
    },
  ];

  return { timeline, dimensions, futureYou, profile, speed, totalHrs };
}
