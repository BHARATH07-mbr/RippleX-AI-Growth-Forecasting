export const habitMilestones = {
  Reading: {
    "1 Month": "Finished your first major book and established core reading pacing.",
    "6 Months": "Solidified a daily tracking routine, finishing roughly 5-6 books.",
    "1 Year": "Completed 10+ books, expanding vocabulary and structural cognitive links.",
    "5 Years": "Developed extensive cross-disciplinary knowledge and a profound worldview."
  },
  Coding: {
    "1 Month": "Mastered basic syntax, execution flow, structures, and elementary logic loops.",
    "6 Months": "Built multiple standalone interactive projects and understood basic APIs.",
    "1 Year": "Constructed a solid professional portfolio featuring full-stack designs.",
    "5 Years": "Achieved deep professional engineering expertise and system design architecture mastery."
  },
  Exercise: {
    "1 Month": "Overcame initial friction, boosting kinetic stamina and neurological drive.",
    "6 Months": "Achieved highly visible changes in body composition and baseline metric gains.",
    "1 Year": "Unlocked complete health transformation, optimizing cardiovascular capacity.",
    "5 Years": "Forged exceptional long-term physical durability and unbreakable cellular discipline."
  },
  Meditation: {
    "1 Month": "Decreased immediate sensory scatter, boosting focus retention times.",
    "6 Months": "Substantially lowered ambient chemical stress levels and cortisol spikes.",
    "1 Year": "Unlocked powerful self-awareness, cognitive balance, and deliberate reactions.",
    "5 Years": "Stabilized deep operational mindfulness across all chaotic external pressures."
  },
  Writing: {
    "1 Month": "Overcame blanket blank-page anxiety, establishing basic output flow structures.",
    "6 Months": "Honed stylistic tone controls and narrative transitions across assignments.",
    "1 Year": "Generated a massive cohesive body of text, establishing a distinct public voice.",
    "5 Years": "Transformed into an expert narrative builder and highly persuasive communicator."
  },
  "Learning Languages": {
    "1 Month": "Grasped essential greeting structures, core phonetics, and base high-frequency vocabulary.",
    "6 Months": "Achieved solid casual conversational ability and contextual reading parameters.",
    "1 Year": "Established robust sentence synthesis and fast parsing of native media streams.",
    "5 Years": "Reached beautiful near-native semantic fluency and uninhibited systemic translation skill."
  }
};

export const generateCustomMilestones = (habitName) => ({
  "1 Month": `Formed the vital structural blueprint and initial neurological path for ${habitName || 'your habit'}.`,
  "6 Months": `Amassed significant underlying momentum and noticeable proficiency shifts in ${habitName || 'your routine'}.`,
  "1 Year": `Compounded systemic daily hours into deep, highly resilient operational performance changes.`,
  "5 Years": `Achieved definitive specialization and seamlessly automated ${habitName || 'this behavior'} into baseline identity.`
});