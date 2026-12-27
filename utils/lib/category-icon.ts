import { CATEGORY_ICON_KEYWORDS } from "@/constants/category-icons/keywords";
import {
  CATEGORY_ICON_NAMES,
  CategoryIconName,
  DEFAULT_CATEGORY_ICON,
} from "@/constants/category-icons/registry";

const tokenize = (text: string) =>
  text
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter(Boolean);

export const suggestCategoryIcons = (
  name: string,
  limit = 6,
): CategoryIconName[] => {
  const tokens = tokenize(name);
  if (!tokens.length) return [];

  return CATEGORY_ICON_NAMES.map((icon, index) => {
    let score = 0;
    for (const keyword of CATEGORY_ICON_KEYWORDS[icon]) {
      tokens.forEach((token, tokenIndex) => {
        const bonus = tokenIndex === 0 ? 0.5 : 0;
        if (keyword === token) score += 3 + bonus;
        else if (token.length >= 4 && keyword.startsWith(token))
          score += 2 + bonus;
        else if (keyword.length >= 4 && token.startsWith(keyword))
          score += 2 + bonus;
      });
    }
    return { icon, index, score };
  })
    .filter(item => item.score > 0 && item.icon !== DEFAULT_CATEGORY_ICON)
    .sort((a, b) => b.score - a.score || a.index - b.index)
    .slice(0, limit)
    .map(item => item.icon);
};

export const pickCategoryIcon = (name: string): CategoryIconName =>
  suggestCategoryIcons(name, 1)[0] ?? DEFAULT_CATEGORY_ICON;
