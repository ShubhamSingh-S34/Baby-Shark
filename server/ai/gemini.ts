// Image generation via loremflickr.com (free, no API key, keyword-based real photos)

function extractKeyword(prompt: string): string {
  // Pull the most relevant noun from the prompt for the image search
  const stopWords = new Set(["a", "an", "the", "for", "about", "of", "in", "on", "with", "and", "or", "is", "are", "was", "illustration", "image", "picture", "educational", "related", "question", "quiz", "storybook"]);
  const words = prompt.toLowerCase().replace(/[^a-z0-9 ]/g, "").split(" ");
  const keyword = words.find(w => w.length > 3 && !stopWords.has(w)) || "nature";
  return encodeURIComponent(keyword);
}

export async function generateChildFriendlyImage(
  prompt: string,
  ageGroup: string
): Promise<string> {
  const keyword = extractKeyword(prompt);
  // loremflickr returns a random real photo matching the keyword — completely free, no key
  const url = `https://loremflickr.com/512/512/${keyword}`;

  try {
    const response = await fetch(url, { redirect: "follow" });
    if (!response.ok) throw new Error(`loremflickr ${response.status}`);

    const buffer = await response.arrayBuffer();
    const base64 = Buffer.from(buffer).toString("base64");
    const mimeType = response.headers.get("content-type") || "image/jpeg";
    return `data:${mimeType};base64,${base64}`;
  } catch (error) {
    console.error("Failed to generate image:", error);
    return "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjQwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iNDAwIiBoZWlnaHQ9IjQwMCIgZmlsbD0iI2ZmZWJjZCIvPjx0ZXh0IHg9IjUwJSIgeT0iNTAlIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iNDgiIGZpbGw9IiNmZjZiNmIiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGR5PSIuM2VtIj7wn46oPC90ZXh0Pjwvc3ZnPg==";
  }
}

export async function generateCueCardImage(title: string, topic: string, ageGroup: string): Promise<string> {
  return generateChildFriendlyImage(`${title} related to ${topic}, educational illustration`, ageGroup);
}

export async function generateQuizImage(question: string, topic: string, ageGroup: string): Promise<string> {
  return generateChildFriendlyImage(`illustration for quiz question about ${topic}: ${question}`, ageGroup);
}

export async function generateStoryImage(title: string, topic: string, ageGroup: string): Promise<string> {
  return generateChildFriendlyImage(`storybook illustration for "${title}" about ${topic}`, ageGroup);
}
