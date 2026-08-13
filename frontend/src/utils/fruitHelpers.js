// Helper utility to enrich fruit data with realistic visual metadata, categories, calories, and emojis

const FRUIT_DATABASE = [
  { keywords: ["apple", "red apple"], emoji: "🍎", category: "Tree Fruit", calories: 52, tagColor: "rose", bgGradient: "from-rose-500/20 to-red-500/10" },
  { keywords: ["green apple", "granny smith"], emoji: "🍏", category: "Tree Fruit", calories: 52, tagColor: "emerald", bgGradient: "from-emerald-500/20 to-lime-500/10" },
  { keywords: ["banana", "plantain"], emoji: "🍌", category: "Tropical", calories: 89, tagColor: "amber", bgGradient: "from-amber-500/20 to-yellow-500/10" },
  { keywords: ["strawberry", "strawberries"], emoji: "🍓", category: "Berries", calories: 32, tagColor: "rose", bgGradient: "from-rose-500/20 to-pink-500/10" },
  { keywords: ["orange", "tangerine", "clementine", "mandarin"], emoji: "🍊", category: "Citrus", calories: 47, tagColor: "orange", bgGradient: "from-orange-500/20 to-amber-500/10" },
  { keywords: ["lemon"], emoji: "🍋", category: "Citrus", calories: 29, tagColor: "amber", bgGradient: "from-yellow-500/20 to-amber-400/10" },
  { keywords: ["lime"], emoji: "🍋‍🟩", category: "Citrus", calories: 30, tagColor: "emerald", bgGradient: "from-lime-500/20 to-emerald-400/10" },
  { keywords: ["watermelon", "melon"], emoji: "🍉", category: "Melons", calories: 30, tagColor: "rose", bgGradient: "from-rose-500/20 to-emerald-500/10" },
  { keywords: ["grape", "grapes"], emoji: "🍇", category: "Berries", calories: 69, tagColor: "purple", bgGradient: "from-purple-500/20 to-violet-500/10" },
  { keywords: ["pineapple"], emoji: "🍍", category: "Tropical", calories: 50, tagColor: "amber", bgGradient: "from-amber-500/20 to-yellow-500/10" },
  { keywords: ["mango"], emoji: "🥭", category: "Tropical", calories: 60, tagColor: "orange", bgGradient: "from-orange-500/20 to-amber-500/10" },
  { keywords: ["peach", "nectarine"], emoji: "🍑", category: "Stone Fruit", calories: 39, tagColor: "orange", bgGradient: "from-orange-400/20 to-pink-400/10" },
  { keywords: ["cherry", "cherries"], emoji: "🍒", category: "Stone Fruit", calories: 50, tagColor: "rose", bgGradient: "from-red-600/20 to-rose-500/10" },
  { keywords: ["kiwi"], emoji: "🥝", category: "Exotic", calories: 61, tagColor: "emerald", bgGradient: "from-emerald-500/20 to-amber-500/10" },
  { keywords: ["blueberry", "blueberries"], emoji: "🫐", category: "Berries", calories: 57, tagColor: "indigo", bgGradient: "from-indigo-500/20 to-blue-500/10" },
  { keywords: ["avocado"], emoji: "🥑", category: "Exotic", calories: 160, tagColor: "emerald", bgGradient: "from-emerald-600/20 to-lime-500/10" },
  { keywords: ["pear"], emoji: "🍐", category: "Tree Fruit", calories: 57, tagColor: "lime", bgGradient: "from-lime-500/20 to-emerald-500/10" },
  { keywords: ["coconut"], emoji: "🥥", category: "Tropical", calories: 354, tagColor: "slate", bgGradient: "from-slate-400/20 to-amber-500/10" },
  { keywords: ["pomegranate"], emoji: "🍎", category: "Exotic", calories: 83, tagColor: "rose", bgGradient: "from-rose-600/20 to-red-500/10" },
  { keywords: ["dragonfruit", "dragon fruit", "pitaya"], emoji: "🐉", category: "Exotic", calories: 60, tagColor: "pink", bgGradient: "from-pink-500/20 to-rose-500/10" },
  { keywords: ["papaya"], emoji: "🥭", category: "Tropical", calories: 43, tagColor: "orange", bgGradient: "from-orange-500/20 to-red-400/10" },
  { keywords: ["fig"], emoji: "🍇", category: "Exotic", calories: 74, tagColor: "purple", bgGradient: "from-purple-600/20 to-indigo-500/10" },
];

const FALLBACK_EMOJIS = ["🍎", "🍓", "🍇", "🍊", "🍑", "🍒", "🥭", "🍐"];
const FALLBACK_CATEGORIES = ["Fresh Produce", "Tropical", "Citrus", "Berries", "Tree Fruit"];

export function getFruitMetadata(name) {
  if (!name) {
    return {
      emoji: "🍎",
      category: "Fresh Produce",
      calories: 50,
      tagColor: "amber",
      bgGradient: "from-amber-500/20 to-orange-500/10"
    };
  }

  const normalized = name.trim().toLowerCase();

  for (const item of FRUIT_DATABASE) {
    if (item.keywords.some((kw) => normalized.includes(kw))) {
      return {
        emoji: item.emoji,
        category: item.category,
        calories: item.calories,
        tagColor: item.tagColor,
        bgGradient: item.bgGradient,
      };
    }
  }

  // Generate deterministic fallback based on string char code sum
  const charSum = normalized.split("").reduce((acc, char) => acc + char.charCodeAt(0), 0);
  const fallbackEmoji = FALLBACK_EMOJIS[charSum % FALLBACK_EMOJIS.length];
  const fallbackCategory = FALLBACK_CATEGORIES[charSum % FALLBACK_CATEGORIES.length];
  const fallbackCalories = 40 + (charSum % 45);

  return {
    emoji: fallbackEmoji,
    category: fallbackCategory,
    calories: fallbackCalories,
    tagColor: "amber",
    bgGradient: "from-purple-500/20 to-pink-500/10",
  };
}

export const CATEGORIES = [
  "All",
  "Tree Fruit",
  "Tropical",
  "Citrus",
  "Berries",
  "Stone Fruit",
  "Melons",
  "Exotic",
];
