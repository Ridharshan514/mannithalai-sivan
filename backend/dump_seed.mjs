import fs from 'fs';
import { translations } from '../src/data/translations.ts';
import { EVENT_GROUPS, ALL_CURATED_PHOTOS } from '../src/data/galleryData.ts';

fs.writeFileSync('backend/seed_translations.json', JSON.stringify(translations, null, 2), 'utf-8');
fs.writeFileSync('backend/seed_gallery.json', JSON.stringify({ albums: EVENT_GROUPS, photos: ALL_CURATED_PHOTOS }, null, 2), 'utf-8');

console.log('Successfully written seed_translations.json and seed_gallery.json in UTF-8!');
