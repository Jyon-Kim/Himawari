const QUOTES = [
  "Today is another day I miss you.",
  "The sun is shining beautifully today.",
  "A new sunflower has bloomed.",
  "Every memory blooms here.",
  "想你了。",
  "今天也是爱你的一天。",
  "阳光很好，就像第一次遇见你那天。",
  "辛苦了，早点休息。",
  "又过了一天，离见面更近了一点。",
  "愿你的每一天都被温柔以待。",
];

export function getDailyQuote(date: Date = new Date()): string {
  const seed =
    date.getFullYear() * 10000 +
    (date.getMonth() + 1) * 100 +
    date.getDate();
  return QUOTES[seed % QUOTES.length];
}
