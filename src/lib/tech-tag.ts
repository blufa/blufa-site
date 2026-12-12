const TAGS: Record<string, string> = {
  Java: "<Java/>",
  "Node.js": "{ Node.js }",
  Architecture: "[ Architecture ]",
  "Design patterns": "#Patterns",
};

export function techTag(cat: string): string {
  return TAGS[cat] ?? cat;
}
