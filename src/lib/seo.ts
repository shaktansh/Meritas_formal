import { useEffect } from 'react';

const SITE_URL = 'https://meritasevidence.com';

type SeoProps = {
  title: string;
  description: string;
  path: string;
};

export function useSeo({ title, description, path }: SeoProps) {
  useEffect(() => {
    document.title = title;

    const canonical = document.createElement('link');
    canonical.rel = 'canonical';
    canonical.href = `${SITE_URL}${path}`;
    document.head.appendChild(canonical);

    const metaDesc = document.querySelector('meta[name="description"]');
    metaDesc?.setAttribute('content', description);

    const ogTitle = document.querySelector('meta[property="og:title"]');
    ogTitle?.setAttribute('content', title);
    const ogDesc = document.querySelector('meta[property="og:description"]');
    ogDesc?.setAttribute('content', description);
    const ogUrl = document.createElement('meta');
    ogUrl.setAttribute('property', 'og:url');
    ogUrl.setAttribute('content', `${SITE_URL}${path}`);
    document.head.appendChild(ogUrl);

    return () => {
      canonical.remove();
      ogUrl.remove();
    };
  }, [title, description, path]);
}
