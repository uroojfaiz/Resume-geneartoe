export const atsScore = (text) => {
  const keywords = ["react", "javascript", "firebase", "html", "css"];
  let score = 0;
  keywords.forEach(k => {
    if (text.toLowerCase().includes(k)) score += 20;
  });
  return score;
};