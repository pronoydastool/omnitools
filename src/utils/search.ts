import { converters } from '../data/converters';
import { tools } from '../data/tools';
import { finance } from '../data/finance';

export interface SearchItem {
  id: string;
  name: string;
  icon: string;
  type: 'converter' | 'tool' | 'finance';
  to: string;
}

export const allItems: SearchItem[] = [
  ...converters.map(c => ({ id: c.id, name: c.name, icon: c.icon, type: 'converter' as const, to: `/converters/${c.id}` })),
  ...tools.map(t => ({ id: t.id, name: t.name, icon: t.icon, type: 'tool' as const, to: `/tools/${t.id}` })),
  ...finance.map(f => ({ id: f.id, name: f.name, icon: f.icon, type: 'finance' as const, to: `/finance/${f.id}` })),
];

// Pre-computed lowercase names for fast string checks
const indexedItems = allItems.map(item => ({
  item,
  lowerName: item.name.toLowerCase(),
  lowerId: item.id.toLowerCase(),
}));

const keywordMap: Record<string, string[]> = {
  'discount': ['percentage', 'discount'],
  'profit': ['profit', 'loss', 'margin'],
  'fraction': ['fraction'],
  'qr': ['qr', 'barcode'],
  'binary': ['binary', 'base'],
  'age': ['age', 'date'],
  'word': ['word', 'character', 'sentence', 'text'],
  'water': ['water', 'health'],
  'walking': ['walking', 'pace', 'health'],
  'speed': ['speed', 'internet', 'pace'],
  'time': ['time', 'date', 'world time', 'stopwatch'],
  'password': ['password', 'generator', 'security'],
  'color': ['color', 'hex', 'rgb'],
  'math': ['calculator', 'scientific', 'pythagorean', 'triangle', 'square', 'circle'],
  'bmi': ['bmi', 'health', 'weight'],
};

// Micro-cache for search results
const searchCache = new Map<string, SearchItem[]>();

// Helper to check if search query matches relevant keywords
export const searchItems = (query: string): SearchItem[] => {
  if (!query) return [];
  const lowerQuery = query.toLowerCase().trim();
  if (!lowerQuery) return [];

  if (searchCache.has(lowerQuery)) {
    return searchCache.get(lowerQuery)!;
  }

  // Find if the query matches any keyword category
  const matchedCategories = Object.keys(keywordMap).filter(key => 
    key.includes(lowerQuery) || keywordMap[key].some(k => k.includes(lowerQuery) || lowerQuery.includes(k))
  );

  const results: SearchItem[] = [];

  for (let i = 0; i < indexedItems.length; i++) {
    const { item, lowerName, lowerId } = indexedItems[i];

    // Exact or partial name match
    if (lowerName.includes(lowerQuery) || lowerId.includes(lowerQuery)) {
      results.push(item);
      continue;
    }

    // Check against matched keyword categories
    let matched = false;
    for (let c = 0; c < matchedCategories.length; c++) {
      const category = matchedCategories[c];
      const keywords = keywordMap[category];
      for (let k = 0; k < keywords.length; k++) {
        if (lowerName.includes(keywords[k])) {
          matched = true;
          break;
        }
      }
      if (matched) break;
    }

    if (matched) {
      results.push(item);
    }
  }

  // Keep cache size bounded
  if (searchCache.size > 200) {
    searchCache.clear();
  }
  searchCache.set(lowerQuery, results);

  return results;
};

