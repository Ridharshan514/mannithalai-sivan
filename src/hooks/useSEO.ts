/**
 * useSEO — Dynamic per-page SEO meta tag management
 * Updates document.title and meta tags for each route.
 */
import { useEffect } from 'react';

interface SEOProps {
  title: string;
  description: string;
  keywords?: string;
  canonical?: string;
  ogImage?: string;
}

const BASE_URL = 'https://manniththalaisivan.com';
const DEFAULT_IMAGE = `${BASE_URL}/og-image.jpg`;

export const useSEO = ({ title, description, keywords, canonical, ogImage }: SEOProps) => {
  useEffect(() => {
    // ── Title ──────────────────────────────────────────
    document.title = title;

    // ── Helper: upsert meta tag ────────────────────────
    const setMeta = (selector: string, content: string, attr = 'name') => {
      let el = document.querySelector<HTMLMetaElement>(`meta[${attr}="${selector}"]`);
      if (!el) {
        el = document.createElement('meta');
        el.setAttribute(attr, selector);
        document.head.appendChild(el);
      }
      el.content = content;
    };

    const setLink = (rel: string, href: string) => {
      let el = document.querySelector<HTMLLinkElement>(`link[rel="${rel}"]`);
      if (!el) {
        el = document.createElement('link');
        el.rel = rel;
        document.head.appendChild(el);
      }
      el.href = href;
    };

    // ── Core meta ──────────────────────────────────────
    setMeta('description', description);
    if (keywords) setMeta('keywords', keywords);

    // ── Canonical ──────────────────────────────────────
    setLink('canonical', canonical || `${BASE_URL}/`);

    // ── Open Graph ────────────────────────────────────
    setMeta('og:title', title, 'property');
    setMeta('og:description', description, 'property');
    setMeta('og:image', ogImage || DEFAULT_IMAGE, 'property');
    setMeta('og:url', canonical || `${BASE_URL}/`, 'property');

    // ── Twitter ───────────────────────────────────────
    setMeta('twitter:title', title);
    setMeta('twitter:description', description);
    setMeta('twitter:image', ogImage || DEFAULT_IMAGE);

    // ── Cleanup: restore to defaults on unmount ────────
    return () => {
      document.title = 'Manniththalai Sivan Kovil | Ancient Shiva Temple Sri Lanka | Pooneryn, Kilinochchi';
    };
  }, [title, description, keywords, canonical, ogImage]);
};

// ─── Per-page SEO presets ─────────────────────────────────────────────────────

export const SEO_PAGES = {
  home: {
    title: 'Manniththalai Sivan Kovil | Ancient Shiva Temple Sri Lanka | Pooneryn, Kilinochchi',
    description: 'Manniththalai Sivan Kovil — Sri Lanka\'s ancient coral-stone Shiva temple in Pooneryn, Kilinochchi. Protected archaeological monument (2015). Daily poojas, festivals & Kumbabishekam. மண்ணித்தலை சிவன் கோவில்.',
    keywords: 'Manniththalai Sivan Kovil, Sivan Kovil Sri Lanka, Jaffna kovil, Kilinochchi kovil, Hindu temple Sri Lanka, Shiva temple Sri Lanka, Pooneryn temple, மண்ணித்தலை சிவன் கோவில்',
    canonical: 'https://manniththalaisivan.com/',
  },
  about: {
    title: 'About Manniththalai Sivan Kovil | History & Architecture | Pooneryn, Sri Lanka',
    description: 'Learn about the ancient history and Chola-era coral-stone architecture of Manniththalai Sivan Kovil — a protected archaeological monument in Pooneryn, Kilinochchi, Sri Lanka.',
    keywords: 'Manniththalai Sivan Kovil history, ancient Shiva temple Sri Lanka, Chola temple Sri Lanka, coral stone temple, Pooneryn kovil history, archaeological monument Sri Lanka, Professor Pushparatnam, Jaffna sandbar temple',
    canonical: 'https://manniththalaisivan.com/about',
  },
  legacy: {
    title: 'Legacy & Heritage | Manniththalai Sivan Kovil | Sri Lanka Ancient Temple',
    description: 'Explore the sacred legacy of Manniththalai Sivan Kovil — the ancient Chola-era Shiva temple on the Pooneryn sandbar, Sri Lanka. Archaeological significance, restoration history and Tamil heritage.',
    keywords: 'Manniththalai kovil legacy, Tamil heritage Sri Lanka, ancient Shiva temple, Chola architecture Sri Lanka, temple restoration Sri Lanka, Tamil spiritual heritage, Pooneryn heritage',
    canonical: 'https://manniththalaisivan.com/legacy',
  },
  gallery: {
    title: 'Photo Gallery | Manniththalai Sivan Kovil | Ancient Temple Sri Lanka',
    description: 'View photos and images of Manniththalai Sivan Kovil — the ancient Shiva temple ruins, sacred rituals, festivals, and the scenic coastal landscape of Pooneryn, Sri Lanka.',
    keywords: 'Manniththalai Sivan Kovil photos, temple gallery Sri Lanka, Shiva temple images, kovil photos, Pooneryn temple pictures, ancient temple ruins Sri Lanka, Hindu temple gallery',
    canonical: 'https://manniththalaisivan.com/gallery',
  },
  blog: {
    title: 'Blog & Articles | Manniththalai Sivan Kovil | Temple News & History',
    description: 'Read articles, news and YouTube videos about Manniththalai Sivan Kovil — Sri Lanka\'s ancient Shiva temple. Tamil and English content on archaeology, heritage and temple events.',
    keywords: 'Manniththalai kovil articles, Sivan Kovil Sri Lanka news, temple blog, Hindu temple videos, tamil temple articles, kovil history blog, ancient temple news Sri Lanka',
    canonical: 'https://manniththalaisivan.com/blog',
  },
} as const;
