// AUTO-GENERATED AUTHENTIC EVENT-BASED GALLERY DATASET
// Total Curated Photos: 166
// 100% Read-Only Source: External Hard Drive D:\
// Orientation corrected via ImageOps.exif_transpose + Perceptual Deduplication
// Zero year display: all events belong to 2026

export interface CuratedPhoto {
  id: string;
  src: string;
  thumb: string;
  titleEn: string;
  titleTa: string;
  eventGroup: string;
  aspectRatio: 'landscape' | 'portrait' | 'square';
  featured?: boolean;
}

export interface EventGroup {
  id: string;
  titleEn: string;
  titleTa: string;
  descEn: string;
  descTa: string;
  cover: string;
  count: number;
}

export const EVENT_GROUPS: EventGroup[] = [
  {
    "id": "kumbhabhishekham",
    "titleEn": "Maha Kumbhabhishekham Consecration",
    "titleTa": "\u0bae\u0b95\u0bbe \u0b95\u0bc1\u0bae\u0bcd\u0baa\u0bbe\u0baa\u0bbf\u0bb7\u0bc7\u0b95\u0baa\u0bcd \u0baa\u0bc6\u0bb0\u0bc1\u0bb5\u0bbf\u0bb4\u0bbe",
    "descEn": "The sacred consecration rituals, Yagasala havans, and holy Kalasa water abhishekam poured over the temple Vimanam.",
    "descTa": "\u0baa\u0bc1\u0ba9\u0bbf\u0ba4 \u0bae\u0b95\u0bbe \u0b95\u0bc1\u0bae\u0bcd\u0baa\u0bbe\u0baa\u0bbf\u0bb7\u0bc7\u0b95\u0baa\u0bcd \u0baa\u0bc6\u0bb0\u0bc1\u0bb5\u0bbf\u0bb4\u0bbe, \u0baf\u0bbe\u0b95\u0b9a\u0bbe\u0bb2\u0bc8 \u0bb5\u0bc7\u0bb3\u0bcd\u0bb5\u0bbf\u0b95\u0bb3\u0bcd \u0bae\u0bb1\u0bcd\u0bb1\u0bc1\u0bae\u0bcd \u0bb5\u0bbf\u0bae\u0bbe\u0ba9\u0b95\u0bcd \u0b95\u0bb2\u0b9a\u0b99\u0bcd\u0b95\u0bb3\u0bc1\u0b95\u0bcd\u0b95\u0bc1 \u0baa\u0bc1\u0ba9\u0bbf\u0ba4 \u0ba8\u0bc0\u0bb0\u0bcd \u0b8a\u0bb1\u0bcd\u0bb1\u0bc1\u0bae\u0bcd \u0bb5\u0bc8\u0baa\u0bb5\u0bae\u0bcd.",
    "cover": "/gallery/kumbhabhishekham/kumbhabhishekham-01.webp",
    "count": 30
  },
  {
    "id": "chariot-festival",
    "titleEn": "Ther Chariot Festival & Processions",
    "titleTa": "\u0ba4\u0bc7\u0bb0\u0bcd\u0ba4\u0bcd \u0ba4\u0bbf\u0bb0\u0bc1\u0bb5\u0bbf\u0bb4\u0bbe & \u0bb5\u0bc0\u0ba4\u0bbf \u0b89\u0bb2\u0bbe",
    "descEn": "The grand annual Ther chariot procession, deity vahanams through the streets, and devotional night illuminations.",
    "descTa": "\u0b86\u0ba3\u0bcd\u0b9f\u0bc1 \u0baa\u0bc6\u0bb0\u0bc1\u0ba8\u0bcd\u0ba4\u0bbf\u0bb0\u0bc1\u0bb5\u0bbf\u0bb4\u0bbe \u0ba4\u0bc7\u0bb0\u0bcd \u0baa\u0bb5\u0ba9\u0bbf, \u0b89\u0bb1\u0bcd\u0b9a\u0bb5 \u0bae\u0bc2\u0bb0\u0bcd\u0ba4\u0bcd\u0ba4\u0bbf\u0b95\u0bb3\u0bbf\u0ba9\u0bcd \u0ba4\u0bbf\u0bb0\u0bc1\u0bb5\u0bc0\u0ba4\u0bbf \u0b89\u0bb2\u0bbe \u0bae\u0bb1\u0bcd\u0bb1\u0bc1\u0bae\u0bcd \u0bb5\u0ba3\u0bcd\u0ba3\u0bae\u0baf\u0bae\u0bbe\u0ba9 \u0b87\u0bb0\u0bb5\u0bc1 \u0ba4\u0bc0\u0baa \u0b85\u0bb2\u0b99\u0bcd\u0b95\u0bbe\u0bb0\u0b99\u0bcd\u0b95\u0bb3\u0bcd.",
    "cover": "/gallery/chariot-festival/chariot-festival-01.webp",
    "count": 35
  },
  {
    "id": "stage-performances",
    "titleEn": "Cultural Stage Drama & Music",
    "titleTa": "\u0b95\u0bb2\u0bc8 \u0ba8\u0bbf\u0b95\u0bb4\u0bcd\u0bb5\u0bc1\u0b95\u0bb3\u0bcd & \u0bae\u0bc7\u0b9f\u0bc8 \u0ba8\u0bbe\u0b9f\u0b95\u0bae\u0bcd",
    "descEn": "Night cultural stage drama, actors in traditional mythological attire, classical music orchestra, and community felicitation.",
    "descTa": "\u0baa\u0b95\u0bcd\u0ba4\u0bbf \u0ba8\u0bbe\u0b9f\u0b95 \u0bae\u0bc7\u0b9f\u0bc8 \u0ba8\u0bbf\u0b95\u0bb4\u0bcd\u0bb5\u0bc1\u0b95\u0bb3\u0bcd, \u0baa\u0bc1\u0bb0\u0bbe\u0ba3\u0b95\u0bcd \u0b95\u0ba4\u0bc8 \u0ba8\u0b9f\u0bbf\u0b95\u0bb0\u0bcd\u0b95\u0bb3\u0bcd, \u0baa\u0bbe\u0bb0\u0bae\u0bcd\u0baa\u0bb0\u0bbf\u0baf \u0b87\u0b9a\u0bc8\u0b95\u0bcd\u0b95\u0b9a\u0bcd\u0b9a\u0bc7\u0bb0\u0bbf \u0bae\u0bb1\u0bcd\u0bb1\u0bc1\u0bae\u0bcd \u0b86\u0ba9\u0bcd\u0bae\u0bc0\u0b95 \u0bb5\u0bbf\u0bb0\u0bc1\u0ba4\u0bc1 \u0bb5\u0bb4\u0b99\u0bcd\u0b95\u0bb2\u0bcd.",
    "cover": "/gallery/stage-performances/stage-performances-01.webp",
    "count": 24
  },
  {
    "id": "construction",
    "titleEn": "Temple Renovation & Construction",
    "titleTa": "\u0ba4\u0bbf\u0bb0\u0bc1\u0baa\u0bcd\u0baa\u0ba3\u0bbf & \u0b95\u0bc1\u0bae\u0bcd\u0baa\u0bbe\u0baa\u0bbf\u0bb7\u0bc7\u0b95 \u0b8f\u0bb1\u0bcd\u0baa\u0bbe\u0b9f\u0bc1\u0b95\u0bb3\u0bcd",
    "descEn": "Artisans on scaffolding painting the sacred Vimanam, mounting the commemorative inscription plaque, and festival preparations.",
    "descTa": "\u0b95\u0bcb\u0bb5\u0bbf\u0bb2\u0bcd \u0bb5\u0bbf\u0bae\u0bbe\u0ba9\u0ba4\u0bcd \u0ba4\u0bbf\u0bb0\u0bc1\u0baa\u0bcd\u0baa\u0ba3\u0bbf\u0b95\u0bb3\u0bcd, \u0bb5\u0bb0\u0bcd\u0ba3\u0bae\u0bcd \u0ba4\u0bc0\u0b9f\u0bcd\u0b9f\u0bc1\u0ba4\u0bb2\u0bcd, \u0b95\u0bb2\u0bcd\u0bb5\u0bc6\u0b9f\u0bcd\u0b9f\u0bc1\u0baa\u0bcd \u0baa\u0bb2\u0b95\u0bc8 \u0ba8\u0bbf\u0bb1\u0bc1\u0bb5\u0bc1\u0ba4\u0bb2\u0bcd \u0bae\u0bb1\u0bcd\u0bb1\u0bc1\u0bae\u0bcd \u0ba4\u0bbf\u0bb0\u0bc1\u0bb5\u0bbf\u0bb4\u0bbe \u0bae\u0bc1\u0ba9\u0bcd \u0b8f\u0bb1\u0bcd\u0baa\u0bbe\u0b9f\u0bc1\u0b95\u0bb3\u0bcd.",
    "cover": "/gallery/construction/construction-01.webp",
    "count": 18
  },
  {
    "id": "yagasala-poojas",
    "titleEn": "Sacred Yagasala Havans & Pujas",
    "titleTa": "\u0baf\u0bbe\u0b95\u0b9a\u0bbe\u0bb2\u0bc8 \u0bb5\u0bc7\u0bb3\u0bcd\u0bb5\u0bbf \u0baa\u0bc2\u0b9c\u0bc8\u0b95\u0bb3\u0bcd",
    "descEn": "Daily agamic sanctum havans, deeparadhana, and rituals performed by our revered Swamiji and hereditary Sivachariyars.",
    "descTa": "\u0ba4\u0bbf\u0ba9\u0b9a\u0bb0\u0bbf \u0b86\u0b95\u0bae \u0baa\u0bc2\u0b9c\u0bc8\u0b95\u0bb3\u0bcd, \u0baf\u0bbe\u0b95\u0b9a\u0bbe\u0bb2\u0bc8 \u0bb9\u0bcb\u0bae\u0b99\u0bcd\u0b95\u0bb3\u0bcd, \u0ba4\u0bc0\u0baa\u0bbe\u0bb0\u0bbe\u0ba4\u0ba9\u0bc8 \u0bae\u0bb1\u0bcd\u0bb1\u0bc1\u0bae\u0bcd \u0b9a\u0bbf\u0bb5\u0bbe\u0b9a\u0bcd\u0b9a\u0bbe\u0bb0\u0bbf\u0baf\u0bbe\u0bb0\u0bcd\u0b95\u0bb3\u0bbf\u0ba9\u0bcd \u0bb5\u0bc7\u0ba4 \u0baa\u0bbe\u0bb0\u0bbe\u0baf\u0ba3\u0bae\u0bcd.",
    "cover": "/gallery/yagasala-poojas/yagasala-poojas-01.webp",
    "count": 25
  },
  {
    "id": "aerial-drone",
    "titleEn": "Aerial & Coastal Drone Views",
    "titleTa": "\u0bb5\u0bbe\u0ba9\u0bcd\u0bb5\u0bb4\u0bbf\u0ba4\u0bcd \u0ba4\u0bcb\u0bb1\u0bcd\u0bb1\u0bae\u0bcd & \u0b95\u0b9f\u0bb1\u0bcd\u0b95\u0bb0\u0bc8",
    "descEn": "Spectacular high-altitude drone perspectives of Manniththalai Sivan Kovil, the surrounding coastline, and lagoon reefs.",
    "descTa": "\u0bae\u0ba3\u0bcd\u0ba3\u0bbf\u0ba4\u0bcd\u0ba4\u0bb2\u0bc8 \u0baa\u0bc2\u0ba8\u0b95\u0bb0\u0bbf \u0b95\u0b9f\u0bb1\u0bcd\u0b95\u0bb0\u0bc8, \u0b95\u0b9f\u0bb2\u0bcd \u0baa\u0bb5\u0bb3\u0baa\u0bcd\u0baa\u0bbe\u0bb1\u0bc8\u0b95\u0bb3\u0bcd \u0bae\u0bb1\u0bcd\u0bb1\u0bc1\u0bae\u0bcd \u0b95\u0bcb\u0bb5\u0bbf\u0bb2\u0bcd \u0bb5\u0bb3\u0bbe\u0b95\u0ba4\u0bcd\u0ba4\u0bbf\u0ba9\u0bcd \u0b95\u0ba3\u0bcd\u0b95\u0bb5\u0bb0\u0bcd \u0bb5\u0bbe\u0ba9\u0bcd\u0bb5\u0bb4\u0bbf\u0ba4\u0bcd \u0ba4\u0bcb\u0bb1\u0bcd\u0bb1\u0bae\u0bcd.",
    "cover": "/gallery/aerial-drone/aerial-drone-01.webp",
    "count": 14
  },
  {
    "id": "mulaipaari",
    "titleEn": "Kovil Mulaipaari Auspicious Ritual",
    "titleTa": "\u0bae\u0bc1\u0bb3\u0bc8\u0baa\u0bcd\u0baa\u0bbe\u0bb0\u0bbf \u0b87\u0b9f\u0bc1\u0ba4\u0bb2\u0bcd & \u0b86\u0bb0\u0bae\u0bcd\u0baa \u0bb5\u0bbf\u0bb4\u0bbe",
    "descEn": "Traditional auspicious seed-sowing and pot procession inaugurating the holy festival period.",
    "descTa": "\u0b86\u0ba3\u0bcd\u0b9f\u0bc1\u0ba4\u0bcd \u0ba4\u0bbf\u0bb0\u0bc1\u0bb5\u0bbf\u0bb4\u0bbe\u0bb5\u0bc8 \u0bae\u0bc1\u0ba9\u0bcd\u0ba9\u0bbf\u0b9f\u0bcd\u0b9f\u0bc1 \u0bae\u0b99\u0bcd\u0b95\u0bb2\u0b95\u0bb0\u0bae\u0bbe\u0b95 \u0ba8\u0b9f\u0bc8\u0baa\u0bc6\u0bb1\u0bc1\u0bae\u0bcd \u0bae\u0bc1\u0bb3\u0bc8\u0baa\u0bcd\u0baa\u0bbe\u0bb0\u0bbf \u0b87\u0b9f\u0bc1\u0ba4\u0bb2\u0bcd \u0bae\u0bb1\u0bcd\u0bb1\u0bc1\u0bae\u0bcd \u0baa\u0b95\u0bcd\u0ba4\u0bbf \u0b8a\u0bb0\u0bcd\u0bb5\u0bb2\u0bae\u0bcd.",
    "cover": "/gallery/mulaipaari/mulaipaari-01.webp",
    "count": 12
  },
  {
    "id": "ancient-heritage",
    "titleEn": "Ancient Archaeological Monument",
    "titleTa": "\u0bb5\u0bb0\u0bb2\u0bbe\u0bb1\u0bcd\u0bb1\u0bc1\u0ba4\u0bcd \u0ba4\u0bca\u0bb2\u0bcd\u0baa\u0bca\u0bb0\u0bc1\u0bb3\u0bcd \u0b9a\u0bbf\u0ba9\u0bcd\u0ba9\u0bae\u0bcd",
    "descEn": "Centuries-old sea-coral Dravidian sanctum ruins gazetted as a Protected Archaeological Monument on June 12, 2015.",
    "descTa": "12 \u0b9c\u0bc2\u0ba9\u0bcd 2015 \u0b85\u0ba9\u0bcd\u0bb1\u0bc1 \u0baa\u0bbf\u0bb0\u0b95\u0b9f\u0ba9\u0baa\u0bcd\u0baa\u0b9f\u0bc1\u0ba4\u0bcd\u0ba4\u0baa\u0bcd\u0baa\u0b9f\u0bcd\u0b9f \u0ba4\u0bca\u0bb2\u0bcd\u0baa\u0bca\u0bb0\u0bc1\u0bb3\u0bcd \u0b9a\u0bbf\u0ba9\u0bcd\u0ba9\u0ba4\u0bcd\u0ba4\u0bbf\u0ba9\u0bcd \u0bb5\u0bb0\u0bb2\u0bbe\u0bb1\u0bcd\u0bb1\u0bc1 \u0b8e\u0b9a\u0bcd\u0b9a\u0b99\u0bcd\u0b95\u0bb3\u0bcd \u0bae\u0bb1\u0bcd\u0bb1\u0bc1\u0bae\u0bcd \u0b85\u0bb8\u0bcd\u0ba4\u0bbf\u0bb5\u0bbe\u0bb0\u0bae\u0bcd.",
    "cover": "/gallery/ancient-heritage/ancient-heritage-01.webp",
    "count": 8
  }
];

// Also alias GALLERY_COLLECTIONS for backward compatibility
export const GALLERY_COLLECTIONS = EVENT_GROUPS;

