import React, { createContext, useState, useContext, useEffect, useCallback } from 'react';
import { translations as staticTranslations } from '@/data/translations';

export type Language = 'en' | 'ta';

export interface SiteSettings {
    temple_name_en?: string;
    temple_name_ta?: string;
    tagline_en?: string;
    tagline_ta?: string;
    address_en?: string;
    address_ta?: string;
    phone_1?: string;
    phone_2?: string;
    email?: string;
    hours_en?: string;
    hours_ta?: string;
    pooja_timings_en?: string;
    pooja_timings_ta?: string;
    map_coordinates?: string;
    map_embed_url?: string;
    hero_video_type?: string;
    hero_video_url?: string;
    hero_video_embed?: string;
    hero_image_url?: string;
    social_facebook?: string;
    social_youtube?: string;
    social_whatsapp?: string;
    [key: string]: string | undefined;
}

export interface SiteSection {
    section_key: string;
    label_en: string;
    label_ta: string;
    is_active: number | boolean;
    sort_order: number;
}

export interface NavMenuItem {
    name_key: string;
    label_en: string;
    label_ta: string;
    href: string;
    sort_order: number;
    is_visible: number | boolean;
}

export interface GalleryAlbumItem {
    slug: string;
    title_en: string;
    title_ta: string;
    desc_en?: string;
    desc_ta?: string;
    cover_image?: string;
    sort_order?: number;
}

export interface GalleryMediaItem {
    id: number;
    album_slug: string;
    file_path: string;
    thumb_path: string;
    title_en?: string;
    title_ta?: string;
    alt_text?: string;
    aspect_ratio?: string;
    is_featured?: number | boolean;
    sort_order?: number;
}

export interface TempleEvent {
    id: number;
    title_en: string;
    title_ta: string;
    event_date: string;
    description_en?: string;
    description_ta?: string;
    image_url?: string;
    video_url?: string;
    is_active?: number | boolean;
    sort_order?: number;
}

export interface BlogPostSummary {
    id: number;
    slug: string;
    title_en: string;
    title_ta?: string;
    excerpt_en?: string;
    excerpt_ta?: string;
    content_en?: string;
    content_ta?: string;
    featured_image?: string;
    category?: string;
    author_en?: string;
    author_ta?: string;
    read_time_min?: number;
    published_at?: string;
}

export interface SiteData {
    version?: number;
    settings: SiteSettings;
    sections: SiteSection[];
    navigation: NavMenuItem[];
    seo: Record<string, { title: string; description: string; keywords?: string; ogImage?: string }>;
    gallery: {
        albums: GalleryAlbumItem[];
        items: GalleryMediaItem[];
    };
    events: TempleEvent[];
    recent_blog: BlogPostSummary[];
}

interface LanguageContextType {
    language: Language;
    setLanguage: (lang: Language) => void;
    t: (key: string) => string;
    siteData: SiteData | null;
    refreshSiteData: () => Promise<void>;
}

const defaultSiteData: SiteData = {
    settings: {
        temple_name_en: 'Manniththalai Sivan Kovil',
        temple_name_ta: 'மண்ணித்தலை சிவன் கோவில்',
        hero_video_type: 'upload',
        hero_video_url: '/videos/hero-30s.mp4',
        hero_image_url: '/images/hero-temple.jpg',
    },
    sections: [],
    navigation: [],
    seo: {},
    gallery: { albums: [], items: [] },
    events: [],
    recent_blog: []
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [language, setLanguageState] = useState<Language>('en');
    const [dynamicTranslations, setDynamicTranslations] = useState<{ en: Record<string, string>; ta: Record<string, string> }>({
        en: {},
        ta: {}
    });
    const [siteData, setSiteData] = useState<SiteData>(defaultSiteData);

    // Load saved preference on mount
    useEffect(() => {
        const savedLang = localStorage.getItem('shiva_aalayam_lang') as Language;
        if (savedLang && (savedLang === 'en' || savedLang === 'ta')) {
            setLanguageState(savedLang);
        }
    }, []);

    const fetchSiteData = useCallback(async () => {
        try {
            const res = await fetch('/api/site-data.php', { cache: 'no-cache' });
            if (res.ok) {
                const data = await res.json();
                if (data && data.translations) {
                    setDynamicTranslations({
                        en: data.translations.en || {},
                        ta: data.translations.ta || {}
                    });
                }
                setSiteData(data);
            }
        } catch (e) {
            // Silently fall back to bundled static translations and defaults
            console.info('Site data loaded from local cache/bundle.');
        }
    }, []);

    useEffect(() => {
        fetchSiteData();
    }, [fetchSiteData]);

    const setLanguage = (lang: Language) => {
        setLanguageState(lang);
        localStorage.setItem('shiva_aalayam_lang', lang);
    };

    const t = useCallback((key: string): string => {
        // 1. Check dynamic translations loaded from database
        const dynamicDict = dynamicTranslations[language];
        if (dynamicDict && dynamicDict[key]) {
            return dynamicDict[key];
        }

        // 2. Fall back to bundled static dictionary
        const staticDict = (staticTranslations[language] as Record<string, string>) || {};
        if (staticDict[key]) {
            return staticDict[key];
        }

        return key;
    }, [language, dynamicTranslations]);

    return (
        <LanguageContext.Provider value={{ language, setLanguage, t, siteData, refreshSiteData: fetchSiteData }}>
            {children}
        </LanguageContext.Provider>
    );
};

export const useLanguage = () => {
    const context = useContext(LanguageContext);
    if (context === undefined) {
        throw new Error('useLanguage must be used within a LanguageProvider');
    }
    return context;
};

export const useSiteData = () => {
    const context = useContext(LanguageContext);
    if (context === undefined) {
        throw new Error('useSiteData must be used within a LanguageProvider');
    }
    return {
        siteData: context.siteData,
        settings: context.siteData?.settings || {},
        sections: context.siteData?.sections || [],
        navigation: context.siteData?.navigation || [],
        seo: context.siteData?.seo || {},
        gallery: context.siteData?.gallery || { albums: [], items: [] },
        events: context.siteData?.events || [],
        recentBlog: context.siteData?.recent_blog || [],
        refreshSiteData: context.refreshSiteData
    };
};
