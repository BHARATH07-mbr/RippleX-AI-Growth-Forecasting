import { GoogleGenerativeAI } from '@google/generative-ai';
import { generateAIImpact } from './aiImpactEngine';

const API_KEY = import.meta.env.VITE_GEMINI_API_KEY;

/**
 * Generate an AI growth report for a habit.
 * 
 * If a valid Gemini API key is configured, it will call the Gemini API.
 * If no API key is found or the API call fails, it falls back to the
 * deterministic AI impact engine which generates habit-specific content
 * without requiring any API key.
 */
export async function generateAIReport(habitName, dailyMinutes, category) {
  const habit = habitName || category || 'general self-improvement';
  
  // Calculate hours invested
  const dailyHrs = dailyMinutes / 60;
  const hours = {
    monthly:   (dailyHrs * 30).toFixed(1),
    sixMonths: (dailyHrs * 182).toFixed(1),
    yearly:    (dailyHrs * 365).toFixed(1),
    fiveYear:  (dailyHrs * 1825).toFixed(0),
  };
  
  // Try Gemini API first if key is configured
  if (API_KEY && API_KEY.length > 10) {
    try {
      const result = await callGeminiAPI(habit, dailyMinutes, hours);
      if (result) return result;
    } catch (err) {
      console.warn('Gemini API failed, using fallback engine:', err.message);
    }
  }
  
  // Fallback to deterministic AI engine - no API key needed
  return generateFallbackReport(habit, dailyMinutes, hours);
}

/**
 * Attempt to call the Gemini API using the official Google Generative AI SDK
 */
async function callGeminiAPI(habit, dailyMinutes, hours) {
  const pace = dailyMinutes >= 60 ? 'dedicated' : dailyMinutes >= 30 ? 'consistent' : 'light';

  const prompt = `You are a personal growth analyst. A user is committing to: "${habit}" for ${dailyMinutes} minutes every day.

Total time invested:
- 1 Month: ${hours.monthly} hrs
- 6 Months: ${hours.sixMonths} hrs
- 1 Year: ${hours.yearly} hrs
- 5 Years: ${hours.fiveYear} hrs

Generate a realistic, specific growth report for THIS habit. Be concrete and habit-specific, not generic.

Respond ONLY with valid JSON, no markdown, no code blocks:
{
  "timeline": {
    "1 Month": {
      "skillGrowth": "2-3 sentences on practical skills at this stage",
      "lifeImpact": "2-3 sentences on daily life changes",
      "mindsetShift": "2-3 sentences on thinking evolution",
      "futureOpportunities": "2-3 sentences on doors opening"
    },
    "6 Months": { "skillGrowth": "...", "lifeImpact": "...", "mindsetShift": "...", "futureOpportunities": "..." },
    "1 Year":   { "skillGrowth": "...", "lifeImpact": "...", "mindsetShift": "...", "futureOpportunities": "..." },
    "5 Years":  { "skillGrowth": "...", "lifeImpact": "...", "mindsetShift": "...", "futureOpportunities": "..." }
  },
  "dimensions": [
    { "icon": "🧠", "category": "Mindset & Thinking",        "title": "short title", "desc": "2-3 sentences", "strength": 85 },
    { "icon": "💪", "category": "Discipline & Consistency",  "title": "short title", "desc": "2-3 sentences", "strength": 80 },
    { "icon": "📈", "category": "Skill Growth",              "title": "short title", "desc": "2-3 sentences", "strength": 90 },
    { "icon": "❤️", "category": "Wellbeing & Mental Health", "title": "short title", "desc": "2-3 sentences", "strength": 78 },
    { "icon": "🌍", "category": "Opportunities",             "title": "short title", "desc": "2-3 sentences", "strength": 82 },
    { "icon": "🎯", "category": "Identity Transformation",   "title": "short title", "desc": "2-3 sentences", "strength": 88 }
  ],
  "futureYou": "4-6 inspiring but realistic sentences about who this person becomes after 5 years of ${habit}. Reference the ${hours.fiveYear} hours invested.",
  "identityLabel": "3-4 word label e.g. skilled guitarist",
  "domain": "one word e.g. musical",
  "pace": "${pace}"
}`;

  // Initialize the Google Generative AI client
  const genAI = new GoogleGenerativeAI(API_KEY);
  
  // Use Gemini 2.5 Flash for speed
  const model = genAI.getGenerativeModel({
    model: 'gemini-2.5-flash',
    generationConfig: {
      temperature: 0.7,
      responseMimeType: 'application/json',
    },
  });

  const result = await model.generateContent(prompt);
  const response = result.response;
  const text = response.text();
  
  if (!text) throw new Error('No response from Gemini');

  const data = JSON.parse(text);
  data.totalHrs = Number(hours.fiveYear);
  return data;
}

/**
 * Generate a deterministic fallback report using the AI Impact Engine
 * No API key required - works entirely offline
 */
function generateFallbackReport(habit, dailyMinutes, hours) {
  const impact = generateAIImpact(habit, dailyMinutes);
  
  // Build the report in the same format as the Gemini API would return
  const report = {
    timeline: {},
    dimensions: impact.dimensions,
    futureYou: impact.futureYou,
    identityLabel: impact.profile.identityLabel,
    domain: impact.profile.domain,
    pace: impact.speed.label,
    totalHrs: impact.totalHrs,
  };

  // Build timeline from the impact engine
  const stages = ['1 Month', '6 Months', '1 Year', '5 Years'];
  const hourly = {
    '1 Month':  ((dailyMinutes / 60) * 30).toFixed(0),
    '6 Months': ((dailyMinutes / 60) * 182).toFixed(0),
    '1 Year':   ((dailyMinutes / 60) * 365).toFixed(0),
    '5 Years':  ((dailyMinutes / 60) * 1825).toFixed(0),
  };

  stages.forEach(stage => {
    report.timeline[stage] = {
      skillGrowth: impact.timeline[stage].skillGrowth,
      lifeImpact: impact.timeline[stage].lifeImpact,
      mindsetShift: impact.timeline[stage].mindsetShift,
      futureOpportunities: impact.timeline[stage].futureOpportunities,
    };
  });

  return report;
}