export const ALL_CURATED_PHOTOS: CuratedPhoto[] = [
  {
    "id": "kumbhabhishekham-01",
    "src": "/gallery/kumbhabhishekham/kumbhabhishekham-01.webp",
    "thumb": "/gallery/kumbhabhishekham/thumbs/kumbhabhishekham-01.webp",
    "titleEn": "Maha Kumbhabhishekham Consecration #01",
    "titleTa": "\u0bae\u0b95\u0bbe \u0b95\u0bc1\u0bae\u0bcd\u0baa\u0bbe\u0baa\u0bbf\u0bb7\u0bc7\u0b95\u0baa\u0bcd \u0baa\u0bc6\u0bb0\u0bc1\u0bb5\u0bbf\u0bb4\u0bbe #01",
    "eventGroup": "kumbhabhishekham",
    "aspectRatio": "landscape",
    "featured": true
  },
  {
    "id": "kumbhabhishekham-02",
    "src": "/gallery/kumbhabhishekham/kumbhabhishekham-02.webp",
    "thumb": "/gallery/kumbhabhishekham/thumbs/kumbhabhishekham-02.webp",
    "titleEn": "Maha Kumbhabhishekham Consecration #02",
    "titleTa": "\u0bae\u0b95\u0bbe \u0b95\u0bc1\u0bae\u0bcd\u0baa\u0bbe\u0baa\u0bbf\u0bb7\u0bc7\u0b95\u0baa\u0bcd \u0baa\u0bc6\u0bb0\u0bc1\u0bb5\u0bbf\u0bb4\u0bbe #02",
    "eventGroup": "kumbhabhishekham",
    "aspectRatio": "landscape",
    "featured": true
  },
  {
    "id": "kumbhabhishekham-03",
    "src": "/gallery/kumbhabhishekham/kumbhabhishekham-03.webp",
    "thumb": "/gallery/kumbhabhishekham/thumbs/kumbhabhishekham-03.webp",
    "titleEn": "Maha Kumbhabhishekham Consecration #03",
    "titleTa": "\u0bae\u0b95\u0bbe \u0b95\u0bc1\u0bae\u0bcd\u0baa\u0bbe\u0baa\u0bbf\u0bb7\u0bc7\u0b95\u0baa\u0bcd \u0baa\u0bc6\u0bb0\u0bc1\u0bb5\u0bbf\u0bb4\u0bbe #03",
    "eventGroup": "kumbhabhishekham",
    "aspectRatio": "portrait",
    "featured": false
  },
  {
    "id": "kumbhabhishekham-04",
    "src": "/gallery/kumbhabhishekham/kumbhabhishekham-04.webp",
    "thumb": "/gallery/kumbhabhishekham/thumbs/kumbhabhishekham-04.webp",
    "titleEn": "Maha Kumbhabhishekham Consecration #04",
    "titleTa": "\u0bae\u0b95\u0bbe \u0b95\u0bc1\u0bae\u0bcd\u0baa\u0bbe\u0baa\u0bbf\u0bb7\u0bc7\u0b95\u0baa\u0bcd \u0baa\u0bc6\u0bb0\u0bc1\u0bb5\u0bbf\u0bb4\u0bbe #04",
    "eventGroup": "kumbhabhishekham",
    "aspectRatio": "landscape",
    "featured": false
  },
  {
    "id": "kumbhabhishekham-05",
    "src": "/gallery/kumbhabhishekham/kumbhabhishekham-05.webp",
    "thumb": "/gallery/kumbhabhishekham/thumbs/kumbhabhishekham-05.webp",
    "titleEn": "Maha Kumbhabhishekham Consecration #05",
    "titleTa": "\u0bae\u0b95\u0bbe \u0b95\u0bc1\u0bae\u0bcd\u0baa\u0bbe\u0baa\u0bbf\u0bb7\u0bc7\u0b95\u0baa\u0bcd \u0baa\u0bc6\u0bb0\u0bc1\u0bb5\u0bbf\u0bb4\u0bbe #05",
    "eventGroup": "kumbhabhishekham",
    "aspectRatio": "portrait",
    "featured": false
  },
  {
    "id": "kumbhabhishekham-06",
    "src": "/gallery/kumbhabhishekham/kumbhabhishekham-06.webp",
    "thumb": "/gallery/kumbhabhishekham/thumbs/kumbhabhishekham-06.webp",
    "titleEn": "Maha Kumbhabhishekham Consecration #06",
    "titleTa": "\u0bae\u0b95\u0bbe \u0b95\u0bc1\u0bae\u0bcd\u0baa\u0bbe\u0baa\u0bbf\u0bb7\u0bc7\u0b95\u0baa\u0bcd \u0baa\u0bc6\u0bb0\u0bc1\u0bb5\u0bbf\u0bb4\u0bbe #06",
    "eventGroup": "kumbhabhishekham",
    "aspectRatio": "landscape",
    "featured": false
  },
  {
    "id": "kumbhabhishekham-07",
    "src": "/gallery/kumbhabhishekham/kumbhabhishekham-07.webp",
    "thumb": "/gallery/kumbhabhishekham/thumbs/kumbhabhishekham-07.webp",
    "titleEn": "Maha Kumbhabhishekham Consecration #07",
    "titleTa": "\u0bae\u0b95\u0bbe \u0b95\u0bc1\u0bae\u0bcd\u0baa\u0bbe\u0baa\u0bbf\u0bb7\u0bc7\u0b95\u0baa\u0bcd \u0baa\u0bc6\u0bb0\u0bc1\u0bb5\u0bbf\u0bb4\u0bbe #07",
    "eventGroup": "kumbhabhishekham",
    "aspectRatio": "landscape",
    "featured": false
  },
  {
    "id": "kumbhabhishekham-08",
    "src": "/gallery/kumbhabhishekham/kumbhabhishekham-08.webp",
    "thumb": "/gallery/kumbhabhishekham/thumbs/kumbhabhishekham-08.webp",
    "titleEn": "Maha Kumbhabhishekham Consecration #08",
    "titleTa": "\u0bae\u0b95\u0bbe \u0b95\u0bc1\u0bae\u0bcd\u0baa\u0bbe\u0baa\u0bbf\u0bb7\u0bc7\u0b95\u0baa\u0bcd \u0baa\u0bc6\u0bb0\u0bc1\u0bb5\u0bbf\u0bb4\u0bbe #08",
    "eventGroup": "kumbhabhishekham",
    "aspectRatio": "landscape",
    "featured": false
  },
  {
    "id": "kumbhabhishekham-09",
    "src": "/gallery/kumbhabhishekham/kumbhabhishekham-09.webp",
    "thumb": "/gallery/kumbhabhishekham/thumbs/kumbhabhishekham-09.webp",
    "titleEn": "Maha Kumbhabhishekham Consecration #09",
    "titleTa": "\u0bae\u0b95\u0bbe \u0b95\u0bc1\u0bae\u0bcd\u0baa\u0bbe\u0baa\u0bbf\u0bb7\u0bc7\u0b95\u0baa\u0bcd \u0baa\u0bc6\u0bb0\u0bc1\u0bb5\u0bbf\u0bb4\u0bbe #09",
    "eventGroup": "kumbhabhishekham",
    "aspectRatio": "landscape",
    "featured": false
  },
  {
    "id": "kumbhabhishekham-10",
    "src": "/gallery/kumbhabhishekham/kumbhabhishekham-10.webp",
    "thumb": "/gallery/kumbhabhishekham/thumbs/kumbhabhishekham-10.webp",
    "titleEn": "Maha Kumbhabhishekham Consecration #10",
    "titleTa": "\u0bae\u0b95\u0bbe \u0b95\u0bc1\u0bae\u0bcd\u0baa\u0bbe\u0baa\u0bbf\u0bb7\u0bc7\u0b95\u0baa\u0bcd \u0baa\u0bc6\u0bb0\u0bc1\u0bb5\u0bbf\u0bb4\u0bbe #10",
    "eventGroup": "kumbhabhishekham",
    "aspectRatio": "landscape",
    "featured": false
  },
  {
    "id": "kumbhabhishekham-11",
    "src": "/gallery/kumbhabhishekham/kumbhabhishekham-11.webp",
    "thumb": "/gallery/kumbhabhishekham/thumbs/kumbhabhishekham-11.webp",
    "titleEn": "Maha Kumbhabhishekham Consecration #11",
    "titleTa": "\u0bae\u0b95\u0bbe \u0b95\u0bc1\u0bae\u0bcd\u0baa\u0bbe\u0baa\u0bbf\u0bb7\u0bc7\u0b95\u0baa\u0bcd \u0baa\u0bc6\u0bb0\u0bc1\u0bb5\u0bbf\u0bb4\u0bbe #11",
    "eventGroup": "kumbhabhishekham",
    "aspectRatio": "landscape",
    "featured": false
  },
  {
    "id": "kumbhabhishekham-12",
    "src": "/gallery/kumbhabhishekham/kumbhabhishekham-12.webp",
    "thumb": "/gallery/kumbhabhishekham/thumbs/kumbhabhishekham-12.webp",
    "titleEn": "Maha Kumbhabhishekham Consecration #12",
    "titleTa": "\u0bae\u0b95\u0bbe \u0b95\u0bc1\u0bae\u0bcd\u0baa\u0bbe\u0baa\u0bbf\u0bb7\u0bc7\u0b95\u0baa\u0bcd \u0baa\u0bc6\u0bb0\u0bc1\u0bb5\u0bbf\u0bb4\u0bbe #12",
    "eventGroup": "kumbhabhishekham",
    "aspectRatio": "landscape",
    "featured": false
  },
  {
    "id": "kumbhabhishekham-13",
    "src": "/gallery/kumbhabhishekham/kumbhabhishekham-13.webp",
    "thumb": "/gallery/kumbhabhishekham/thumbs/kumbhabhishekham-13.webp",
    "titleEn": "Maha Kumbhabhishekham Consecration #13",
    "titleTa": "\u0bae\u0b95\u0bbe \u0b95\u0bc1\u0bae\u0bcd\u0baa\u0bbe\u0baa\u0bbf\u0bb7\u0bc7\u0b95\u0baa\u0bcd \u0baa\u0bc6\u0bb0\u0bc1\u0bb5\u0bbf\u0bb4\u0bbe #13",
    "eventGroup": "kumbhabhishekham",
    "aspectRatio": "portrait",
    "featured": false
  },
  {
    "id": "kumbhabhishekham-14",
    "src": "/gallery/kumbhabhishekham/kumbhabhishekham-14.webp",
    "thumb": "/gallery/kumbhabhishekham/thumbs/kumbhabhishekham-14.webp",
    "titleEn": "Maha Kumbhabhishekham Consecration #14",
    "titleTa": "\u0bae\u0b95\u0bbe \u0b95\u0bc1\u0bae\u0bcd\u0baa\u0bbe\u0baa\u0bbf\u0bb7\u0bc7\u0b95\u0baa\u0bcd \u0baa\u0bc6\u0bb0\u0bc1\u0bb5\u0bbf\u0bb4\u0bbe #14",
    "eventGroup": "kumbhabhishekham",
    "aspectRatio": "landscape",
    "featured": false
  },
  {
    "id": "kumbhabhishekham-15",
    "src": "/gallery/kumbhabhishekham/kumbhabhishekham-15.webp",
    "thumb": "/gallery/kumbhabhishekham/thumbs/kumbhabhishekham-15.webp",
    "titleEn": "Maha Kumbhabhishekham Consecration #15",
    "titleTa": "\u0bae\u0b95\u0bbe \u0b95\u0bc1\u0bae\u0bcd\u0baa\u0bbe\u0baa\u0bbf\u0bb7\u0bc7\u0b95\u0baa\u0bcd \u0baa\u0bc6\u0bb0\u0bc1\u0bb5\u0bbf\u0bb4\u0bbe #15",
    "eventGroup": "kumbhabhishekham",
    "aspectRatio": "landscape",
    "featured": false
  },
  {
    "id": "kumbhabhishekham-16",
    "src": "/gallery/kumbhabhishekham/kumbhabhishekham-16.webp",
    "thumb": "/gallery/kumbhabhishekham/thumbs/kumbhabhishekham-16.webp",
    "titleEn": "Maha Kumbhabhishekham Consecration #16",
    "titleTa": "\u0bae\u0b95\u0bbe \u0b95\u0bc1\u0bae\u0bcd\u0baa\u0bbe\u0baa\u0bbf\u0bb7\u0bc7\u0b95\u0baa\u0bcd \u0baa\u0bc6\u0bb0\u0bc1\u0bb5\u0bbf\u0bb4\u0bbe #16",
    "eventGroup": "kumbhabhishekham",
    "aspectRatio": "landscape",
    "featured": false
  },
  {
    "id": "kumbhabhishekham-17",
    "src": "/gallery/kumbhabhishekham/kumbhabhishekham-17.webp",
    "thumb": "/gallery/kumbhabhishekham/thumbs/kumbhabhishekham-17.webp",
    "titleEn": "Maha Kumbhabhishekham Consecration #17",
    "titleTa": "\u0bae\u0b95\u0bbe \u0b95\u0bc1\u0bae\u0bcd\u0baa\u0bbe\u0baa\u0bbf\u0bb7\u0bc7\u0b95\u0baa\u0bcd \u0baa\u0bc6\u0bb0\u0bc1\u0bb5\u0bbf\u0bb4\u0bbe #17",
    "eventGroup": "kumbhabhishekham",
    "aspectRatio": "landscape",
    "featured": false
  },
  {
    "id": "kumbhabhishekham-18",
    "src": "/gallery/kumbhabhishekham/kumbhabhishekham-18.webp",
    "thumb": "/gallery/kumbhabhishekham/thumbs/kumbhabhishekham-18.webp",
    "titleEn": "Maha Kumbhabhishekham Consecration #18",
    "titleTa": "\u0bae\u0b95\u0bbe \u0b95\u0bc1\u0bae\u0bcd\u0baa\u0bbe\u0baa\u0bbf\u0bb7\u0bc7\u0b95\u0baa\u0bcd \u0baa\u0bc6\u0bb0\u0bc1\u0bb5\u0bbf\u0bb4\u0bbe #18",
    "eventGroup": "kumbhabhishekham",
    "aspectRatio": "portrait",
    "featured": false
  },
  {
    "id": "kumbhabhishekham-19",
    "src": "/gallery/kumbhabhishekham/kumbhabhishekham-19.webp",
    "thumb": "/gallery/kumbhabhishekham/thumbs/kumbhabhishekham-19.webp",
    "titleEn": "Maha Kumbhabhishekham Consecration #19",
    "titleTa": "\u0bae\u0b95\u0bbe \u0b95\u0bc1\u0bae\u0bcd\u0baa\u0bbe\u0baa\u0bbf\u0bb7\u0bc7\u0b95\u0baa\u0bcd \u0baa\u0bc6\u0bb0\u0bc1\u0bb5\u0bbf\u0bb4\u0bbe #19",
    "eventGroup": "kumbhabhishekham",
    "aspectRatio": "landscape",
    "featured": false
  },
  {
    "id": "kumbhabhishekham-20",
    "src": "/gallery/kumbhabhishekham/kumbhabhishekham-20.webp",
    "thumb": "/gallery/kumbhabhishekham/thumbs/kumbhabhishekham-20.webp",
    "titleEn": "Maha Kumbhabhishekham Consecration #20",
    "titleTa": "\u0bae\u0b95\u0bbe \u0b95\u0bc1\u0bae\u0bcd\u0baa\u0bbe\u0baa\u0bbf\u0bb7\u0bc7\u0b95\u0baa\u0bcd \u0baa\u0bc6\u0bb0\u0bc1\u0bb5\u0bbf\u0bb4\u0bbe #20",
    "eventGroup": "kumbhabhishekham",
    "aspectRatio": "portrait",
    "featured": false
  },
  {
    "id": "kumbhabhishekham-21",
    "src": "/gallery/kumbhabhishekham/kumbhabhishekham-21.webp",
    "thumb": "/gallery/kumbhabhishekham/thumbs/kumbhabhishekham-21.webp",
    "titleEn": "Maha Kumbhabhishekham Consecration #21",
    "titleTa": "\u0bae\u0b95\u0bbe \u0b95\u0bc1\u0bae\u0bcd\u0baa\u0bbe\u0baa\u0bbf\u0bb7\u0bc7\u0b95\u0baa\u0bcd \u0baa\u0bc6\u0bb0\u0bc1\u0bb5\u0bbf\u0bb4\u0bbe #21",
    "eventGroup": "kumbhabhishekham",
    "aspectRatio": "landscape",
    "featured": false
  },
  {
    "id": "kumbhabhishekham-22",
    "src": "/gallery/kumbhabhishekham/kumbhabhishekham-22.webp",
    "thumb": "/gallery/kumbhabhishekham/thumbs/kumbhabhishekham-22.webp",
    "titleEn": "Maha Kumbhabhishekham Consecration #22",
    "titleTa": "\u0bae\u0b95\u0bbe \u0b95\u0bc1\u0bae\u0bcd\u0baa\u0bbe\u0baa\u0bbf\u0bb7\u0bc7\u0b95\u0baa\u0bcd \u0baa\u0bc6\u0bb0\u0bc1\u0bb5\u0bbf\u0bb4\u0bbe #22",
    "eventGroup": "kumbhabhishekham",
    "aspectRatio": "landscape",
    "featured": false
  },
  {
    "id": "kumbhabhishekham-23",
    "src": "/gallery/kumbhabhishekham/kumbhabhishekham-23.webp",
    "thumb": "/gallery/kumbhabhishekham/thumbs/kumbhabhishekham-23.webp",
    "titleEn": "Maha Kumbhabhishekham Consecration #23",
    "titleTa": "\u0bae\u0b95\u0bbe \u0b95\u0bc1\u0bae\u0bcd\u0baa\u0bbe\u0baa\u0bbf\u0bb7\u0bc7\u0b95\u0baa\u0bcd \u0baa\u0bc6\u0bb0\u0bc1\u0bb5\u0bbf\u0bb4\u0bbe #23",
    "eventGroup": "kumbhabhishekham",
    "aspectRatio": "landscape",
    "featured": false
  },
  {
    "id": "kumbhabhishekham-24",
    "src": "/gallery/kumbhabhishekham/kumbhabhishekham-24.webp",
    "thumb": "/gallery/kumbhabhishekham/thumbs/kumbhabhishekham-24.webp",
    "titleEn": "Maha Kumbhabhishekham Consecration #24",
    "titleTa": "\u0bae\u0b95\u0bbe \u0b95\u0bc1\u0bae\u0bcd\u0baa\u0bbe\u0baa\u0bbf\u0bb7\u0bc7\u0b95\u0baa\u0bcd \u0baa\u0bc6\u0bb0\u0bc1\u0bb5\u0bbf\u0bb4\u0bbe #24",
    "eventGroup": "kumbhabhishekham",
    "aspectRatio": "landscape",
    "featured": false
  },
  {
    "id": "kumbhabhishekham-25",
    "src": "/gallery/kumbhabhishekham/kumbhabhishekham-25.webp",
    "thumb": "/gallery/kumbhabhishekham/thumbs/kumbhabhishekham-25.webp",
    "titleEn": "Maha Kumbhabhishekham Consecration #25",
    "titleTa": "\u0bae\u0b95\u0bbe \u0b95\u0bc1\u0bae\u0bcd\u0baa\u0bbe\u0baa\u0bbf\u0bb7\u0bc7\u0b95\u0baa\u0bcd \u0baa\u0bc6\u0bb0\u0bc1\u0bb5\u0bbf\u0bb4\u0bbe #25",
    "eventGroup": "kumbhabhishekham",
    "aspectRatio": "landscape",
    "featured": false
  },
  {
    "id": "kumbhabhishekham-26",
    "src": "/gallery/kumbhabhishekham/kumbhabhishekham-26.webp",
    "thumb": "/gallery/kumbhabhishekham/thumbs/kumbhabhishekham-26.webp",
    "titleEn": "Maha Kumbhabhishekham Consecration #26",
    "titleTa": "\u0bae\u0b95\u0bbe \u0b95\u0bc1\u0bae\u0bcd\u0baa\u0bbe\u0baa\u0bbf\u0bb7\u0bc7\u0b95\u0baa\u0bcd \u0baa\u0bc6\u0bb0\u0bc1\u0bb5\u0bbf\u0bb4\u0bbe #26",
    "eventGroup": "kumbhabhishekham",
    "aspectRatio": "landscape",
    "featured": false
  },
  {
    "id": "kumbhabhishekham-27",
    "src": "/gallery/kumbhabhishekham/kumbhabhishekham-27.webp",
    "thumb": "/gallery/kumbhabhishekham/thumbs/kumbhabhishekham-27.webp",
    "titleEn": "Maha Kumbhabhishekham Consecration #27",
    "titleTa": "\u0bae\u0b95\u0bbe \u0b95\u0bc1\u0bae\u0bcd\u0baa\u0bbe\u0baa\u0bbf\u0bb7\u0bc7\u0b95\u0baa\u0bcd \u0baa\u0bc6\u0bb0\u0bc1\u0bb5\u0bbf\u0bb4\u0bbe #27",
    "eventGroup": "kumbhabhishekham",
    "aspectRatio": "landscape",
    "featured": false
  },
  {
    "id": "kumbhabhishekham-28",
    "src": "/gallery/kumbhabhishekham/kumbhabhishekham-28.webp",
    "thumb": "/gallery/kumbhabhishekham/thumbs/kumbhabhishekham-28.webp",
    "titleEn": "Maha Kumbhabhishekham Consecration #28",
    "titleTa": "\u0bae\u0b95\u0bbe \u0b95\u0bc1\u0bae\u0bcd\u0baa\u0bbe\u0baa\u0bbf\u0bb7\u0bc7\u0b95\u0baa\u0bcd \u0baa\u0bc6\u0bb0\u0bc1\u0bb5\u0bbf\u0bb4\u0bbe #28",
    "eventGroup": "kumbhabhishekham",
    "aspectRatio": "landscape",
    "featured": false
  },
  {
    "id": "kumbhabhishekham-29",
    "src": "/gallery/kumbhabhishekham/kumbhabhishekham-29.webp",
    "thumb": "/gallery/kumbhabhishekham/thumbs/kumbhabhishekham-29.webp",
    "titleEn": "Maha Kumbhabhishekham Consecration #29",
    "titleTa": "\u0bae\u0b95\u0bbe \u0b95\u0bc1\u0bae\u0bcd\u0baa\u0bbe\u0baa\u0bbf\u0bb7\u0bc7\u0b95\u0baa\u0bcd \u0baa\u0bc6\u0bb0\u0bc1\u0bb5\u0bbf\u0bb4\u0bbe #29",
    "eventGroup": "kumbhabhishekham",
    "aspectRatio": "landscape",
    "featured": false
  },
  {
    "id": "kumbhabhishekham-30",
    "src": "/gallery/kumbhabhishekham/kumbhabhishekham-30.webp",
    "thumb": "/gallery/kumbhabhishekham/thumbs/kumbhabhishekham-30.webp",
    "titleEn": "Maha Kumbhabhishekham Consecration #30",
    "titleTa": "\u0bae\u0b95\u0bbe \u0b95\u0bc1\u0bae\u0bcd\u0baa\u0bbe\u0baa\u0bbf\u0bb7\u0bc7\u0b95\u0baa\u0bcd \u0baa\u0bc6\u0bb0\u0bc1\u0bb5\u0bbf\u0bb4\u0bbe #30",
    "eventGroup": "kumbhabhishekham",
    "aspectRatio": "landscape",
    "featured": false
  },
  {
    "id": "chariot-festival-01",
    "src": "/gallery/chariot-festival/chariot-festival-01.webp",
    "thumb": "/gallery/chariot-festival/thumbs/chariot-festival-01.webp",
    "titleEn": "Ther Chariot Festival & Processions #01",
    "titleTa": "\u0ba4\u0bc7\u0bb0\u0bcd\u0ba4\u0bcd \u0ba4\u0bbf\u0bb0\u0bc1\u0bb5\u0bbf\u0bb4\u0bbe & \u0bb5\u0bc0\u0ba4\u0bbf \u0b89\u0bb2\u0bbe #01",
    "eventGroup": "chariot-festival",
    "aspectRatio": "landscape",
    "featured": true
  },
  {
    "id": "chariot-festival-02",
    "src": "/gallery/chariot-festival/chariot-festival-02.webp",
    "thumb": "/gallery/chariot-festival/thumbs/chariot-festival-02.webp",
    "titleEn": "Ther Chariot Festival & Processions #02",
    "titleTa": "\u0ba4\u0bc7\u0bb0\u0bcd\u0ba4\u0bcd \u0ba4\u0bbf\u0bb0\u0bc1\u0bb5\u0bbf\u0bb4\u0bbe & \u0bb5\u0bc0\u0ba4\u0bbf \u0b89\u0bb2\u0bbe #02",
    "eventGroup": "chariot-festival",
    "aspectRatio": "landscape",
    "featured": true
  },
  {
    "id": "chariot-festival-03",
    "src": "/gallery/chariot-festival/chariot-festival-03.webp",
    "thumb": "/gallery/chariot-festival/thumbs/chariot-festival-03.webp",
    "titleEn": "Ther Chariot Festival & Processions #03",
    "titleTa": "\u0ba4\u0bc7\u0bb0\u0bcd\u0ba4\u0bcd \u0ba4\u0bbf\u0bb0\u0bc1\u0bb5\u0bbf\u0bb4\u0bbe & \u0bb5\u0bc0\u0ba4\u0bbf \u0b89\u0bb2\u0bbe #03",
    "eventGroup": "chariot-festival",
    "aspectRatio": "landscape",
    "featured": false
  },
  {
    "id": "chariot-festival-04",
    "src": "/gallery/chariot-festival/chariot-festival-04.webp",
    "thumb": "/gallery/chariot-festival/thumbs/chariot-festival-04.webp",
    "titleEn": "Ther Chariot Festival & Processions #04",
    "titleTa": "\u0ba4\u0bc7\u0bb0\u0bcd\u0ba4\u0bcd \u0ba4\u0bbf\u0bb0\u0bc1\u0bb5\u0bbf\u0bb4\u0bbe & \u0bb5\u0bc0\u0ba4\u0bbf \u0b89\u0bb2\u0bbe #04",
    "eventGroup": "chariot-festival",
    "aspectRatio": "landscape",
    "featured": false
  },
  {
    "id": "chariot-festival-05",
    "src": "/gallery/chariot-festival/chariot-festival-05.webp",
    "thumb": "/gallery/chariot-festival/thumbs/chariot-festival-05.webp",
    "titleEn": "Ther Chariot Festival & Processions #05",
    "titleTa": "\u0ba4\u0bc7\u0bb0\u0bcd\u0ba4\u0bcd \u0ba4\u0bbf\u0bb0\u0bc1\u0bb5\u0bbf\u0bb4\u0bbe & \u0bb5\u0bc0\u0ba4\u0bbf \u0b89\u0bb2\u0bbe #05",
    "eventGroup": "chariot-festival",
    "aspectRatio": "landscape",
    "featured": false
  },
  {
    "id": "chariot-festival-06",
    "src": "/gallery/chariot-festival/chariot-festival-06.webp",
    "thumb": "/gallery/chariot-festival/thumbs/chariot-festival-06.webp",
    "titleEn": "Ther Chariot Festival & Processions #06",
    "titleTa": "\u0ba4\u0bc7\u0bb0\u0bcd\u0ba4\u0bcd \u0ba4\u0bbf\u0bb0\u0bc1\u0bb5\u0bbf\u0bb4\u0bbe & \u0bb5\u0bc0\u0ba4\u0bbf \u0b89\u0bb2\u0bbe #06",
    "eventGroup": "chariot-festival",
    "aspectRatio": "landscape",
    "featured": false
  },
  {
    "id": "chariot-festival-07",
    "src": "/gallery/chariot-festival/chariot-festival-07.webp",
    "thumb": "/gallery/chariot-festival/thumbs/chariot-festival-07.webp",
    "titleEn": "Ther Chariot Festival & Processions #07",
    "titleTa": "\u0ba4\u0bc7\u0bb0\u0bcd\u0ba4\u0bcd \u0ba4\u0bbf\u0bb0\u0bc1\u0bb5\u0bbf\u0bb4\u0bbe & \u0bb5\u0bc0\u0ba4\u0bbf \u0b89\u0bb2\u0bbe #07",
    "eventGroup": "chariot-festival",
    "aspectRatio": "landscape",
    "featured": false
  },
  {
    "id": "chariot-festival-08",
    "src": "/gallery/chariot-festival/chariot-festival-08.webp",
    "thumb": "/gallery/chariot-festival/thumbs/chariot-festival-08.webp",
    "titleEn": "Ther Chariot Festival & Processions #08",
    "titleTa": "\u0ba4\u0bc7\u0bb0\u0bcd\u0ba4\u0bcd \u0ba4\u0bbf\u0bb0\u0bc1\u0bb5\u0bbf\u0bb4\u0bbe & \u0bb5\u0bc0\u0ba4\u0bbf \u0b89\u0bb2\u0bbe #08",
    "eventGroup": "chariot-festival",
    "aspectRatio": "landscape",
    "featured": false
  },
  {
    "id": "chariot-festival-09",
    "src": "/gallery/chariot-festival/chariot-festival-09.webp",
    "thumb": "/gallery/chariot-festival/thumbs/chariot-festival-09.webp",
    "titleEn": "Ther Chariot Festival & Processions #09",
    "titleTa": "\u0ba4\u0bc7\u0bb0\u0bcd\u0ba4\u0bcd \u0ba4\u0bbf\u0bb0\u0bc1\u0bb5\u0bbf\u0bb4\u0bbe & \u0bb5\u0bc0\u0ba4\u0bbf \u0b89\u0bb2\u0bbe #09",
    "eventGroup": "chariot-festival",
    "aspectRatio": "portrait",
    "featured": false
  },
  {
    "id": "chariot-festival-10",
    "src": "/gallery/chariot-festival/chariot-festival-10.webp",
    "thumb": "/gallery/chariot-festival/thumbs/chariot-festival-10.webp",
    "titleEn": "Ther Chariot Festival & Processions #10",
    "titleTa": "\u0ba4\u0bc7\u0bb0\u0bcd\u0ba4\u0bcd \u0ba4\u0bbf\u0bb0\u0bc1\u0bb5\u0bbf\u0bb4\u0bbe & \u0bb5\u0bc0\u0ba4\u0bbf \u0b89\u0bb2\u0bbe #10",
    "eventGroup": "chariot-festival",
    "aspectRatio": "landscape",
    "featured": false
  },
  {
    "id": "chariot-festival-11",
    "src": "/gallery/chariot-festival/chariot-festival-11.webp",
    "thumb": "/gallery/chariot-festival/thumbs/chariot-festival-11.webp",
    "titleEn": "Ther Chariot Festival & Processions #11",
    "titleTa": "\u0ba4\u0bc7\u0bb0\u0bcd\u0ba4\u0bcd \u0ba4\u0bbf\u0bb0\u0bc1\u0bb5\u0bbf\u0bb4\u0bbe & \u0bb5\u0bc0\u0ba4\u0bbf \u0b89\u0bb2\u0bbe #11",
    "eventGroup": "chariot-festival",
    "aspectRatio": "landscape",
    "featured": false
  },
  {
    "id": "chariot-festival-12",
    "src": "/gallery/chariot-festival/chariot-festival-12.webp",
    "thumb": "/gallery/chariot-festival/thumbs/chariot-festival-12.webp",
    "titleEn": "Ther Chariot Festival & Processions #12",
    "titleTa": "\u0ba4\u0bc7\u0bb0\u0bcd\u0ba4\u0bcd \u0ba4\u0bbf\u0bb0\u0bc1\u0bb5\u0bbf\u0bb4\u0bbe & \u0bb5\u0bc0\u0ba4\u0bbf \u0b89\u0bb2\u0bbe #12",
    "eventGroup": "chariot-festival",
    "aspectRatio": "landscape",
    "featured": false
  },
  {
    "id": "chariot-festival-13",
    "src": "/gallery/chariot-festival/chariot-festival-13.webp",
    "thumb": "/gallery/chariot-festival/thumbs/chariot-festival-13.webp",
    "titleEn": "Ther Chariot Festival & Processions #13",
    "titleTa": "\u0ba4\u0bc7\u0bb0\u0bcd\u0ba4\u0bcd \u0ba4\u0bbf\u0bb0\u0bc1\u0bb5\u0bbf\u0bb4\u0bbe & \u0bb5\u0bc0\u0ba4\u0bbf \u0b89\u0bb2\u0bbe #13",
    "eventGroup": "chariot-festival",
    "aspectRatio": "landscape",
    "featured": false
  },
  {
    "id": "chariot-festival-14",
    "src": "/gallery/chariot-festival/chariot-festival-14.webp",
    "thumb": "/gallery/chariot-festival/thumbs/chariot-festival-14.webp",
    "titleEn": "Ther Chariot Festival & Processions #14",
    "titleTa": "\u0ba4\u0bc7\u0bb0\u0bcd\u0ba4\u0bcd \u0ba4\u0bbf\u0bb0\u0bc1\u0bb5\u0bbf\u0bb4\u0bbe & \u0bb5\u0bc0\u0ba4\u0bbf \u0b89\u0bb2\u0bbe #14",
    "eventGroup": "chariot-festival",
    "aspectRatio": "landscape",
    "featured": false
  },
  {
    "id": "chariot-festival-15",
    "src": "/gallery/chariot-festival/chariot-festival-15.webp",
    "thumb": "/gallery/chariot-festival/thumbs/chariot-festival-15.webp",
    "titleEn": "Ther Chariot Festival & Processions #15",
    "titleTa": "\u0ba4\u0bc7\u0bb0\u0bcd\u0ba4\u0bcd \u0ba4\u0bbf\u0bb0\u0bc1\u0bb5\u0bbf\u0bb4\u0bbe & \u0bb5\u0bc0\u0ba4\u0bbf \u0b89\u0bb2\u0bbe #15",
    "eventGroup": "chariot-festival",
    "aspectRatio": "landscape",
    "featured": false
  },
  {
    "id": "chariot-festival-16",
    "src": "/gallery/chariot-festival/chariot-festival-16.webp",
    "thumb": "/gallery/chariot-festival/thumbs/chariot-festival-16.webp",
    "titleEn": "Ther Chariot Festival & Processions #16",
    "titleTa": "\u0ba4\u0bc7\u0bb0\u0bcd\u0ba4\u0bcd \u0ba4\u0bbf\u0bb0\u0bc1\u0bb5\u0bbf\u0bb4\u0bbe & \u0bb5\u0bc0\u0ba4\u0bbf \u0b89\u0bb2\u0bbe #16",
    "eventGroup": "chariot-festival",
    "aspectRatio": "landscape",
    "featured": false
  },
  {
    "id": "chariot-festival-17",
    "src": "/gallery/chariot-festival/chariot-festival-17.webp",
    "thumb": "/gallery/chariot-festival/thumbs/chariot-festival-17.webp",
    "titleEn": "Ther Chariot Festival & Processions #17",
    "titleTa": "\u0ba4\u0bc7\u0bb0\u0bcd\u0ba4\u0bcd \u0ba4\u0bbf\u0bb0\u0bc1\u0bb5\u0bbf\u0bb4\u0bbe & \u0bb5\u0bc0\u0ba4\u0bbf \u0b89\u0bb2\u0bbe #17",
    "eventGroup": "chariot-festival",
    "aspectRatio": "landscape",
    "featured": false
  },
  {
    "id": "chariot-festival-18",
    "src": "/gallery/chariot-festival/chariot-festival-18.webp",
    "thumb": "/gallery/chariot-festival/thumbs/chariot-festival-18.webp",
    "titleEn": "Ther Chariot Festival & Processions #18",
    "titleTa": "\u0ba4\u0bc7\u0bb0\u0bcd\u0ba4\u0bcd \u0ba4\u0bbf\u0bb0\u0bc1\u0bb5\u0bbf\u0bb4\u0bbe & \u0bb5\u0bc0\u0ba4\u0bbf \u0b89\u0bb2\u0bbe #18",
    "eventGroup": "chariot-festival",
    "aspectRatio": "landscape",
    "featured": false
  },
  {
    "id": "chariot-festival-19",
    "src": "/gallery/chariot-festival/chariot-festival-19.webp",
    "thumb": "/gallery/chariot-festival/thumbs/chariot-festival-19.webp",
    "titleEn": "Ther Chariot Festival & Processions #19",
    "titleTa": "\u0ba4\u0bc7\u0bb0\u0bcd\u0ba4\u0bcd \u0ba4\u0bbf\u0bb0\u0bc1\u0bb5\u0bbf\u0bb4\u0bbe & \u0bb5\u0bc0\u0ba4\u0bbf \u0b89\u0bb2\u0bbe #19",
    "eventGroup": "chariot-festival",
    "aspectRatio": "landscape",
    "featured": false
  },
  {
    "id": "chariot-festival-20",
    "src": "/gallery/chariot-festival/chariot-festival-20.webp",
    "thumb": "/gallery/chariot-festival/thumbs/chariot-festival-20.webp",
    "titleEn": "Ther Chariot Festival & Processions #20",
    "titleTa": "\u0ba4\u0bc7\u0bb0\u0bcd\u0ba4\u0bcd \u0ba4\u0bbf\u0bb0\u0bc1\u0bb5\u0bbf\u0bb4\u0bbe & \u0bb5\u0bc0\u0ba4\u0bbf \u0b89\u0bb2\u0bbe #20",
    "eventGroup": "chariot-festival",
    "aspectRatio": "landscape",
    "featured": false
  },
  {
    "id": "chariot-festival-21",
    "src": "/gallery/chariot-festival/chariot-festival-21.webp",
    "thumb": "/gallery/chariot-festival/thumbs/chariot-festival-21.webp",
    "titleEn": "Ther Chariot Festival & Processions #21",
    "titleTa": "\u0ba4\u0bc7\u0bb0\u0bcd\u0ba4\u0bcd \u0ba4\u0bbf\u0bb0\u0bc1\u0bb5\u0bbf\u0bb4\u0bbe & \u0bb5\u0bc0\u0ba4\u0bbf \u0b89\u0bb2\u0bbe #21",
    "eventGroup": "chariot-festival",
    "aspectRatio": "landscape",
    "featured": false
  },
  {
    "id": "chariot-festival-22",
    "src": "/gallery/chariot-festival/chariot-festival-22.webp",
    "thumb": "/gallery/chariot-festival/thumbs/chariot-festival-22.webp",
    "titleEn": "Ther Chariot Festival & Processions #22",
    "titleTa": "\u0ba4\u0bc7\u0bb0\u0bcd\u0ba4\u0bcd \u0ba4\u0bbf\u0bb0\u0bc1\u0bb5\u0bbf\u0bb4\u0bbe & \u0bb5\u0bc0\u0ba4\u0bbf \u0b89\u0bb2\u0bbe #22",
    "eventGroup": "chariot-festival",
    "aspectRatio": "landscape",
    "featured": false
  },
  {
    "id": "chariot-festival-23",
    "src": "/gallery/chariot-festival/chariot-festival-23.webp",
    "thumb": "/gallery/chariot-festival/thumbs/chariot-festival-23.webp",
    "titleEn": "Ther Chariot Festival & Processions #23",
    "titleTa": "\u0ba4\u0bc7\u0bb0\u0bcd\u0ba4\u0bcd \u0ba4\u0bbf\u0bb0\u0bc1\u0bb5\u0bbf\u0bb4\u0bbe & \u0bb5\u0bc0\u0ba4\u0bbf \u0b89\u0bb2\u0bbe #23",
    "eventGroup": "chariot-festival",
    "aspectRatio": "landscape",
    "featured": false
  },
  {
    "id": "chariot-festival-24",
    "src": "/gallery/chariot-festival/chariot-festival-24.webp",
    "thumb": "/gallery/chariot-festival/thumbs/chariot-festival-24.webp",
    "titleEn": "Ther Chariot Festival & Processions #24",
    "titleTa": "\u0ba4\u0bc7\u0bb0\u0bcd\u0ba4\u0bcd \u0ba4\u0bbf\u0bb0\u0bc1\u0bb5\u0bbf\u0bb4\u0bbe & \u0bb5\u0bc0\u0ba4\u0bbf \u0b89\u0bb2\u0bbe #24",
    "eventGroup": "chariot-festival",
    "aspectRatio": "landscape",
    "featured": false
  },
  {
    "id": "chariot-festival-25",
    "src": "/gallery/chariot-festival/chariot-festival-25.webp",
    "thumb": "/gallery/chariot-festival/thumbs/chariot-festival-25.webp",
    "titleEn": "Ther Chariot Festival & Processions #25",
    "titleTa": "\u0ba4\u0bc7\u0bb0\u0bcd\u0ba4\u0bcd \u0ba4\u0bbf\u0bb0\u0bc1\u0bb5\u0bbf\u0bb4\u0bbe & \u0bb5\u0bc0\u0ba4\u0bbf \u0b89\u0bb2\u0bbe #25",
    "eventGroup": "chariot-festival",
    "aspectRatio": "landscape",
    "featured": false
  },
  {
    "id": "chariot-festival-26",
    "src": "/gallery/chariot-festival/chariot-festival-26.webp",
    "thumb": "/gallery/chariot-festival/thumbs/chariot-festival-26.webp",
    "titleEn": "Ther Chariot Festival & Processions #26",
    "titleTa": "\u0ba4\u0bc7\u0bb0\u0bcd\u0ba4\u0bcd \u0ba4\u0bbf\u0bb0\u0bc1\u0bb5\u0bbf\u0bb4\u0bbe & \u0bb5\u0bc0\u0ba4\u0bbf \u0b89\u0bb2\u0bbe #26",
    "eventGroup": "chariot-festival",
    "aspectRatio": "landscape",
    "featured": false
  },
  {
    "id": "chariot-festival-27",
    "src": "/gallery/chariot-festival/chariot-festival-27.webp",
    "thumb": "/gallery/chariot-festival/thumbs/chariot-festival-27.webp",
    "titleEn": "Ther Chariot Festival & Processions #27",
    "titleTa": "\u0ba4\u0bc7\u0bb0\u0bcd\u0ba4\u0bcd \u0ba4\u0bbf\u0bb0\u0bc1\u0bb5\u0bbf\u0bb4\u0bbe & \u0bb5\u0bc0\u0ba4\u0bbf \u0b89\u0bb2\u0bbe #27",
    "eventGroup": "chariot-festival",
    "aspectRatio": "landscape",
    "featured": false
  },
  {
    "id": "chariot-festival-28",
    "src": "/gallery/chariot-festival/chariot-festival-28.webp",
    "thumb": "/gallery/chariot-festival/thumbs/chariot-festival-28.webp",
    "titleEn": "Ther Chariot Festival & Processions #28",
    "titleTa": "\u0ba4\u0bc7\u0bb0\u0bcd\u0ba4\u0bcd \u0ba4\u0bbf\u0bb0\u0bc1\u0bb5\u0bbf\u0bb4\u0bbe & \u0bb5\u0bc0\u0ba4\u0bbf \u0b89\u0bb2\u0bbe #28",
    "eventGroup": "chariot-festival",
    "aspectRatio": "portrait",
    "featured": false
  },
  {
    "id": "chariot-festival-29",
    "src": "/gallery/chariot-festival/chariot-festival-29.webp",
    "thumb": "/gallery/chariot-festival/thumbs/chariot-festival-29.webp",
    "titleEn": "Ther Chariot Festival & Processions #29",
    "titleTa": "\u0ba4\u0bc7\u0bb0\u0bcd\u0ba4\u0bcd \u0ba4\u0bbf\u0bb0\u0bc1\u0bb5\u0bbf\u0bb4\u0bbe & \u0bb5\u0bc0\u0ba4\u0bbf \u0b89\u0bb2\u0bbe #29",
    "eventGroup": "chariot-festival",
    "aspectRatio": "portrait",
    "featured": false
  },
  {
    "id": "chariot-festival-30",
    "src": "/gallery/chariot-festival/chariot-festival-30.webp",
    "thumb": "/gallery/chariot-festival/thumbs/chariot-festival-30.webp",
    "titleEn": "Ther Chariot Festival & Processions #30",
    "titleTa": "\u0ba4\u0bc7\u0bb0\u0bcd\u0ba4\u0bcd \u0ba4\u0bbf\u0bb0\u0bc1\u0bb5\u0bbf\u0bb4\u0bbe & \u0bb5\u0bc0\u0ba4\u0bbf \u0b89\u0bb2\u0bbe #30",
    "eventGroup": "chariot-festival",
    "aspectRatio": "landscape",
    "featured": false
  },
  {
    "id": "chariot-festival-31",
    "src": "/gallery/chariot-festival/chariot-festival-31.webp",
    "thumb": "/gallery/chariot-festival/thumbs/chariot-festival-31.webp",
    "titleEn": "Ther Chariot Festival & Processions #31",
    "titleTa": "\u0ba4\u0bc7\u0bb0\u0bcd\u0ba4\u0bcd \u0ba4\u0bbf\u0bb0\u0bc1\u0bb5\u0bbf\u0bb4\u0bbe & \u0bb5\u0bc0\u0ba4\u0bbf \u0b89\u0bb2\u0bbe #31",
    "eventGroup": "chariot-festival",
    "aspectRatio": "landscape",
    "featured": false
  },
  {
    "id": "chariot-festival-32",
    "src": "/gallery/chariot-festival/chariot-festival-32.webp",
    "thumb": "/gallery/chariot-festival/thumbs/chariot-festival-32.webp",
    "titleEn": "Ther Chariot Festival & Processions #32",
    "titleTa": "\u0ba4\u0bc7\u0bb0\u0bcd\u0ba4\u0bcd \u0ba4\u0bbf\u0bb0\u0bc1\u0bb5\u0bbf\u0bb4\u0bbe & \u0bb5\u0bc0\u0ba4\u0bbf \u0b89\u0bb2\u0bbe #32",
    "eventGroup": "chariot-festival",
    "aspectRatio": "landscape",
    "featured": false
  },
  {
    "id": "chariot-festival-33",
    "src": "/gallery/chariot-festival/chariot-festival-33.webp",
    "thumb": "/gallery/chariot-festival/thumbs/chariot-festival-33.webp",
    "titleEn": "Ther Chariot Festival & Processions #33",
    "titleTa": "\u0ba4\u0bc7\u0bb0\u0bcd\u0ba4\u0bcd \u0ba4\u0bbf\u0bb0\u0bc1\u0bb5\u0bbf\u0bb4\u0bbe & \u0bb5\u0bc0\u0ba4\u0bbf \u0b89\u0bb2\u0bbe #33",
    "eventGroup": "chariot-festival",
    "aspectRatio": "landscape",
    "featured": false
  },
  {
    "id": "chariot-festival-34",
    "src": "/gallery/chariot-festival/chariot-festival-34.webp",
    "thumb": "/gallery/chariot-festival/thumbs/chariot-festival-34.webp",
    "titleEn": "Ther Chariot Festival & Processions #34",
    "titleTa": "\u0ba4\u0bc7\u0bb0\u0bcd\u0ba4\u0bcd \u0ba4\u0bbf\u0bb0\u0bc1\u0bb5\u0bbf\u0bb4\u0bbe & \u0bb5\u0bc0\u0ba4\u0bbf \u0b89\u0bb2\u0bbe #34",
    "eventGroup": "chariot-festival",
    "aspectRatio": "landscape",
    "featured": false
  },
  {
    "id": "chariot-festival-35",
    "src": "/gallery/chariot-festival/chariot-festival-35.webp",
    "thumb": "/gallery/chariot-festival/thumbs/chariot-festival-35.webp",
    "titleEn": "Ther Chariot Festival & Processions #35",
    "titleTa": "\u0ba4\u0bc7\u0bb0\u0bcd\u0ba4\u0bcd \u0ba4\u0bbf\u0bb0\u0bc1\u0bb5\u0bbf\u0bb4\u0bbe & \u0bb5\u0bc0\u0ba4\u0bbf \u0b89\u0bb2\u0bbe #35",
    "eventGroup": "chariot-festival",
    "aspectRatio": "landscape",
    "featured": false
  },
  {
    "id": "stage-performances-01",
    "src": "/gallery/stage-performances/stage-performances-01.webp",
    "thumb": "/gallery/stage-performances/thumbs/stage-performances-01.webp",
    "titleEn": "Cultural Stage Drama & Music #01",
    "titleTa": "\u0b95\u0bb2\u0bc8 \u0ba8\u0bbf\u0b95\u0bb4\u0bcd\u0bb5\u0bc1\u0b95\u0bb3\u0bcd & \u0bae\u0bc7\u0b9f\u0bc8 \u0ba8\u0bbe\u0b9f\u0b95\u0bae\u0bcd #01",
    "eventGroup": "stage-performances",
    "aspectRatio": "landscape",
    "featured": true
  },
  {
    "id": "stage-performances-02",
    "src": "/gallery/stage-performances/stage-performances-02.webp",
    "thumb": "/gallery/stage-performances/thumbs/stage-performances-02.webp",
    "titleEn": "Cultural Stage Drama & Music #02",
    "titleTa": "\u0b95\u0bb2\u0bc8 \u0ba8\u0bbf\u0b95\u0bb4\u0bcd\u0bb5\u0bc1\u0b95\u0bb3\u0bcd & \u0bae\u0bc7\u0b9f\u0bc8 \u0ba8\u0bbe\u0b9f\u0b95\u0bae\u0bcd #02",
    "eventGroup": "stage-performances",
    "aspectRatio": "portrait",
    "featured": true
  },
  {
    "id": "stage-performances-03",
    "src": "/gallery/stage-performances/stage-performances-03.webp",
    "thumb": "/gallery/stage-performances/thumbs/stage-performances-03.webp",
    "titleEn": "Cultural Stage Drama & Music #03",
    "titleTa": "\u0b95\u0bb2\u0bc8 \u0ba8\u0bbf\u0b95\u0bb4\u0bcd\u0bb5\u0bc1\u0b95\u0bb3\u0bcd & \u0bae\u0bc7\u0b9f\u0bc8 \u0ba8\u0bbe\u0b9f\u0b95\u0bae\u0bcd #03",
    "eventGroup": "stage-performances",
    "aspectRatio": "portrait",
    "featured": false
  },
  {
    "id": "stage-performances-04",
    "src": "/gallery/stage-performances/stage-performances-04.webp",
    "thumb": "/gallery/stage-performances/thumbs/stage-performances-04.webp",
    "titleEn": "Cultural Stage Drama & Music #04",
    "titleTa": "\u0b95\u0bb2\u0bc8 \u0ba8\u0bbf\u0b95\u0bb4\u0bcd\u0bb5\u0bc1\u0b95\u0bb3\u0bcd & \u0bae\u0bc7\u0b9f\u0bc8 \u0ba8\u0bbe\u0b9f\u0b95\u0bae\u0bcd #04",
    "eventGroup": "stage-performances",
    "aspectRatio": "landscape",
    "featured": false
  },
  {
    "id": "stage-performances-05",
    "src": "/gallery/stage-performances/stage-performances-05.webp",
    "thumb": "/gallery/stage-performances/thumbs/stage-performances-05.webp",
    "titleEn": "Cultural Stage Drama & Music #05",
    "titleTa": "\u0b95\u0bb2\u0bc8 \u0ba8\u0bbf\u0b95\u0bb4\u0bcd\u0bb5\u0bc1\u0b95\u0bb3\u0bcd & \u0bae\u0bc7\u0b9f\u0bc8 \u0ba8\u0bbe\u0b9f\u0b95\u0bae\u0bcd #05",
    "eventGroup": "stage-performances",
    "aspectRatio": "landscape",
    "featured": false
  },
  {
    "id": "stage-performances-06",
    "src": "/gallery/stage-performances/stage-performances-06.webp",
    "thumb": "/gallery/stage-performances/thumbs/stage-performances-06.webp",
    "titleEn": "Cultural Stage Drama & Music #06",
    "titleTa": "\u0b95\u0bb2\u0bc8 \u0ba8\u0bbf\u0b95\u0bb4\u0bcd\u0bb5\u0bc1\u0b95\u0bb3\u0bcd & \u0bae\u0bc7\u0b9f\u0bc8 \u0ba8\u0bbe\u0b9f\u0b95\u0bae\u0bcd #06",
    "eventGroup": "stage-performances",
    "aspectRatio": "landscape",
    "featured": false
  },
  {
    "id": "stage-performances-07",
    "src": "/gallery/stage-performances/stage-performances-07.webp",
    "thumb": "/gallery/stage-performances/thumbs/stage-performances-07.webp",
    "titleEn": "Cultural Stage Drama & Music #07",
    "titleTa": "\u0b95\u0bb2\u0bc8 \u0ba8\u0bbf\u0b95\u0bb4\u0bcd\u0bb5\u0bc1\u0b95\u0bb3\u0bcd & \u0bae\u0bc7\u0b9f\u0bc8 \u0ba8\u0bbe\u0b9f\u0b95\u0bae\u0bcd #07",
    "eventGroup": "stage-performances",
    "aspectRatio": "landscape",
    "featured": false
  },
  {
    "id": "stage-performances-08",
    "src": "/gallery/stage-performances/stage-performances-08.webp",
    "thumb": "/gallery/stage-performances/thumbs/stage-performances-08.webp",
    "titleEn": "Cultural Stage Drama & Music #08",
    "titleTa": "\u0b95\u0bb2\u0bc8 \u0ba8\u0bbf\u0b95\u0bb4\u0bcd\u0bb5\u0bc1\u0b95\u0bb3\u0bcd & \u0bae\u0bc7\u0b9f\u0bc8 \u0ba8\u0bbe\u0b9f\u0b95\u0bae\u0bcd #08",
    "eventGroup": "stage-performances",
    "aspectRatio": "landscape",
    "featured": false
  },
  {
    "id": "stage-performances-09",
    "src": "/gallery/stage-performances/stage-performances-09.webp",
    "thumb": "/gallery/stage-performances/thumbs/stage-performances-09.webp",
    "titleEn": "Cultural Stage Drama & Music #09",
    "titleTa": "\u0b95\u0bb2\u0bc8 \u0ba8\u0bbf\u0b95\u0bb4\u0bcd\u0bb5\u0bc1\u0b95\u0bb3\u0bcd & \u0bae\u0bc7\u0b9f\u0bc8 \u0ba8\u0bbe\u0b9f\u0b95\u0bae\u0bcd #09",
    "eventGroup": "stage-performances",
    "aspectRatio": "landscape",
    "featured": false
  },
  {
    "id": "stage-performances-10",
    "src": "/gallery/stage-performances/stage-performances-10.webp",
    "thumb": "/gallery/stage-performances/thumbs/stage-performances-10.webp",
    "titleEn": "Cultural Stage Drama & Music #10",
    "titleTa": "\u0b95\u0bb2\u0bc8 \u0ba8\u0bbf\u0b95\u0bb4\u0bcd\u0bb5\u0bc1\u0b95\u0bb3\u0bcd & \u0bae\u0bc7\u0b9f\u0bc8 \u0ba8\u0bbe\u0b9f\u0b95\u0bae\u0bcd #10",
    "eventGroup": "stage-performances",
    "aspectRatio": "landscape",
    "featured": false
  },
  {
    "id": "stage-performances-11",
    "src": "/gallery/stage-performances/stage-performances-11.webp",
    "thumb": "/gallery/stage-performances/thumbs/stage-performances-11.webp",
    "titleEn": "Cultural Stage Drama & Music #11",
    "titleTa": "\u0b95\u0bb2\u0bc8 \u0ba8\u0bbf\u0b95\u0bb4\u0bcd\u0bb5\u0bc1\u0b95\u0bb3\u0bcd & \u0bae\u0bc7\u0b9f\u0bc8 \u0ba8\u0bbe\u0b9f\u0b95\u0bae\u0bcd #11",
    "eventGroup": "stage-performances",
    "aspectRatio": "portrait",
    "featured": false
  },
  {
    "id": "stage-performances-12",
    "src": "/gallery/stage-performances/stage-performances-12.webp",
    "thumb": "/gallery/stage-performances/thumbs/stage-performances-12.webp",
    "titleEn": "Cultural Stage Drama & Music #12",
    "titleTa": "\u0b95\u0bb2\u0bc8 \u0ba8\u0bbf\u0b95\u0bb4\u0bcd\u0bb5\u0bc1\u0b95\u0bb3\u0bcd & \u0bae\u0bc7\u0b9f\u0bc8 \u0ba8\u0bbe\u0b9f\u0b95\u0bae\u0bcd #12",
    "eventGroup": "stage-performances",
    "aspectRatio": "landscape",
    "featured": false
  },
  {
    "id": "stage-performances-13",
    "src": "/gallery/stage-performances/stage-performances-13.webp",
    "thumb": "/gallery/stage-performances/thumbs/stage-performances-13.webp",
    "titleEn": "Cultural Stage Drama & Music #13",
    "titleTa": "\u0b95\u0bb2\u0bc8 \u0ba8\u0bbf\u0b95\u0bb4\u0bcd\u0bb5\u0bc1\u0b95\u0bb3\u0bcd & \u0bae\u0bc7\u0b9f\u0bc8 \u0ba8\u0bbe\u0b9f\u0b95\u0bae\u0bcd #13",
    "eventGroup": "stage-performances",
    "aspectRatio": "landscape",
    "featured": false
  },
  {
    "id": "stage-performances-14",
    "src": "/gallery/stage-performances/stage-performances-14.webp",
    "thumb": "/gallery/stage-performances/thumbs/stage-performances-14.webp",
    "titleEn": "Cultural Stage Drama & Music #14",
    "titleTa": "\u0b95\u0bb2\u0bc8 \u0ba8\u0bbf\u0b95\u0bb4\u0bcd\u0bb5\u0bc1\u0b95\u0bb3\u0bcd & \u0bae\u0bc7\u0b9f\u0bc8 \u0ba8\u0bbe\u0b9f\u0b95\u0bae\u0bcd #14",
    "eventGroup": "stage-performances",
    "aspectRatio": "landscape",
    "featured": false
  },
  {
    "id": "stage-performances-15",
    "src": "/gallery/stage-performances/stage-performances-15.webp",
    "thumb": "/gallery/stage-performances/thumbs/stage-performances-15.webp",
    "titleEn": "Cultural Stage Drama & Music #15",
    "titleTa": "\u0b95\u0bb2\u0bc8 \u0ba8\u0bbf\u0b95\u0bb4\u0bcd\u0bb5\u0bc1\u0b95\u0bb3\u0bcd & \u0bae\u0bc7\u0b9f\u0bc8 \u0ba8\u0bbe\u0b9f\u0b95\u0bae\u0bcd #15",
    "eventGroup": "stage-performances",
    "aspectRatio": "landscape",
    "featured": false
  },
  {
    "id": "stage-performances-16",
    "src": "/gallery/stage-performances/stage-performances-16.webp",
    "thumb": "/gallery/stage-performances/thumbs/stage-performances-16.webp",
    "titleEn": "Cultural Stage Drama & Music #16",
    "titleTa": "\u0b95\u0bb2\u0bc8 \u0ba8\u0bbf\u0b95\u0bb4\u0bcd\u0bb5\u0bc1\u0b95\u0bb3\u0bcd & \u0bae\u0bc7\u0b9f\u0bc8 \u0ba8\u0bbe\u0b9f\u0b95\u0bae\u0bcd #16",
    "eventGroup": "stage-performances",
    "aspectRatio": "landscape",
    "featured": false
  },
  {
    "id": "stage-performances-17",
    "src": "/gallery/stage-performances/stage-performances-17.webp",
    "thumb": "/gallery/stage-performances/thumbs/stage-performances-17.webp",
    "titleEn": "Cultural Stage Drama & Music #17",
    "titleTa": "\u0b95\u0bb2\u0bc8 \u0ba8\u0bbf\u0b95\u0bb4\u0bcd\u0bb5\u0bc1\u0b95\u0bb3\u0bcd & \u0bae\u0bc7\u0b9f\u0bc8 \u0ba8\u0bbe\u0b9f\u0b95\u0bae\u0bcd #17",
    "eventGroup": "stage-performances",
    "aspectRatio": "landscape",
    "featured": false
  },
  {
    "id": "stage-performances-18",
    "src": "/gallery/stage-performances/stage-performances-18.webp",
    "thumb": "/gallery/stage-performances/thumbs/stage-performances-18.webp",
    "titleEn": "Cultural Stage Drama & Music #18",
    "titleTa": "\u0b95\u0bb2\u0bc8 \u0ba8\u0bbf\u0b95\u0bb4\u0bcd\u0bb5\u0bc1\u0b95\u0bb3\u0bcd & \u0bae\u0bc7\u0b9f\u0bc8 \u0ba8\u0bbe\u0b9f\u0b95\u0bae\u0bcd #18",
    "eventGroup": "stage-performances",
    "aspectRatio": "landscape",
    "featured": false
  },
  {
    "id": "stage-performances-19",
    "src": "/gallery/stage-performances/stage-performances-19.webp",
    "thumb": "/gallery/stage-performances/thumbs/stage-performances-19.webp",
    "titleEn": "Cultural Stage Drama & Music #19",
    "titleTa": "\u0b95\u0bb2\u0bc8 \u0ba8\u0bbf\u0b95\u0bb4\u0bcd\u0bb5\u0bc1\u0b95\u0bb3\u0bcd & \u0bae\u0bc7\u0b9f\u0bc8 \u0ba8\u0bbe\u0b9f\u0b95\u0bae\u0bcd #19",
    "eventGroup": "stage-performances",
    "aspectRatio": "landscape",
    "featured": false
  },
  {
    "id": "stage-performances-20",
    "src": "/gallery/stage-performances/stage-performances-20.webp",
    "thumb": "/gallery/stage-performances/thumbs/stage-performances-20.webp",
    "titleEn": "Cultural Stage Drama & Music #20",
    "titleTa": "\u0b95\u0bb2\u0bc8 \u0ba8\u0bbf\u0b95\u0bb4\u0bcd\u0bb5\u0bc1\u0b95\u0bb3\u0bcd & \u0bae\u0bc7\u0b9f\u0bc8 \u0ba8\u0bbe\u0b9f\u0b95\u0bae\u0bcd #20",
    "eventGroup": "stage-performances",
    "aspectRatio": "landscape",
    "featured": false
  },
  {
    "id": "stage-performances-21",
    "src": "/gallery/stage-performances/stage-performances-21.webp",
    "thumb": "/gallery/stage-performances/thumbs/stage-performances-21.webp",
    "titleEn": "Cultural Stage Drama & Music #21",
    "titleTa": "\u0b95\u0bb2\u0bc8 \u0ba8\u0bbf\u0b95\u0bb4\u0bcd\u0bb5\u0bc1\u0b95\u0bb3\u0bcd & \u0bae\u0bc7\u0b9f\u0bc8 \u0ba8\u0bbe\u0b9f\u0b95\u0bae\u0bcd #21",
    "eventGroup": "stage-performances",
    "aspectRatio": "landscape",
    "featured": false
  },
  {
    "id": "stage-performances-22",
    "src": "/gallery/stage-performances/stage-performances-22.webp",
    "thumb": "/gallery/stage-performances/thumbs/stage-performances-22.webp",
    "titleEn": "Cultural Stage Drama & Music #22",
    "titleTa": "\u0b95\u0bb2\u0bc8 \u0ba8\u0bbf\u0b95\u0bb4\u0bcd\u0bb5\u0bc1\u0b95\u0bb3\u0bcd & \u0bae\u0bc7\u0b9f\u0bc8 \u0ba8\u0bbe\u0b9f\u0b95\u0bae\u0bcd #22",
    "eventGroup": "stage-performances",
    "aspectRatio": "landscape",
    "featured": false
  },
  {
    "id": "stage-performances-23",
    "src": "/gallery/stage-performances/stage-performances-23.webp",
    "thumb": "/gallery/stage-performances/thumbs/stage-performances-23.webp",
    "titleEn": "Cultural Stage Drama & Music #23",
    "titleTa": "\u0b95\u0bb2\u0bc8 \u0ba8\u0bbf\u0b95\u0bb4\u0bcd\u0bb5\u0bc1\u0b95\u0bb3\u0bcd & \u0bae\u0bc7\u0b9f\u0bc8 \u0ba8\u0bbe\u0b9f\u0b95\u0bae\u0bcd #23",
    "eventGroup": "stage-performances",
    "aspectRatio": "landscape",
    "featured": false
  },
  {
    "id": "stage-performances-24",
    "src": "/gallery/stage-performances/stage-performances-24.webp",
    "thumb": "/gallery/stage-performances/thumbs/stage-performances-24.webp",
    "titleEn": "Cultural Stage Drama & Music #24",
    "titleTa": "\u0b95\u0bb2\u0bc8 \u0ba8\u0bbf\u0b95\u0bb4\u0bcd\u0bb5\u0bc1\u0b95\u0bb3\u0bcd & \u0bae\u0bc7\u0b9f\u0bc8 \u0ba8\u0bbe\u0b9f\u0b95\u0bae\u0bcd #24",
    "eventGroup": "stage-performances",
    "aspectRatio": "landscape",
    "featured": false
  },
  {
    "id": "construction-01",
    "src": "/gallery/construction/construction-01.webp",
    "thumb": "/gallery/construction/thumbs/construction-01.webp",
    "titleEn": "Temple Renovation & Construction #01",
    "titleTa": "\u0ba4\u0bbf\u0bb0\u0bc1\u0baa\u0bcd\u0baa\u0ba3\u0bbf & \u0b95\u0bc1\u0bae\u0bcd\u0baa\u0bbe\u0baa\u0bbf\u0bb7\u0bc7\u0b95 \u0b8f\u0bb1\u0bcd\u0baa\u0bbe\u0b9f\u0bc1\u0b95\u0bb3\u0bcd #01",
    "eventGroup": "construction",
    "aspectRatio": "landscape",
    "featured": true
  },
  {
    "id": "construction-02",
    "src": "/gallery/construction/construction-02.webp",
    "thumb": "/gallery/construction/thumbs/construction-02.webp",
    "titleEn": "Temple Renovation & Construction #02",
    "titleTa": "\u0ba4\u0bbf\u0bb0\u0bc1\u0baa\u0bcd\u0baa\u0ba3\u0bbf & \u0b95\u0bc1\u0bae\u0bcd\u0baa\u0bbe\u0baa\u0bbf\u0bb7\u0bc7\u0b95 \u0b8f\u0bb1\u0bcd\u0baa\u0bbe\u0b9f\u0bc1\u0b95\u0bb3\u0bcd #02",
    "eventGroup": "construction",
    "aspectRatio": "landscape",
    "featured": true
  },
  {
    "id": "construction-03",
    "src": "/gallery/construction/construction-03.webp",
    "thumb": "/gallery/construction/thumbs/construction-03.webp",
    "titleEn": "Temple Renovation & Construction #03",
    "titleTa": "\u0ba4\u0bbf\u0bb0\u0bc1\u0baa\u0bcd\u0baa\u0ba3\u0bbf & \u0b95\u0bc1\u0bae\u0bcd\u0baa\u0bbe\u0baa\u0bbf\u0bb7\u0bc7\u0b95 \u0b8f\u0bb1\u0bcd\u0baa\u0bbe\u0b9f\u0bc1\u0b95\u0bb3\u0bcd #03",
    "eventGroup": "construction",
    "aspectRatio": "landscape",
    "featured": false
  },
  {
    "id": "construction-04",
    "src": "/gallery/construction/construction-04.webp",
    "thumb": "/gallery/construction/thumbs/construction-04.webp",
    "titleEn": "Temple Renovation & Construction #04",
    "titleTa": "\u0ba4\u0bbf\u0bb0\u0bc1\u0baa\u0bcd\u0baa\u0ba3\u0bbf & \u0b95\u0bc1\u0bae\u0bcd\u0baa\u0bbe\u0baa\u0bbf\u0bb7\u0bc7\u0b95 \u0b8f\u0bb1\u0bcd\u0baa\u0bbe\u0b9f\u0bc1\u0b95\u0bb3\u0bcd #04",
    "eventGroup": "construction",
    "aspectRatio": "landscape",
    "featured": false
  },
  {
    "id": "construction-05",
    "src": "/gallery/construction/construction-05.webp",
    "thumb": "/gallery/construction/thumbs/construction-05.webp",
    "titleEn": "Temple Renovation & Construction #05",
    "titleTa": "\u0ba4\u0bbf\u0bb0\u0bc1\u0baa\u0bcd\u0baa\u0ba3\u0bbf & \u0b95\u0bc1\u0bae\u0bcd\u0baa\u0bbe\u0baa\u0bbf\u0bb7\u0bc7\u0b95 \u0b8f\u0bb1\u0bcd\u0baa\u0bbe\u0b9f\u0bc1\u0b95\u0bb3\u0bcd #05",
    "eventGroup": "construction",
    "aspectRatio": "landscape",
    "featured": false
  },
  {
    "id": "construction-06",
    "src": "/gallery/construction/construction-06.webp",
    "thumb": "/gallery/construction/thumbs/construction-06.webp",
    "titleEn": "Temple Renovation & Construction #06",
    "titleTa": "\u0ba4\u0bbf\u0bb0\u0bc1\u0baa\u0bcd\u0baa\u0ba3\u0bbf & \u0b95\u0bc1\u0bae\u0bcd\u0baa\u0bbe\u0baa\u0bbf\u0bb7\u0bc7\u0b95 \u0b8f\u0bb1\u0bcd\u0baa\u0bbe\u0b9f\u0bc1\u0b95\u0bb3\u0bcd #06",
    "eventGroup": "construction",
    "aspectRatio": "landscape",
    "featured": false
  },
  {
    "id": "construction-07",
    "src": "/gallery/construction/construction-07.webp",
    "thumb": "/gallery/construction/thumbs/construction-07.webp",
    "titleEn": "Temple Renovation & Construction #07",
    "titleTa": "\u0ba4\u0bbf\u0bb0\u0bc1\u0baa\u0bcd\u0baa\u0ba3\u0bbf & \u0b95\u0bc1\u0bae\u0bcd\u0baa\u0bbe\u0baa\u0bbf\u0bb7\u0bc7\u0b95 \u0b8f\u0bb1\u0bcd\u0baa\u0bbe\u0b9f\u0bc1\u0b95\u0bb3\u0bcd #07",
    "eventGroup": "construction",
    "aspectRatio": "landscape",
    "featured": false
  },
  {
    "id": "construction-08",
    "src": "/gallery/construction/construction-08.webp",
    "thumb": "/gallery/construction/thumbs/construction-08.webp",
    "titleEn": "Temple Renovation & Construction #08",
    "titleTa": "\u0ba4\u0bbf\u0bb0\u0bc1\u0baa\u0bcd\u0baa\u0ba3\u0bbf & \u0b95\u0bc1\u0bae\u0bcd\u0baa\u0bbe\u0baa\u0bbf\u0bb7\u0bc7\u0b95 \u0b8f\u0bb1\u0bcd\u0baa\u0bbe\u0b9f\u0bc1\u0b95\u0bb3\u0bcd #08",
    "eventGroup": "construction",
    "aspectRatio": "landscape",
    "featured": false
  },
  {
    "id": "construction-09",
    "src": "/gallery/construction/construction-09.webp",
    "thumb": "/gallery/construction/thumbs/construction-09.webp",
    "titleEn": "Temple Renovation & Construction #09",
    "titleTa": "\u0ba4\u0bbf\u0bb0\u0bc1\u0baa\u0bcd\u0baa\u0ba3\u0bbf & \u0b95\u0bc1\u0bae\u0bcd\u0baa\u0bbe\u0baa\u0bbf\u0bb7\u0bc7\u0b95 \u0b8f\u0bb1\u0bcd\u0baa\u0bbe\u0b9f\u0bc1\u0b95\u0bb3\u0bcd #09",
    "eventGroup": "construction",
    "aspectRatio": "landscape",
    "featured": false
  },
  {
    "id": "construction-10",
    "src": "/gallery/construction/construction-10.webp",
    "thumb": "/gallery/construction/thumbs/construction-10.webp",
    "titleEn": "Temple Renovation & Construction #10",
    "titleTa": "\u0ba4\u0bbf\u0bb0\u0bc1\u0baa\u0bcd\u0baa\u0ba3\u0bbf & \u0b95\u0bc1\u0bae\u0bcd\u0baa\u0bbe\u0baa\u0bbf\u0bb7\u0bc7\u0b95 \u0b8f\u0bb1\u0bcd\u0baa\u0bbe\u0b9f\u0bc1\u0b95\u0bb3\u0bcd #10",
    "eventGroup": "construction",
    "aspectRatio": "landscape",
    "featured": false
  },
  {
    "id": "construction-11",
    "src": "/gallery/construction/construction-11.webp",
    "thumb": "/gallery/construction/thumbs/construction-11.webp",
    "titleEn": "Temple Renovation & Construction #11",
    "titleTa": "\u0ba4\u0bbf\u0bb0\u0bc1\u0baa\u0bcd\u0baa\u0ba3\u0bbf & \u0b95\u0bc1\u0bae\u0bcd\u0baa\u0bbe\u0baa\u0bbf\u0bb7\u0bc7\u0b95 \u0b8f\u0bb1\u0bcd\u0baa\u0bbe\u0b9f\u0bc1\u0b95\u0bb3\u0bcd #11",
    "eventGroup": "construction",
    "aspectRatio": "landscape",
    "featured": false
  },
  {
    "id": "construction-12",
    "src": "/gallery/construction/construction-12.webp",
    "thumb": "/gallery/construction/thumbs/construction-12.webp",
    "titleEn": "Temple Renovation & Construction #12",
    "titleTa": "\u0ba4\u0bbf\u0bb0\u0bc1\u0baa\u0bcd\u0baa\u0ba3\u0bbf & \u0b95\u0bc1\u0bae\u0bcd\u0baa\u0bbe\u0baa\u0bbf\u0bb7\u0bc7\u0b95 \u0b8f\u0bb1\u0bcd\u0baa\u0bbe\u0b9f\u0bc1\u0b95\u0bb3\u0bcd #12",
    "eventGroup": "construction",
    "aspectRatio": "landscape",
    "featured": false
  },
  {
    "id": "construction-13",
    "src": "/gallery/construction/construction-13.webp",
    "thumb": "/gallery/construction/thumbs/construction-13.webp",
    "titleEn": "Temple Renovation & Construction #13",
    "titleTa": "\u0ba4\u0bbf\u0bb0\u0bc1\u0baa\u0bcd\u0baa\u0ba3\u0bbf & \u0b95\u0bc1\u0bae\u0bcd\u0baa\u0bbe\u0baa\u0bbf\u0bb7\u0bc7\u0b95 \u0b8f\u0bb1\u0bcd\u0baa\u0bbe\u0b9f\u0bc1\u0b95\u0bb3\u0bcd #13",
    "eventGroup": "construction",
    "aspectRatio": "portrait",
    "featured": false
  },
  {
    "id": "construction-14",
    "src": "/gallery/construction/construction-14.webp",
    "thumb": "/gallery/construction/thumbs/construction-14.webp",
    "titleEn": "Temple Renovation & Construction #14",
    "titleTa": "\u0ba4\u0bbf\u0bb0\u0bc1\u0baa\u0bcd\u0baa\u0ba3\u0bbf & \u0b95\u0bc1\u0bae\u0bcd\u0baa\u0bbe\u0baa\u0bbf\u0bb7\u0bc7\u0b95 \u0b8f\u0bb1\u0bcd\u0baa\u0bbe\u0b9f\u0bc1\u0b95\u0bb3\u0bcd #14",
    "eventGroup": "construction",
    "aspectRatio": "portrait",
    "featured": false
  },
  {
    "id": "construction-15",
    "src": "/gallery/construction/construction-15.webp",
    "thumb": "/gallery/construction/thumbs/construction-15.webp",
    "titleEn": "Temple Renovation & Construction #15",
    "titleTa": "\u0ba4\u0bbf\u0bb0\u0bc1\u0baa\u0bcd\u0baa\u0ba3\u0bbf & \u0b95\u0bc1\u0bae\u0bcd\u0baa\u0bbe\u0baa\u0bbf\u0bb7\u0bc7\u0b95 \u0b8f\u0bb1\u0bcd\u0baa\u0bbe\u0b9f\u0bc1\u0b95\u0bb3\u0bcd #15",
    "eventGroup": "construction",
    "aspectRatio": "landscape",
    "featured": false
  },
  {
    "id": "construction-16",
    "src": "/gallery/construction/construction-16.webp",
    "thumb": "/gallery/construction/thumbs/construction-16.webp",
    "titleEn": "Temple Renovation & Construction #16",
    "titleTa": "\u0ba4\u0bbf\u0bb0\u0bc1\u0baa\u0bcd\u0baa\u0ba3\u0bbf & \u0b95\u0bc1\u0bae\u0bcd\u0baa\u0bbe\u0baa\u0bbf\u0bb7\u0bc7\u0b95 \u0b8f\u0bb1\u0bcd\u0baa\u0bbe\u0b9f\u0bc1\u0b95\u0bb3\u0bcd #16",
    "eventGroup": "construction",
    "aspectRatio": "landscape",
    "featured": false
  },
  {
    "id": "construction-17",
    "src": "/gallery/construction/construction-17.webp",
    "thumb": "/gallery/construction/thumbs/construction-17.webp",
    "titleEn": "Temple Renovation & Construction #17",
    "titleTa": "\u0ba4\u0bbf\u0bb0\u0bc1\u0baa\u0bcd\u0baa\u0ba3\u0bbf & \u0b95\u0bc1\u0bae\u0bcd\u0baa\u0bbe\u0baa\u0bbf\u0bb7\u0bc7\u0b95 \u0b8f\u0bb1\u0bcd\u0baa\u0bbe\u0b9f\u0bc1\u0b95\u0bb3\u0bcd #17",
    "eventGroup": "construction",
    "aspectRatio": "landscape",
    "featured": false
  },
  {
    "id": "construction-18",
    "src": "/gallery/construction/construction-18.webp",
    "thumb": "/gallery/construction/thumbs/construction-18.webp",
    "titleEn": "Temple Renovation & Construction #18",
    "titleTa": "\u0ba4\u0bbf\u0bb0\u0bc1\u0baa\u0bcd\u0baa\u0ba3\u0bbf & \u0b95\u0bc1\u0bae\u0bcd\u0baa\u0bbe\u0baa\u0bbf\u0bb7\u0bc7\u0b95 \u0b8f\u0bb1\u0bcd\u0baa\u0bbe\u0b9f\u0bc1\u0b95\u0bb3\u0bcd #18",
    "eventGroup": "construction",
    "aspectRatio": "landscape",
    "featured": false
  },
  {
    "id": "yagasala-poojas-01",
    "src": "/gallery/yagasala-poojas/yagasala-poojas-01.webp",
    "thumb": "/gallery/yagasala-poojas/thumbs/yagasala-poojas-01.webp",
    "titleEn": "Sacred Yagasala Havans & Pujas #01",
    "titleTa": "\u0baf\u0bbe\u0b95\u0b9a\u0bbe\u0bb2\u0bc8 \u0bb5\u0bc7\u0bb3\u0bcd\u0bb5\u0bbf \u0baa\u0bc2\u0b9c\u0bc8\u0b95\u0bb3\u0bcd #01",
    "eventGroup": "yagasala-poojas",
    "aspectRatio": "landscape",
    "featured": true
  },
  {
    "id": "yagasala-poojas-02",
    "src": "/gallery/yagasala-poojas/yagasala-poojas-02.webp",
    "thumb": "/gallery/yagasala-poojas/thumbs/yagasala-poojas-02.webp",
    "titleEn": "Sacred Yagasala Havans & Pujas #02",
    "titleTa": "\u0baf\u0bbe\u0b95\u0b9a\u0bbe\u0bb2\u0bc8 \u0bb5\u0bc7\u0bb3\u0bcd\u0bb5\u0bbf \u0baa\u0bc2\u0b9c\u0bc8\u0b95\u0bb3\u0bcd #02",
    "eventGroup": "yagasala-poojas",
    "aspectRatio": "landscape",
    "featured": true
  },
  {
    "id": "yagasala-poojas-03",
    "src": "/gallery/yagasala-poojas/yagasala-poojas-03.webp",
    "thumb": "/gallery/yagasala-poojas/thumbs/yagasala-poojas-03.webp",
    "titleEn": "Sacred Yagasala Havans & Pujas #03",
    "titleTa": "\u0baf\u0bbe\u0b95\u0b9a\u0bbe\u0bb2\u0bc8 \u0bb5\u0bc7\u0bb3\u0bcd\u0bb5\u0bbf \u0baa\u0bc2\u0b9c\u0bc8\u0b95\u0bb3\u0bcd #03",
    "eventGroup": "yagasala-poojas",
    "aspectRatio": "landscape",
    "featured": false
  },
  {
    "id": "yagasala-poojas-04",
    "src": "/gallery/yagasala-poojas/yagasala-poojas-04.webp",
    "thumb": "/gallery/yagasala-poojas/thumbs/yagasala-poojas-04.webp",
    "titleEn": "Sacred Yagasala Havans & Pujas #04",
    "titleTa": "\u0baf\u0bbe\u0b95\u0b9a\u0bbe\u0bb2\u0bc8 \u0bb5\u0bc7\u0bb3\u0bcd\u0bb5\u0bbf \u0baa\u0bc2\u0b9c\u0bc8\u0b95\u0bb3\u0bcd #04",
    "eventGroup": "yagasala-poojas",
    "aspectRatio": "landscape",
    "featured": false
  },
  {
    "id": "yagasala-poojas-05",
    "src": "/gallery/yagasala-poojas/yagasala-poojas-05.webp",
    "thumb": "/gallery/yagasala-poojas/thumbs/yagasala-poojas-05.webp",
    "titleEn": "Sacred Yagasala Havans & Pujas #05",
    "titleTa": "\u0baf\u0bbe\u0b95\u0b9a\u0bbe\u0bb2\u0bc8 \u0bb5\u0bc7\u0bb3\u0bcd\u0bb5\u0bbf \u0baa\u0bc2\u0b9c\u0bc8\u0b95\u0bb3\u0bcd #05",
    "eventGroup": "yagasala-poojas",
    "aspectRatio": "landscape",
    "featured": false
  },
  {
    "id": "yagasala-poojas-06",
    "src": "/gallery/yagasala-poojas/yagasala-poojas-06.webp",
    "thumb": "/gallery/yagasala-poojas/thumbs/yagasala-poojas-06.webp",
    "titleEn": "Sacred Yagasala Havans & Pujas #06",
    "titleTa": "\u0baf\u0bbe\u0b95\u0b9a\u0bbe\u0bb2\u0bc8 \u0bb5\u0bc7\u0bb3\u0bcd\u0bb5\u0bbf \u0baa\u0bc2\u0b9c\u0bc8\u0b95\u0bb3\u0bcd #06",
    "eventGroup": "yagasala-poojas",
    "aspectRatio": "landscape",
    "featured": false
  },
  {
    "id": "yagasala-poojas-07",
    "src": "/gallery/yagasala-poojas/yagasala-poojas-07.webp",
    "thumb": "/gallery/yagasala-poojas/thumbs/yagasala-poojas-07.webp",
    "titleEn": "Sacred Yagasala Havans & Pujas #07",
    "titleTa": "\u0baf\u0bbe\u0b95\u0b9a\u0bbe\u0bb2\u0bc8 \u0bb5\u0bc7\u0bb3\u0bcd\u0bb5\u0bbf \u0baa\u0bc2\u0b9c\u0bc8\u0b95\u0bb3\u0bcd #07",
    "eventGroup": "yagasala-poojas",
    "aspectRatio": "portrait",
    "featured": false
  },
  {
    "id": "yagasala-poojas-08",
    "src": "/gallery/yagasala-poojas/yagasala-poojas-08.webp",
    "thumb": "/gallery/yagasala-poojas/thumbs/yagasala-poojas-08.webp",
    "titleEn": "Sacred Yagasala Havans & Pujas #08",
    "titleTa": "\u0baf\u0bbe\u0b95\u0b9a\u0bbe\u0bb2\u0bc8 \u0bb5\u0bc7\u0bb3\u0bcd\u0bb5\u0bbf \u0baa\u0bc2\u0b9c\u0bc8\u0b95\u0bb3\u0bcd #08",
    "eventGroup": "yagasala-poojas",
    "aspectRatio": "landscape",
    "featured": false
  },
  {
    "id": "yagasala-poojas-09",
    "src": "/gallery/yagasala-poojas/yagasala-poojas-09.webp",
    "thumb": "/gallery/yagasala-poojas/thumbs/yagasala-poojas-09.webp",
    "titleEn": "Sacred Yagasala Havans & Pujas #09",
    "titleTa": "\u0baf\u0bbe\u0b95\u0b9a\u0bbe\u0bb2\u0bc8 \u0bb5\u0bc7\u0bb3\u0bcd\u0bb5\u0bbf \u0baa\u0bc2\u0b9c\u0bc8\u0b95\u0bb3\u0bcd #09",
    "eventGroup": "yagasala-poojas",
    "aspectRatio": "portrait",
    "featured": false
  },
  {
    "id": "yagasala-poojas-10",
    "src": "/gallery/yagasala-poojas/yagasala-poojas-10.webp",
    "thumb": "/gallery/yagasala-poojas/thumbs/yagasala-poojas-10.webp",
    "titleEn": "Sacred Yagasala Havans & Pujas #10",
    "titleTa": "\u0baf\u0bbe\u0b95\u0b9a\u0bbe\u0bb2\u0bc8 \u0bb5\u0bc7\u0bb3\u0bcd\u0bb5\u0bbf \u0baa\u0bc2\u0b9c\u0bc8\u0b95\u0bb3\u0bcd #10",
    "eventGroup": "yagasala-poojas",
    "aspectRatio": "portrait",
    "featured": false
  },
  {
    "id": "yagasala-poojas-11",
    "src": "/gallery/yagasala-poojas/yagasala-poojas-11.webp",
    "thumb": "/gallery/yagasala-poojas/thumbs/yagasala-poojas-11.webp",
    "titleEn": "Sacred Yagasala Havans & Pujas #11",
    "titleTa": "\u0baf\u0bbe\u0b95\u0b9a\u0bbe\u0bb2\u0bc8 \u0bb5\u0bc7\u0bb3\u0bcd\u0bb5\u0bbf \u0baa\u0bc2\u0b9c\u0bc8\u0b95\u0bb3\u0bcd #11",
    "eventGroup": "yagasala-poojas",
    "aspectRatio": "portrait",
    "featured": false
  },
  {
    "id": "yagasala-poojas-12",
    "src": "/gallery/yagasala-poojas/yagasala-poojas-12.webp",
    "thumb": "/gallery/yagasala-poojas/thumbs/yagasala-poojas-12.webp",
    "titleEn": "Sacred Yagasala Havans & Pujas #12",
    "titleTa": "\u0baf\u0bbe\u0b95\u0b9a\u0bbe\u0bb2\u0bc8 \u0bb5\u0bc7\u0bb3\u0bcd\u0bb5\u0bbf \u0baa\u0bc2\u0b9c\u0bc8\u0b95\u0bb3\u0bcd #12",
    "eventGroup": "yagasala-poojas",
    "aspectRatio": "landscape",
    "featured": false
  },
  {
    "id": "yagasala-poojas-13",
    "src": "/gallery/yagasala-poojas/yagasala-poojas-13.webp",
    "thumb": "/gallery/yagasala-poojas/thumbs/yagasala-poojas-13.webp",
    "titleEn": "Sacred Yagasala Havans & Pujas #13",
    "titleTa": "\u0baf\u0bbe\u0b95\u0b9a\u0bbe\u0bb2\u0bc8 \u0bb5\u0bc7\u0bb3\u0bcd\u0bb5\u0bbf \u0baa\u0bc2\u0b9c\u0bc8\u0b95\u0bb3\u0bcd #13",
    "eventGroup": "yagasala-poojas",
    "aspectRatio": "portrait",
    "featured": false
  },
  {
    "id": "yagasala-poojas-14",
    "src": "/gallery/yagasala-poojas/yagasala-poojas-14.webp",
    "thumb": "/gallery/yagasala-poojas/thumbs/yagasala-poojas-14.webp",
    "titleEn": "Sacred Yagasala Havans & Pujas #14",
    "titleTa": "\u0baf\u0bbe\u0b95\u0b9a\u0bbe\u0bb2\u0bc8 \u0bb5\u0bc7\u0bb3\u0bcd\u0bb5\u0bbf \u0baa\u0bc2\u0b9c\u0bc8\u0b95\u0bb3\u0bcd #14",
    "eventGroup": "yagasala-poojas",
    "aspectRatio": "landscape",
    "featured": false
  },
  {
    "id": "yagasala-poojas-15",
    "src": "/gallery/yagasala-poojas/yagasala-poojas-15.webp",
    "thumb": "/gallery/yagasala-poojas/thumbs/yagasala-poojas-15.webp",
    "titleEn": "Sacred Yagasala Havans & Pujas #15",
    "titleTa": "\u0baf\u0bbe\u0b95\u0b9a\u0bbe\u0bb2\u0bc8 \u0bb5\u0bc7\u0bb3\u0bcd\u0bb5\u0bbf \u0baa\u0bc2\u0b9c\u0bc8\u0b95\u0bb3\u0bcd #15",
    "eventGroup": "yagasala-poojas",
    "aspectRatio": "landscape",
    "featured": false
  },
  {
    "id": "yagasala-poojas-16",
    "src": "/gallery/yagasala-poojas/yagasala-poojas-16.webp",
    "thumb": "/gallery/yagasala-poojas/thumbs/yagasala-poojas-16.webp",
    "titleEn": "Sacred Yagasala Havans & Pujas #16",
    "titleTa": "\u0baf\u0bbe\u0b95\u0b9a\u0bbe\u0bb2\u0bc8 \u0bb5\u0bc7\u0bb3\u0bcd\u0bb5\u0bbf \u0baa\u0bc2\u0b9c\u0bc8\u0b95\u0bb3\u0bcd #16",
    "eventGroup": "yagasala-poojas",
    "aspectRatio": "landscape",
    "featured": false
  },
  {
    "id": "yagasala-poojas-17",
    "src": "/gallery/yagasala-poojas/yagasala-poojas-17.webp",
    "thumb": "/gallery/yagasala-poojas/thumbs/yagasala-poojas-17.webp",
    "titleEn": "Sacred Yagasala Havans & Pujas #17",
    "titleTa": "\u0baf\u0bbe\u0b95\u0b9a\u0bbe\u0bb2\u0bc8 \u0bb5\u0bc7\u0bb3\u0bcd\u0bb5\u0bbf \u0baa\u0bc2\u0b9c\u0bc8\u0b95\u0bb3\u0bcd #17",
    "eventGroup": "yagasala-poojas",
    "aspectRatio": "landscape",
    "featured": false
  },
  {
    "id": "yagasala-poojas-18",
    "src": "/gallery/yagasala-poojas/yagasala-poojas-18.webp",
    "thumb": "/gallery/yagasala-poojas/thumbs/yagasala-poojas-18.webp",
    "titleEn": "Sacred Yagasala Havans & Pujas #18",
    "titleTa": "\u0baf\u0bbe\u0b95\u0b9a\u0bbe\u0bb2\u0bc8 \u0bb5\u0bc7\u0bb3\u0bcd\u0bb5\u0bbf \u0baa\u0bc2\u0b9c\u0bc8\u0b95\u0bb3\u0bcd #18",
    "eventGroup": "yagasala-poojas",
    "aspectRatio": "portrait",
    "featured": false
  },
  {
    "id": "yagasala-poojas-19",
    "src": "/gallery/yagasala-poojas/yagasala-poojas-19.webp",
    "thumb": "/gallery/yagasala-poojas/thumbs/yagasala-poojas-19.webp",
    "titleEn": "Sacred Yagasala Havans & Pujas #19",
    "titleTa": "\u0baf\u0bbe\u0b95\u0b9a\u0bbe\u0bb2\u0bc8 \u0bb5\u0bc7\u0bb3\u0bcd\u0bb5\u0bbf \u0baa\u0bc2\u0b9c\u0bc8\u0b95\u0bb3\u0bcd #19",
    "eventGroup": "yagasala-poojas",
    "aspectRatio": "landscape",
    "featured": false
  },
  {
    "id": "yagasala-poojas-20",
    "src": "/gallery/yagasala-poojas/yagasala-poojas-20.webp",
    "thumb": "/gallery/yagasala-poojas/thumbs/yagasala-poojas-20.webp",
    "titleEn": "Sacred Yagasala Havans & Pujas #20",
    "titleTa": "\u0baf\u0bbe\u0b95\u0b9a\u0bbe\u0bb2\u0bc8 \u0bb5\u0bc7\u0bb3\u0bcd\u0bb5\u0bbf \u0baa\u0bc2\u0b9c\u0bc8\u0b95\u0bb3\u0bcd #20",
    "eventGroup": "yagasala-poojas",
    "aspectRatio": "portrait",
    "featured": false
  },
  {
    "id": "yagasala-poojas-21",
    "src": "/gallery/yagasala-poojas/yagasala-poojas-21.webp",
    "thumb": "/gallery/yagasala-poojas/thumbs/yagasala-poojas-21.webp",
    "titleEn": "Sacred Yagasala Havans & Pujas #21",
    "titleTa": "\u0baf\u0bbe\u0b95\u0b9a\u0bbe\u0bb2\u0bc8 \u0bb5\u0bc7\u0bb3\u0bcd\u0bb5\u0bbf \u0baa\u0bc2\u0b9c\u0bc8\u0b95\u0bb3\u0bcd #21",
    "eventGroup": "yagasala-poojas",
    "aspectRatio": "landscape",
    "featured": false
  },
  {
    "id": "yagasala-poojas-22",
    "src": "/gallery/yagasala-poojas/yagasala-poojas-22.webp",
    "thumb": "/gallery/yagasala-poojas/thumbs/yagasala-poojas-22.webp",
    "titleEn": "Sacred Yagasala Havans & Pujas #22",
    "titleTa": "\u0baf\u0bbe\u0b95\u0b9a\u0bbe\u0bb2\u0bc8 \u0bb5\u0bc7\u0bb3\u0bcd\u0bb5\u0bbf \u0baa\u0bc2\u0b9c\u0bc8\u0b95\u0bb3\u0bcd #22",
    "eventGroup": "yagasala-poojas",
    "aspectRatio": "landscape",
    "featured": false
  },
  {
    "id": "yagasala-poojas-23",
    "src": "/gallery/yagasala-poojas/yagasala-poojas-23.webp",
    "thumb": "/gallery/yagasala-poojas/thumbs/yagasala-poojas-23.webp",
    "titleEn": "Sacred Yagasala Havans & Pujas #23",
    "titleTa": "\u0baf\u0bbe\u0b95\u0b9a\u0bbe\u0bb2\u0bc8 \u0bb5\u0bc7\u0bb3\u0bcd\u0bb5\u0bbf \u0baa\u0bc2\u0b9c\u0bc8\u0b95\u0bb3\u0bcd #23",
    "eventGroup": "yagasala-poojas",
    "aspectRatio": "portrait",
    "featured": false
  },
  {
    "id": "yagasala-poojas-24",
    "src": "/gallery/yagasala-poojas/yagasala-poojas-24.webp",
    "thumb": "/gallery/yagasala-poojas/thumbs/yagasala-poojas-24.webp",
    "titleEn": "Sacred Yagasala Havans & Pujas #24",
    "titleTa": "\u0baf\u0bbe\u0b95\u0b9a\u0bbe\u0bb2\u0bc8 \u0bb5\u0bc7\u0bb3\u0bcd\u0bb5\u0bbf \u0baa\u0bc2\u0b9c\u0bc8\u0b95\u0bb3\u0bcd #24",
    "eventGroup": "yagasala-poojas",
    "aspectRatio": "portrait",
    "featured": false
  },
  {
    "id": "yagasala-poojas-25",
    "src": "/gallery/yagasala-poojas/yagasala-poojas-25.webp",
    "thumb": "/gallery/yagasala-poojas/thumbs/yagasala-poojas-25.webp",
    "titleEn": "Sacred Yagasala Havans & Pujas #25",
    "titleTa": "\u0baf\u0bbe\u0b95\u0b9a\u0bbe\u0bb2\u0bc8 \u0bb5\u0bc7\u0bb3\u0bcd\u0bb5\u0bbf \u0baa\u0bc2\u0b9c\u0bc8\u0b95\u0bb3\u0bcd #25",
    "eventGroup": "yagasala-poojas",
    "aspectRatio": "portrait",
    "featured": false
  },
  {
    "id": "aerial-drone-01",
    "src": "/gallery/aerial-drone/aerial-drone-01.webp",
    "thumb": "/gallery/aerial-drone/thumbs/aerial-drone-01.webp",
    "titleEn": "Aerial & Coastal Drone Views #01",
    "titleTa": "\u0bb5\u0bbe\u0ba9\u0bcd\u0bb5\u0bb4\u0bbf\u0ba4\u0bcd \u0ba4\u0bcb\u0bb1\u0bcd\u0bb1\u0bae\u0bcd & \u0b95\u0b9f\u0bb1\u0bcd\u0b95\u0bb0\u0bc8 #01",
    "eventGroup": "aerial-drone",
    "aspectRatio": "landscape",
    "featured": true
  },
  {
    "id": "aerial-drone-02",
    "src": "/gallery/aerial-drone/aerial-drone-02.webp",
    "thumb": "/gallery/aerial-drone/thumbs/aerial-drone-02.webp",
    "titleEn": "Aerial & Coastal Drone Views #02",
    "titleTa": "\u0bb5\u0bbe\u0ba9\u0bcd\u0bb5\u0bb4\u0bbf\u0ba4\u0bcd \u0ba4\u0bcb\u0bb1\u0bcd\u0bb1\u0bae\u0bcd & \u0b95\u0b9f\u0bb1\u0bcd\u0b95\u0bb0\u0bc8 #02",
    "eventGroup": "aerial-drone",
    "aspectRatio": "landscape",
    "featured": true
  },
  {
    "id": "aerial-drone-03",
    "src": "/gallery/aerial-drone/aerial-drone-03.webp",
    "thumb": "/gallery/aerial-drone/thumbs/aerial-drone-03.webp",
    "titleEn": "Aerial & Coastal Drone Views #03",
    "titleTa": "\u0bb5\u0bbe\u0ba9\u0bcd\u0bb5\u0bb4\u0bbf\u0ba4\u0bcd \u0ba4\u0bcb\u0bb1\u0bcd\u0bb1\u0bae\u0bcd & \u0b95\u0b9f\u0bb1\u0bcd\u0b95\u0bb0\u0bc8 #03",
    "eventGroup": "aerial-drone",
    "aspectRatio": "landscape",
    "featured": false
  },
  {
    "id": "aerial-drone-04",
    "src": "/gallery/aerial-drone/aerial-drone-04.webp",
    "thumb": "/gallery/aerial-drone/thumbs/aerial-drone-04.webp",
    "titleEn": "Aerial & Coastal Drone Views #04",
    "titleTa": "\u0bb5\u0bbe\u0ba9\u0bcd\u0bb5\u0bb4\u0bbf\u0ba4\u0bcd \u0ba4\u0bcb\u0bb1\u0bcd\u0bb1\u0bae\u0bcd & \u0b95\u0b9f\u0bb1\u0bcd\u0b95\u0bb0\u0bc8 #04",
    "eventGroup": "aerial-drone",
    "aspectRatio": "landscape",
    "featured": false
  },
  {
    "id": "aerial-drone-05",
    "src": "/gallery/aerial-drone/aerial-drone-05.webp",
    "thumb": "/gallery/aerial-drone/thumbs/aerial-drone-05.webp",
    "titleEn": "Aerial & Coastal Drone Views #05",
    "titleTa": "\u0bb5\u0bbe\u0ba9\u0bcd\u0bb5\u0bb4\u0bbf\u0ba4\u0bcd \u0ba4\u0bcb\u0bb1\u0bcd\u0bb1\u0bae\u0bcd & \u0b95\u0b9f\u0bb1\u0bcd\u0b95\u0bb0\u0bc8 #05",
    "eventGroup": "aerial-drone",
    "aspectRatio": "landscape",
    "featured": false
  },
  {
    "id": "aerial-drone-06",
    "src": "/gallery/aerial-drone/aerial-drone-06.webp",
    "thumb": "/gallery/aerial-drone/thumbs/aerial-drone-06.webp",
    "titleEn": "Aerial & Coastal Drone Views #06",
    "titleTa": "\u0bb5\u0bbe\u0ba9\u0bcd\u0bb5\u0bb4\u0bbf\u0ba4\u0bcd \u0ba4\u0bcb\u0bb1\u0bcd\u0bb1\u0bae\u0bcd & \u0b95\u0b9f\u0bb1\u0bcd\u0b95\u0bb0\u0bc8 #06",
    "eventGroup": "aerial-drone",
    "aspectRatio": "portrait",
    "featured": false
  },
  {
    "id": "aerial-drone-07",
    "src": "/gallery/aerial-drone/aerial-drone-07.webp",
    "thumb": "/gallery/aerial-drone/thumbs/aerial-drone-07.webp",
    "titleEn": "Aerial & Coastal Drone Views #07",
    "titleTa": "\u0bb5\u0bbe\u0ba9\u0bcd\u0bb5\u0bb4\u0bbf\u0ba4\u0bcd \u0ba4\u0bcb\u0bb1\u0bcd\u0bb1\u0bae\u0bcd & \u0b95\u0b9f\u0bb1\u0bcd\u0b95\u0bb0\u0bc8 #07",
    "eventGroup": "aerial-drone",
    "aspectRatio": "portrait",
    "featured": false
  },
  {
    "id": "aerial-drone-08",
    "src": "/gallery/aerial-drone/aerial-drone-08.webp",
    "thumb": "/gallery/aerial-drone/thumbs/aerial-drone-08.webp",
    "titleEn": "Aerial & Coastal Drone Views #08",
    "titleTa": "\u0bb5\u0bbe\u0ba9\u0bcd\u0bb5\u0bb4\u0bbf\u0ba4\u0bcd \u0ba4\u0bcb\u0bb1\u0bcd\u0bb1\u0bae\u0bcd & \u0b95\u0b9f\u0bb1\u0bcd\u0b95\u0bb0\u0bc8 #08",
    "eventGroup": "aerial-drone",
    "aspectRatio": "portrait",
    "featured": false
  },
  {
    "id": "aerial-drone-09",
    "src": "/gallery/aerial-drone/aerial-drone-09.webp",
    "thumb": "/gallery/aerial-drone/thumbs/aerial-drone-09.webp",
    "titleEn": "Aerial & Coastal Drone Views #09",
    "titleTa": "\u0bb5\u0bbe\u0ba9\u0bcd\u0bb5\u0bb4\u0bbf\u0ba4\u0bcd \u0ba4\u0bcb\u0bb1\u0bcd\u0bb1\u0bae\u0bcd & \u0b95\u0b9f\u0bb1\u0bcd\u0b95\u0bb0\u0bc8 #09",
    "eventGroup": "aerial-drone",
    "aspectRatio": "landscape",
    "featured": false
  },
  {
    "id": "aerial-drone-10",
    "src": "/gallery/aerial-drone/aerial-drone-10.webp",
    "thumb": "/gallery/aerial-drone/thumbs/aerial-drone-10.webp",
    "titleEn": "Aerial & Coastal Drone Views #10",
    "titleTa": "\u0bb5\u0bbe\u0ba9\u0bcd\u0bb5\u0bb4\u0bbf\u0ba4\u0bcd \u0ba4\u0bcb\u0bb1\u0bcd\u0bb1\u0bae\u0bcd & \u0b95\u0b9f\u0bb1\u0bcd\u0b95\u0bb0\u0bc8 #10",
    "eventGroup": "aerial-drone",
    "aspectRatio": "landscape",
    "featured": false
  },
  {
    "id": "aerial-drone-11",
    "src": "/gallery/aerial-drone/aerial-drone-11.webp",
    "thumb": "/gallery/aerial-drone/thumbs/aerial-drone-11.webp",
    "titleEn": "Aerial & Coastal Drone Views #11",
    "titleTa": "\u0bb5\u0bbe\u0ba9\u0bcd\u0bb5\u0bb4\u0bbf\u0ba4\u0bcd \u0ba4\u0bcb\u0bb1\u0bcd\u0bb1\u0bae\u0bcd & \u0b95\u0b9f\u0bb1\u0bcd\u0b95\u0bb0\u0bc8 #11",
    "eventGroup": "aerial-drone",
    "aspectRatio": "portrait",
    "featured": false
  },
  {
    "id": "aerial-drone-12",
    "src": "/gallery/aerial-drone/aerial-drone-12.webp",
    "thumb": "/gallery/aerial-drone/thumbs/aerial-drone-12.webp",
    "titleEn": "Aerial & Coastal Drone Views #12",
    "titleTa": "\u0bb5\u0bbe\u0ba9\u0bcd\u0bb5\u0bb4\u0bbf\u0ba4\u0bcd \u0ba4\u0bcb\u0bb1\u0bcd\u0bb1\u0bae\u0bcd & \u0b95\u0b9f\u0bb1\u0bcd\u0b95\u0bb0\u0bc8 #12",
    "eventGroup": "aerial-drone",
    "aspectRatio": "landscape",
    "featured": false
  },
  {
    "id": "aerial-drone-13",
    "src": "/gallery/aerial-drone/aerial-drone-13.webp",
    "thumb": "/gallery/aerial-drone/thumbs/aerial-drone-13.webp",
    "titleEn": "Aerial & Coastal Drone Views #13",
    "titleTa": "\u0bb5\u0bbe\u0ba9\u0bcd\u0bb5\u0bb4\u0bbf\u0ba4\u0bcd \u0ba4\u0bcb\u0bb1\u0bcd\u0bb1\u0bae\u0bcd & \u0b95\u0b9f\u0bb1\u0bcd\u0b95\u0bb0\u0bc8 #13",
    "eventGroup": "aerial-drone",
    "aspectRatio": "portrait",
    "featured": false
  },
  {
    "id": "aerial-drone-14",
    "src": "/gallery/aerial-drone/aerial-drone-14.webp",
    "thumb": "/gallery/aerial-drone/thumbs/aerial-drone-14.webp",
    "titleEn": "Aerial & Coastal Drone Views #14",
    "titleTa": "\u0bb5\u0bbe\u0ba9\u0bcd\u0bb5\u0bb4\u0bbf\u0ba4\u0bcd \u0ba4\u0bcb\u0bb1\u0bcd\u0bb1\u0bae\u0bcd & \u0b95\u0b9f\u0bb1\u0bcd\u0b95\u0bb0\u0bc8 #14",
    "eventGroup": "aerial-drone",
    "aspectRatio": "portrait",
    "featured": false
  },
  {
    "id": "mulaipaari-01",
    "src": "/gallery/mulaipaari/mulaipaari-01.webp",
    "thumb": "/gallery/mulaipaari/thumbs/mulaipaari-01.webp",
    "titleEn": "Kovil Mulaipaari Auspicious Ritual #01",
    "titleTa": "\u0bae\u0bc1\u0bb3\u0bc8\u0baa\u0bcd\u0baa\u0bbe\u0bb0\u0bbf \u0b87\u0b9f\u0bc1\u0ba4\u0bb2\u0bcd & \u0b86\u0bb0\u0bae\u0bcd\u0baa \u0bb5\u0bbf\u0bb4\u0bbe #01",
    "eventGroup": "mulaipaari",
    "aspectRatio": "landscape",
    "featured": true
  },
  {
    "id": "mulaipaari-02",
    "src": "/gallery/mulaipaari/mulaipaari-02.webp",
    "thumb": "/gallery/mulaipaari/thumbs/mulaipaari-02.webp",
    "titleEn": "Kovil Mulaipaari Auspicious Ritual #02",
    "titleTa": "\u0bae\u0bc1\u0bb3\u0bc8\u0baa\u0bcd\u0baa\u0bbe\u0bb0\u0bbf \u0b87\u0b9f\u0bc1\u0ba4\u0bb2\u0bcd & \u0b86\u0bb0\u0bae\u0bcd\u0baa \u0bb5\u0bbf\u0bb4\u0bbe #02",
    "eventGroup": "mulaipaari",
    "aspectRatio": "landscape",
    "featured": true
  },
  {
    "id": "mulaipaari-03",
    "src": "/gallery/mulaipaari/mulaipaari-03.webp",
    "thumb": "/gallery/mulaipaari/thumbs/mulaipaari-03.webp",
    "titleEn": "Kovil Mulaipaari Auspicious Ritual #03",
    "titleTa": "\u0bae\u0bc1\u0bb3\u0bc8\u0baa\u0bcd\u0baa\u0bbe\u0bb0\u0bbf \u0b87\u0b9f\u0bc1\u0ba4\u0bb2\u0bcd & \u0b86\u0bb0\u0bae\u0bcd\u0baa \u0bb5\u0bbf\u0bb4\u0bbe #03",
    "eventGroup": "mulaipaari",
    "aspectRatio": "landscape",
    "featured": false
  },
  {
    "id": "mulaipaari-04",
    "src": "/gallery/mulaipaari/mulaipaari-04.webp",
    "thumb": "/gallery/mulaipaari/thumbs/mulaipaari-04.webp",
    "titleEn": "Kovil Mulaipaari Auspicious Ritual #04",
    "titleTa": "\u0bae\u0bc1\u0bb3\u0bc8\u0baa\u0bcd\u0baa\u0bbe\u0bb0\u0bbf \u0b87\u0b9f\u0bc1\u0ba4\u0bb2\u0bcd & \u0b86\u0bb0\u0bae\u0bcd\u0baa \u0bb5\u0bbf\u0bb4\u0bbe #04",
    "eventGroup": "mulaipaari",
    "aspectRatio": "landscape",
    "featured": false
  },
  {
    "id": "mulaipaari-05",
    "src": "/gallery/mulaipaari/mulaipaari-05.webp",
    "thumb": "/gallery/mulaipaari/thumbs/mulaipaari-05.webp",
    "titleEn": "Kovil Mulaipaari Auspicious Ritual #05",
    "titleTa": "\u0bae\u0bc1\u0bb3\u0bc8\u0baa\u0bcd\u0baa\u0bbe\u0bb0\u0bbf \u0b87\u0b9f\u0bc1\u0ba4\u0bb2\u0bcd & \u0b86\u0bb0\u0bae\u0bcd\u0baa \u0bb5\u0bbf\u0bb4\u0bbe #05",
    "eventGroup": "mulaipaari",
    "aspectRatio": "landscape",
    "featured": false
  },
  {
    "id": "mulaipaari-06",
    "src": "/gallery/mulaipaari/mulaipaari-06.webp",
    "thumb": "/gallery/mulaipaari/thumbs/mulaipaari-06.webp",
    "titleEn": "Kovil Mulaipaari Auspicious Ritual #06",
    "titleTa": "\u0bae\u0bc1\u0bb3\u0bc8\u0baa\u0bcd\u0baa\u0bbe\u0bb0\u0bbf \u0b87\u0b9f\u0bc1\u0ba4\u0bb2\u0bcd & \u0b86\u0bb0\u0bae\u0bcd\u0baa \u0bb5\u0bbf\u0bb4\u0bbe #06",
    "eventGroup": "mulaipaari",
    "aspectRatio": "landscape",
    "featured": false
  },
  {
    "id": "mulaipaari-07",
    "src": "/gallery/mulaipaari/mulaipaari-07.webp",
    "thumb": "/gallery/mulaipaari/thumbs/mulaipaari-07.webp",
    "titleEn": "Kovil Mulaipaari Auspicious Ritual #07",
    "titleTa": "\u0bae\u0bc1\u0bb3\u0bc8\u0baa\u0bcd\u0baa\u0bbe\u0bb0\u0bbf \u0b87\u0b9f\u0bc1\u0ba4\u0bb2\u0bcd & \u0b86\u0bb0\u0bae\u0bcd\u0baa \u0bb5\u0bbf\u0bb4\u0bbe #07",
    "eventGroup": "mulaipaari",
    "aspectRatio": "landscape",
    "featured": false
  },
  {
    "id": "mulaipaari-08",
    "src": "/gallery/mulaipaari/mulaipaari-08.webp",
    "thumb": "/gallery/mulaipaari/thumbs/mulaipaari-08.webp",
    "titleEn": "Kovil Mulaipaari Auspicious Ritual #08",
    "titleTa": "\u0bae\u0bc1\u0bb3\u0bc8\u0baa\u0bcd\u0baa\u0bbe\u0bb0\u0bbf \u0b87\u0b9f\u0bc1\u0ba4\u0bb2\u0bcd & \u0b86\u0bb0\u0bae\u0bcd\u0baa \u0bb5\u0bbf\u0bb4\u0bbe #08",
    "eventGroup": "mulaipaari",
    "aspectRatio": "landscape",
    "featured": false
  },
  {
    "id": "mulaipaari-09",
    "src": "/gallery/mulaipaari/mulaipaari-09.webp",
    "thumb": "/gallery/mulaipaari/thumbs/mulaipaari-09.webp",
    "titleEn": "Kovil Mulaipaari Auspicious Ritual #09",
    "titleTa": "\u0bae\u0bc1\u0bb3\u0bc8\u0baa\u0bcd\u0baa\u0bbe\u0bb0\u0bbf \u0b87\u0b9f\u0bc1\u0ba4\u0bb2\u0bcd & \u0b86\u0bb0\u0bae\u0bcd\u0baa \u0bb5\u0bbf\u0bb4\u0bbe #09",
    "eventGroup": "mulaipaari",
    "aspectRatio": "landscape",
    "featured": false
  },
  {
    "id": "mulaipaari-10",
    "src": "/gallery/mulaipaari/mulaipaari-10.webp",
    "thumb": "/gallery/mulaipaari/thumbs/mulaipaari-10.webp",
    "titleEn": "Kovil Mulaipaari Auspicious Ritual #10",
    "titleTa": "\u0bae\u0bc1\u0bb3\u0bc8\u0baa\u0bcd\u0baa\u0bbe\u0bb0\u0bbf \u0b87\u0b9f\u0bc1\u0ba4\u0bb2\u0bcd & \u0b86\u0bb0\u0bae\u0bcd\u0baa \u0bb5\u0bbf\u0bb4\u0bbe #10",
    "eventGroup": "mulaipaari",
    "aspectRatio": "landscape",
    "featured": false
  },
  {
    "id": "mulaipaari-11",
    "src": "/gallery/mulaipaari/mulaipaari-11.webp",
    "thumb": "/gallery/mulaipaari/thumbs/mulaipaari-11.webp",
    "titleEn": "Kovil Mulaipaari Auspicious Ritual #11",
    "titleTa": "\u0bae\u0bc1\u0bb3\u0bc8\u0baa\u0bcd\u0baa\u0bbe\u0bb0\u0bbf \u0b87\u0b9f\u0bc1\u0ba4\u0bb2\u0bcd & \u0b86\u0bb0\u0bae\u0bcd\u0baa \u0bb5\u0bbf\u0bb4\u0bbe #11",
    "eventGroup": "mulaipaari",
    "aspectRatio": "landscape",
    "featured": false
  },
  {
    "id": "mulaipaari-12",
    "src": "/gallery/mulaipaari/mulaipaari-12.webp",
    "thumb": "/gallery/mulaipaari/thumbs/mulaipaari-12.webp",
    "titleEn": "Kovil Mulaipaari Auspicious Ritual #12",
    "titleTa": "\u0bae\u0bc1\u0bb3\u0bc8\u0baa\u0bcd\u0baa\u0bbe\u0bb0\u0bbf \u0b87\u0b9f\u0bc1\u0ba4\u0bb2\u0bcd & \u0b86\u0bb0\u0bae\u0bcd\u0baa \u0bb5\u0bbf\u0bb4\u0bbe #12",
    "eventGroup": "mulaipaari",
    "aspectRatio": "landscape",
    "featured": false
  },
  {
    "id": "ancient-heritage-01",
    "src": "/gallery/ancient-heritage/ancient-heritage-01.webp",
    "thumb": "/gallery/ancient-heritage/thumbs/ancient-heritage-01.webp",
    "titleEn": "Revered Swamiji of Manniththalai Sivan Kovil",
    "titleTa": "\u0bae\u0ba3\u0bcd\u0ba3\u0bbf\u0ba4\u0bcd\u0ba4\u0bb2\u0bc8 \u0b9a\u0bbf\u0bb5\u0ba9\u0bcd \u0b95\u0bcb\u0bb5\u0bbf\u0bb2\u0bcd \u0b9a\u0bbf\u0bb5\u0bb8\u0bcd\u0bb0\u0bc0 \u0b9a\u0bc1\u0bb5\u0bbe\u0bae\u0bbf\u0b95\u0bb3\u0bcd",
    "eventGroup": "ancient-heritage",
    "aspectRatio": "portrait",
    "featured": true
  },
  {
    "id": "ancient-heritage-02",
    "src": "/gallery/ancient-heritage/ancient-heritage-02.webp",
    "thumb": "/gallery/ancient-heritage/thumbs/ancient-heritage-02.webp",
    "titleEn": "Manniththalai Sivan Kovil Head Priests",
    "titleTa": "\u0ba4\u0bb2\u0bc8\u0bae\u0bc8\u0b9a\u0bcd \u0b9a\u0bbf\u0bb5\u0bbe\u0b9a\u0bcd\u0b9a\u0bbe\u0bb0\u0bbf\u0baf\u0bbe\u0bb0\u0bcd\u0b95\u0bb3\u0bcd",
    "eventGroup": "ancient-heritage",
    "aspectRatio": "portrait",
    "featured": true
  },
  {
    "id": "ancient-heritage-03",
    "src": "/gallery/ancient-heritage/ancient-heritage-03.webp",
    "thumb": "/gallery/ancient-heritage/thumbs/ancient-heritage-03.webp",
    "titleEn": "Ancient Ruins under Protective Shelter (2015)",
    "titleTa": "\u0baa\u0bbe\u0ba4\u0bc1\u0b95\u0bbe\u0b95\u0bcd\u0b95\u0baa\u0bcd\u0baa\u0b9f\u0bcd\u0b9f \u0baa\u0ba3\u0bcd\u0b9f\u0bc8\u0baf \u0b95\u0bcb\u0bb5\u0bbf\u0bb2\u0bcd \u0b87\u0b9f\u0bbf\u0baa\u0bbe\u0b9f\u0bc1\u0b95\u0bb3\u0bcd (2015)",
    "eventGroup": "ancient-heritage",
    "aspectRatio": "landscape",
    "featured": false
  },
  {
    "id": "ancient-heritage-04",
    "src": "/gallery/ancient-heritage/ancient-heritage-04.webp",
    "thumb": "/gallery/ancient-heritage/thumbs/ancient-heritage-04.webp",
    "titleEn": "Sacred Stone Altar Ruins",
    "titleTa": "\u0baa\u0ba3\u0bcd\u0b9f\u0bc8\u0baf \u0b95\u0bb2\u0bcd \u0baa\u0bc0\u0b9f \u0b87\u0b9f\u0bbf\u0baa\u0bbe\u0b9f\u0bc1\u0b95\u0bb3\u0bcd",
    "eventGroup": "ancient-heritage",
    "aspectRatio": "portrait",
    "featured": false
  },
  {
    "id": "ancient-heritage-05",
    "src": "/gallery/ancient-heritage/ancient-heritage-05.webp",
    "thumb": "/gallery/ancient-heritage/thumbs/ancient-heritage-05.webp",
    "titleEn": "Archaeological Site View",
    "titleTa": "\u0ba4\u0bca\u0bb2\u0bcd\u0baa\u0bca\u0bb0\u0bc1\u0bb3\u0bcd \u0b86\u0baf\u0bcd\u0bb5\u0bc1 \u0ba8\u0bbf\u0bb2\u0baa\u0bcd\u0baa\u0bb0\u0baa\u0bcd\u0baa\u0bc1",
    "eventGroup": "ancient-heritage",
    "aspectRatio": "landscape",
    "featured": false
  },
  {
    "id": "ancient-heritage-06",
    "src": "/gallery/ancient-heritage/ancient-heritage-06.webp",
    "thumb": "/gallery/ancient-heritage/thumbs/ancient-heritage-06.webp",
    "titleEn": "Centuries-old Sanctum Foundation",
    "titleTa": "\u0ba8\u0bc2\u0bb1\u0bcd\u0bb1\u0bbe\u0ba3\u0bcd\u0b9f\u0bc1\u0b95\u0bb3\u0bcd \u0baa\u0bb4\u0bae\u0bc8\u0baf\u0bbe\u0ba9 \u0b9a\u0ba9\u0bcd\u0ba9\u0ba4\u0bbf \u0b85\u0bb8\u0bcd\u0ba4\u0bbf\u0bb5\u0bbe\u0bb0\u0bae\u0bcd",
    "eventGroup": "ancient-heritage",
    "aspectRatio": "portrait",
    "featured": false
  },
  {
    "id": "ancient-heritage-07",
    "src": "/gallery/ancient-heritage/ancient-heritage-07.webp",
    "thumb": "/gallery/ancient-heritage/thumbs/ancient-heritage-07.webp",
    "titleEn": "Granite Brickwork Structure",
    "titleTa": "\u0baa\u0ba3\u0bcd\u0b9f\u0bc8\u0baf \u0b95\u0bb0\u0bc1\u0b99\u0bcd\u0b95\u0bb2\u0bcd \u0bb5\u0b9f\u0bbf\u0bb5\u0bae\u0bc8\u0baa\u0bcd\u0baa\u0bc1",
    "eventGroup": "ancient-heritage",
    "aspectRatio": "portrait",
    "featured": false
  },
  {
    "id": "ancient-heritage-08",
    "src": "/gallery/ancient-heritage/ancient-heritage-08.webp",
    "thumb": "/gallery/ancient-heritage/thumbs/ancient-heritage-08.webp",
    "titleEn": "Archaeological Remains (Declared 2015)",
    "titleTa": "\u0baa\u0bbe\u0ba4\u0bc1\u0b95\u0bbe\u0b95\u0bcd\u0b95\u0baa\u0bcd\u0baa\u0b9f\u0bcd\u0b9f \u0ba4\u0bca\u0bb2\u0bcd\u0baa\u0bca\u0bb0\u0bc1\u0bb3\u0bcd \u0b9a\u0bbf\u0ba9\u0bcd\u0ba9\u0bae\u0bcd (2015)",
    "eventGroup": "ancient-heritage",
    "aspectRatio": "portrait",
    "featured": false
  }
];
