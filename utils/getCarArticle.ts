export function getCarArticle(imageUrl: string): string | null {
  const match = imageUrl.match(/\/(\d+)(?:-ai)?\.[a-z0-9]+(?:[?#].*)?$/i);

  return match?.[1] ?? null;
}
