/**
 * Calculate the start date (Monday) of the week for a given date
 * @param {Date} date - The date to calculate the week for
 * @returns {Date} - The Monday of that week
 */
const getWeekStart = (date) => {
  const d = new Date(date);
  const day = d.getDay(); // 0 = Sunday, 1 = Monday, ..., 6 = Saturday
  const diff = d.getDate() - day + (day === 0 ? -6 : 1); // Adjust when day is Sunday
  const monday = new Date(d.setDate(diff));
  monday.setHours(0, 0, 0, 0);
  return monday;
};

/**
 * Calculate the end date (Sunday) of the week for a given date
 * @param {Date} date - The date to calculate the week for
 * @returns {Date} - The Sunday of that week
 */
const getWeekEnd = (date) => {
  const weekStart = getWeekStart(date);
  const weekEnd = new Date(weekStart);
  weekEnd.setDate(weekEnd.getDate() + 6); // Add 6 days to get Sunday
  weekEnd.setHours(23, 59, 59, 999);
  return weekEnd;
};

/**
 * Get week range (start and end dates) for a given date
 * @param {Date} date - The date to calculate the week for
 * @returns {Object} - Object with weekStart and weekEnd dates
 */
const getWeekRange = (date) => {
  return {
    weekStart: getWeekStart(date),
    weekEnd: getWeekEnd(date),
  };
};

module.exports = {
  getWeekStart,
  getWeekEnd,
  getWeekRange,
};
