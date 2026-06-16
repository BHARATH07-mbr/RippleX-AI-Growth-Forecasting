export const calculateCompoundingHours = (minutesPerDay) => {
  const dailyHours = minutesPerDay / 60;
  const weeklyHours = dailyHours * 7;
  const monthlyHours = dailyHours * 30.4375; // Average days per month
  const yearlyHours = dailyHours * 365;
  const fiveYearHours = yearlyHours * 5;

  return {
    daily: Number(dailyHours.toFixed(1)),
    weekly: Number(weeklyHours.toFixed(1)),
    monthly: Number(monthlyHours.toFixed(0)),
    yearly: Number(yearlyHours.toFixed(0)),
    fiveYear: Number(fiveYearHours.toFixed(0)),
  };
};

export const getGrowthStage = (fiveYearHours) => {
  if (fiveYearHours < 200) return { stage: "Seed", index: 0 };
  if (fiveYearHours < 500) return { stage: "Sprout", index: 1 };
  if (fiveYearHours < 1500) return { stage: "Plant", index: 2 };
  if (fiveYearHours < 4000) return { stage: "Tree", index: 3 };
  return { stage: "Forest", index: 4 };
};