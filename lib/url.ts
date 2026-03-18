const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? '';

export function withBasePath(url?: string | null) {
  if (!url) return '';
  if (/^(?:[a-z]+:)?\/\//i.test(url) || url.startsWith('mailto:') || url.startsWith('#')) {
    return url;
  }
  if (url.startsWith('/')) {
    return `${basePath}${url}`;
  }
  return url;
}
