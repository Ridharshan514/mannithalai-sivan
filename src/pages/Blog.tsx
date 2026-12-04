import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Layout from '@/components/Layout';
import SacredDivider from '@/components/SacredDivider';
import { useLanguage, useSiteData } from '@/contexts/LanguageContext';
import { ExternalLink, Youtube, Newspaper, Calendar, User, Clock, Play, ChevronDown, ChevronUp } from 'lucide-react';
import { useSEO, SEO_PAGES } from '@/hooks/useSEO';
import heroImg from '@/assets/hero-temple.jpg';

// ─────────────────────────────────────────
// DATA — Articles about Manniththalai Kovil (REAL verified URLs)
// ─────────────────────────────────────────
const articles = [
  {
    id: 1,
    titleEn: 'Manniththalai Shiva Kovil — Amazing Lanka',
    titleTa: 'மண்ணித்தலை சிவன் கோவில் — அமேஸிங் லங்கா',
    sourceEn: 'Amazing Lanka',
    sourceTa: 'அமேஸிங் லங்கா',
    date: '2020-10-25',
    authorEn: 'Amazing Lanka Editorial',
    authorTa: 'அமேஸிங் லங்கா ஆசிரியர்',
    excerptEn: 'Ruins of old Shiva kovil can be found 12 km along the sandy road on the Jaffna sand bar. Remains of this kovil are now being protected by a building covering the structure. Declared a protected archaeological monument on 12 June 2015.',
    excerptTa: 'யாழ்ப்பாண மண்டைத்தீவின் 22 கி.மீ நீளமான மணல் பாதையில் 12 கி.மீ தொலைவில் இந்த பழங்கால சிவன் கோவிலின் இடிபாடுகள் காணப்படுகின்றன. 2015 ஜூன் 12 அன்று பாதுகாக்கப்பட்ட தொல்லியல் நினைவுச்சின்னமாக அறிவிக்கப்பட்டது.',
    url: 'https://amazinglanka.com/wp/manniththalai-shiva-kovil/',
    category: 'archaeology',
    readTimeMin: 5,
    isHighlight: true,
  },
  {
    id: 2,
    titleEn: 'மண்ணித்தலை சிவன் ஆலயம் — Noolaham Wiki',
    titleTa: 'நிறுவனம்:கிளி / மண்ணித்தலை சிவன் ஆலயம் — நூலகம்',
    sourceEn: 'Noolaham.org (Tamil Wiki)',
    sourceTa: 'நூலகம்.org (தமிழ் விக்கி)',
    date: '2018-03-15',
    authorEn: 'Noolaham Contributors',
    authorTa: 'நூலகம் பங்களிப்பாளர்கள்',
    excerptEn: 'The Manniththalai Sivan Kovil wiki page on Noolaham — a Tamil knowledge archive documenting the historical and archaeological details of this ancient Shaiva shrine in Pooneryn.',
    excerptTa: 'மண்ணித்தலை சிவன் கோவிலின் தமிழ் விக்கி பக்கம் — இந்த பண்டைய சைவ ஆலயத்தின் வரலாற்று மற்றும் தொல்லியல் விவரங்களை ஆவணப்படுத்தும் தமிழ் அறிவு காப்பகம்.',
    url: 'https://noolaham.org/wiki/index.php/%E0%AE%A8%E0%AE%BF%E0%AE%B1%E0%AF%81%E0%AE%B5%E0%AE%A9%E0%AE%AE%E0%AF%8D:%E0%AE%95%E0%AE%BF%E0%AE%B3%E0%AE%BF/_%E0%AE%AE%E0%AE%A3%E0%AF%8D%E0%AE%A3%E0%AE%BF%E0%AE%A4%E0%AF%8D%E0%AE%A4%E0%AE%B2%E0%AF%88_%E0%AE%9A%E0%AE%BF%E0%AE%B5%E0%AE%A9%E0%AF%8D_%E0%AE%86%E0%AE%B2%E0%AE%AF%E0%AE%AE%E0%AF%8D',
    category: 'history',
    readTimeMin: 6,
    isHighlight: false,
  },
  {
    id: 3,
    titleEn: 'மண்ணித்தலை சிவன் கோவில் — Global Tamil News',
    titleTa: 'மண்ணித்தலை சிவன் கோவில் செய்தி — குளோபல் தமிழ் நியூஸ்',
    sourceEn: 'Global Tamil News',
    sourceTa: 'குளோபல் தமிழ் நியூஸ்',
    date: '2018-05-20',
    authorEn: 'Global Tamil News Correspondent',
    authorTa: 'குளோபல் தமிழ் நியூஸ் நிருபர்',
    excerptEn: 'Global Tamil News coverage of the Manniththalai Sivan Kovil — reporting on the heritage preservation efforts and the significance of this ancient archaeological site in Pooneryn, Kilinochchi.',
    excerptTa: 'மண்ணித்தலை சிவன் கோவில் பற்றிய குளோபல் தமிழ் நியூஸ் செய்தி — பூநகரி, கிளிநொச்சியில் அமைந்த இந்த தொன்மையான தொல்லியல் இடத்தின் பாரம்பரிய பாதுகாப்பு முயற்சிகள்.',
    url: 'https://globaltamilnews.net/2018/75976/',
    category: 'news',
    readTimeMin: 4,
    isHighlight: false,
  },
  {
    id: 4,
    titleEn: 'Manniththalai Sivan Kovil — Virakesari',
    titleTa: 'மண்ணித்தலை சிவன் கோவில் — வீரகேசரி',
    sourceEn: 'Virakesari',
    sourceTa: 'வீரகேசரி',
    date: '2017-08-10',
    authorEn: 'Virakesari Correspondent',
    authorTa: 'வீரகேசரி நிருபர்',
    excerptEn: 'Virakesari report on the ancient Manniththalai Sivan Kovil — covering the archaeological discovery by Prof. Pushparatnam, the coral-stone architecture and the temple\'s protected monument status.',
    excerptTa: 'மண்ணித்தலை சிவன் கோவில் பற்றிய வீரகேசரி செய்தி — பேரா. புஸ்பரட்ணத்தின் தொல்லியல் கண்டுபிடிப்பு, கோறைக்கல் கட்டடக்கலை மற்றும் கோவிலின் பாதுகாக்கப்பட்ட நினைவுச்சின்ன அந்தஸ்து.',
    url: 'https://www.virakesari.lk/article/32731',
    category: 'history',
    readTimeMin: 7,
    isHighlight: false,
  },
  {
    id: 5,
    titleEn: 'Manniththalai Siva Temple — Lanka Pradeepa',
    titleTa: 'மண்ணித்தலை சிவன் கோவில் — லங்கா பிரதீபா',
    sourceEn: 'Lanka Pradeepa',
    sourceTa: 'லங்கா பிரதீபா',
    date: '2022-04-13',
    authorEn: 'Lanka Pradeepa Correspondent',
    authorTa: 'லங்கா பிரதீபா நிருபர்',
    excerptEn: 'The ruined Manniththalai Siva Temple near Pooneryn is believed to have been built about 300 years ago. Built with sea coral stones, clay bricks and lime mortar, it reflects Tevakostam, Karnakkutu and Chola-era art traditions.',
    excerptTa: 'பூநகரி அருகே மண்ணித்தலை கிராமத்தில் அமைந்துள்ள இந்த சிவன் கோவில் சுமார் 300 ஆண்டுகளுக்கு முன்பு கட்டப்பட்டதாகக் கருதப்படுகிறது. கோறைக்கல், செங்கற்கள் மற்றும் சுண்ணாம்பு ஆகியவற்றால் கட்டப்பட்டு சோழர் கால கட்டடக்கலையை பிரதிபலிக்கிறது.',
    url: 'https://www.lankapradeepa.com/2022/04/manniththalai-siva-temple.html',
    category: 'architecture',
    readTimeMin: 6,
    isHighlight: false,
  },
];

// ─────────────────────────────────────────
// DATA — YouTube Videos (REAL direct video IDs provided by site owner)
// ─────────────────────────────────────────
const videos = [
  {
    id: 'v1',
    titleEn: 'Manniththalai Sivan Kovil — Video 1',
    titleTa: 'மண்ணித்தலை சிவன் கோவில் காணொளி 1',
    channelEn: 'YouTube',
    channelTa: 'யூட்யூப்',
    descEn: 'Watch this video about Manniththalai Sivan Kovil — the ancient coral-stone Shaiva temple and protected archaeological monument of Pooneryn, Sri Lanka.',
    descTa: 'மண்ணித்தலை சிவன் கோவில் பற்றிய காணொளி — பூநகரி, இலங்கையின் பண்டைய கோறைக்கல் சைவ ஆலயம் மற்றும் பாதுகாக்கப்பட்ட தொல்லியல் நினைவுச்சின்னம்.',
    youtubeId: '1HfHdPixfAk',
    category: 'documentary',
    date: '2024-01-01',
  },
  {
    id: 'v2',
    titleEn: 'Manniththalai Sivan Kovil — Video 2',
    titleTa: 'மண்ணித்தலை சிவன் கோவில் காணொளி 2',
    channelEn: 'YouTube',
    channelTa: 'யூட்யூப்',
    descEn: 'Watch this video about Manniththalai Sivan Kovil — the ancient coral-stone Shaiva temple and protected archaeological monument of Pooneryn, Sri Lanka.',
    descTa: 'மண்ணித்தலை சிவன் கோவில் பற்றிய காணொளி — பூநகரி, இலங்கையின் பண்டைய கோறைக்கல் சைவ ஆலயம் மற்றும் பாதுகாக்கப்பட்ட தொல்லியல் நினைவுச்சின்னம்.',
    youtubeId: 'GuIlvkqvqkA',
    category: 'travel',
    date: '2024-01-01',
  },
  {
    id: 'v3',
    titleEn: 'Manniththalai Sivan Kovil — Video 3',
    titleTa: 'மண்ணித்தலை சிவன் கோவில் காணொளி 3',
    channelEn: 'YouTube',
    channelTa: 'யூட்யூப்',
    descEn: 'Watch this video about Manniththalai Sivan Kovil — the ancient coral-stone Shaiva temple and protected archaeological monument of Pooneryn, Sri Lanka.',
    descTa: 'மண்ணித்தலை சிவன் கோவில் பற்றிய காணொளி — பூநகரி, இலங்கையின் பண்டைய கோறைக்கல் சைவ ஆலயம் மற்றும் பாதுகாக்கப்பட்ட தொல்லியல் நினைவுச்சின்னம்.',
    youtubeId: 'BwQ8pTJ7pqk',
    category: 'ceremony',
    date: '2024-01-01',
  },
  {
    id: 'v4',
    titleEn: 'Manniththalai Sivan Kovil — Video 4',
    titleTa: 'மண்ணித்தலை சிவன் கோவில் காணொளி 4',
    channelEn: 'YouTube',
    channelTa: 'யூட்யூப்',
    descEn: 'Watch this video about Manniththalai Sivan Kovil — the ancient coral-stone Shaiva temple and protected archaeological monument of Pooneryn, Sri Lanka.',
    descTa: 'மண்ணித்தலை சிவன் கோவில் பற்றிய காணொளி — பூநகரி, இலங்கையின் பண்டைய கோறைக்கல் சைவ ஆலயம் மற்றும் பாதுகாக்கப்பட்ட தொல்லியல் நினைவுச்சின்னம்.',
    youtubeId: 'VS4PIgmkppo',
    category: 'documentary',
    date: '2024-01-01',
  },
  {
    id: 'v5',
    titleEn: 'Manniththalai Sivan Kovil — Video 5',
    titleTa: 'மண்ணித்தலை சிவன் கோவில் காணொளி 5',
    channelEn: 'YouTube',
    channelTa: 'யூட்யூப்',
    descEn: 'Watch this video about Manniththalai Sivan Kovil — the ancient coral-stone Shaiva temple and protected archaeological monument of Pooneryn, Sri Lanka.',
    descTa: 'மண்ணித்தலை சிவன் கோவில் பற்றிய காணொளி — பூநகரி, இலங்கையின் பண்டைய கோறைக்கல் சைவ ஆலயம் மற்றும் பாதுகாக்கப்பட்ட தொல்லியல் நினைவுச்சின்னம்.',
    youtubeId: 'K27bzU27lsc',
    category: 'travel',
    date: '2024-01-01',
  },
  {
    id: 'v6',
    titleEn: 'Manniththalai Sivan Kovil — Video 6',
    titleTa: 'மண்ணித்தலை சிவன் கோவில் காணொளி 6',
    channelEn: 'YouTube',
    channelTa: 'யூட்யூப்',
    descEn: 'Watch this video about Manniththalai Sivan Kovil — the ancient coral-stone Shaiva temple and protected archaeological monument of Pooneryn, Sri Lanka.',
    descTa: 'மண்ணித்தலை சிவன் கோவில் பற்றிய காணொளி — பூநகரி, இலங்கையின் பண்டைய கோறைக்கல் சைவ ஆலயம் மற்றும் பாதுகாக்கப்பட்ட தொல்லியல் நினைவுச்சின்னம்.',
    youtubeId: 'ZYtFWKyT8_I',
    category: 'ceremony',
    date: '2024-01-01',
  },
  {
    id: 'v7',
    titleEn: 'Manniththalai Sivan Kovil — Video 7',
    titleTa: 'மண்ணித்தலை சிவன் கோவில் காணொளி 7',
    channelEn: 'YouTube',
    channelTa: 'யூட்யூப்',
    descEn: 'Watch this video about Manniththalai Sivan Kovil — the ancient coral-stone Shaiva temple and protected archaeological monument of Pooneryn, Sri Lanka.',
    descTa: 'மண்ணித்தலை சிவன் கோவில் பற்றிய காணொளி — பூநகரி, இலங்கையின் பண்டைய கோறைக்கல் சைவ ஆலயம் மற்றும் பாதுகாக்கப்பட்ட தொல்லியல் நினைவுச்சின்னம்.',
    youtubeId: 'YdXg1Z2YF2c',
    category: 'documentary',
    date: '2024-01-01',
  },
];

const categories = [
  { id: 'all', labelEn: 'All', labelTa: 'அனைத்தும்' },
  { id: 'documentary', labelEn: 'Documentary', labelTa: 'ஆவணப்படம்' },
  { id: 'ceremony', labelEn: 'Ceremony', labelTa: 'விழா' },
  { id: 'travel', labelEn: 'Travel', labelTa: 'பயணம்' },
];

const articleCategories = [
  { id: 'all', labelEn: 'All Articles', labelTa: 'அனைத்து கட்டுரைகளும்' },
  { id: 'archaeology', labelEn: 'Archaeology', labelTa: 'தொல்லியல்' },
  { id: 'history', labelEn: 'History', labelTa: 'வரலாறு' },
  { id: 'architecture', labelEn: 'Architecture', labelTa: 'கட்டடக்கலை' },
  { id: 'news', labelEn: 'News', labelTa: 'செய்திகள்' },
  { id: 'travel', labelEn: 'Travel', labelTa: 'பயணம்' },
];

const categoryColor: Record<string, string> = {
  archaeology: 'bg-amber-900/30 text-amber-300 border-amber-700/30',
  history: 'bg-purple-900/30 text-purple-300 border-purple-700/30',
  architecture: 'bg-blue-900/30 text-blue-300 border-blue-700/30',
  news: 'bg-green-900/30 text-green-300 border-green-700/30',
  travel: 'bg-teal-900/30 text-teal-300 border-teal-700/30',
  documentary: 'bg-red-900/30 text-red-300 border-red-700/30',
  ceremony: 'bg-pink-900/30 text-pink-300 border-pink-700/30',
};

// ─────────────────────────────────────────
// ArticleCard Component
// ─────────────────────────────────────────
const ArticleCard = ({ article, language, index }: {
  article: typeof articles[0];
  language: string;
  index: number;
}) => {
  const [expanded, setExpanded] = useState(false);
  const title = language === 'ta' ? article.titleTa : article.titleEn;
  const excerpt = language === 'ta' ? article.excerptTa : article.excerptEn;
  const source = language === 'ta' ? article.sourceTa : article.sourceEn;
  const author = language === 'ta' ? article.authorTa : article.authorEn;

  const formattedDate = new Date(article.date).toLocaleDateString(
    language === 'ta' ? 'ta-IN' : 'en-GB',
    { year: 'numeric', month: 'long', day: 'numeric' }
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      className={`group relative rounded-2xl border transition-all duration-300 overflow-hidden ${
        article.isHighlight
          ? 'border-gold/40 bg-gradient-to-br from-gold/5 via-card/60 to-card/40 shadow-[0_0_30px_rgba(212,175,55,0.08)]'
          : 'border-gold/10 bg-card/40 hover:border-gold/30 hover:shadow-lg'
      }`}
    >
      {article.isHighlight && (
        <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-gold to-transparent" />
      )}

      <div className="p-5 sm:p-7">
        {/* Top Meta */}
        <div className="flex flex-wrap items-center gap-2 mb-4">
          <span className={`text-[10px] font-sanskrit uppercase tracking-widest px-2.5 py-1 rounded-full border ${categoryColor[article.category] ?? 'bg-gold/10 text-gold border-gold/20'}`}>
            {article.category}
          </span>
          {article.isHighlight && (
            <span className="text-[10px] font-bold font-sanskrit uppercase tracking-widest px-2.5 py-1 rounded-full bg-gold text-cosmic border border-gold">
              ★ Featured
            </span>
          )}
        </div>

        <h3 className="font-sacred text-base sm:text-lg md:text-xl font-bold text-foreground mb-3 leading-snug group-hover:text-gold transition-colors duration-300">
          {title}
        </h3>

        {/* Excerpt */}
        <p className={`font-body text-sm text-muted-foreground leading-relaxed transition-all ${expanded ? '' : 'line-clamp-3'}`}>
          {excerpt}
        </p>

        <button
          onClick={() => setExpanded(!expanded)}
          className="flex items-center gap-1 mt-2 text-gold/70 text-xs font-sanskrit hover:text-gold transition-colors"
        >
          {expanded ? (
            <><ChevronUp className="w-3.5 h-3.5" /> {language === 'ta' ? 'குறைவாக காட்டு' : 'Show less'}</>
          ) : (
            <><ChevronDown className="w-3.5 h-3.5" /> {language === 'ta' ? 'மேலும் படிக்க' : 'Read more'}</>
          )}
        </button>

        {/* Bottom Meta */}
        <div className="flex flex-wrap items-center justify-between gap-3 mt-5 pt-4 border-t border-gold/10">
          <div className="flex flex-wrap items-center gap-3 text-xs text-muted-foreground/70">
            <span className="flex items-center gap-1.5">
              <Newspaper className="w-3.5 h-3.5 text-gold/50" />
              {source}
            </span>
            <span className="flex items-center gap-1.5">
              <User className="w-3.5 h-3.5 text-gold/50" />
              {author}
            </span>
            <span className="flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-gold/50" />
              {formattedDate}
            </span>
            <span className="flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-gold/50" />
              {article.readTimeMin} {language === 'ta' ? 'நிமிட வாசிப்பு' : 'min read'}
            </span>
          </div>

          <a
            href={article.url}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-1.5 text-gold font-sanskrit text-xs font-bold hover:text-gold-light transition-colors shrink-0"
          >
            {language === 'ta' ? 'படிக்க' : 'Read Article'}
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </motion.div>
  );
};

// ─────────────────────────────────────────
// VideoCard Component
// ─────────────────────────────────────────
const VideoCard = ({ video, language, index }: {
  video: typeof videos[0];
  language: string;
  index: number;
}) => {
  const title = language === 'ta' ? video.titleTa : video.titleEn;
  const channel = language === 'ta' ? video.channelTa : video.channelEn;
  const desc = language === 'ta' ? video.descTa : video.descEn;
  const watchUrl = `https://www.youtube.com/watch?v=${video.youtubeId}`;
  const thumbUrl = `https://img.youtube.com/vi/${video.youtubeId}/hqdefault.jpg`;
  const formattedDate = new Date(video.date).toLocaleDateString(
    language === 'ta' ? 'ta-IN' : 'en-GB',
    { year: 'numeric', month: 'short' }
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      className="group rounded-2xl border border-gold/10 bg-card/40 hover:border-gold/30 hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col"
    >
      {/* Visual Banner */}
      <a
        href={watchUrl}
        target="_blank"
        rel="noreferrer"
        className="relative aspect-video bg-black flex items-center justify-center overflow-hidden"
      >
        {/* Real YouTube Thumbnail */}
        <img
          src={thumbUrl}
          alt={title}
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }}
        />
        {/* Dark overlay */}
        <div className="absolute inset-0 bg-black/30 group-hover:bg-black/20 transition-colors" />

        {/* Play button */}
        <motion.div
          whileHover={{ scale: 1.15 }}
          className="relative z-10 w-16 h-16 rounded-full bg-red-600/90 flex items-center justify-center shadow-[0_0_30px_rgba(220,38,38,0.6)] group-hover:shadow-[0_0_50px_rgba(220,38,38,0.8)] transition-shadow"
        >
          <Play className="w-7 h-7 text-white fill-white ml-1" />
        </motion.div>

        {/* Category badge */}
        <div className={`absolute top-3 left-3 px-2.5 py-1 rounded-full border text-[10px] font-sanskrit uppercase tracking-widest ${categoryColor[video.category] ?? 'bg-gold/10 text-gold border-gold/20'}`}>
          {video.category}
        </div>
      </a>

      {/* Info */}
      <div className="p-4 sm:p-5 flex flex-col flex-1">
        <h3 className="font-sacred text-sm sm:text-base font-bold text-foreground mb-2 leading-snug group-hover:text-gold transition-colors line-clamp-2">
          {title}
        </h3>
        <p className="font-body text-xs text-muted-foreground leading-relaxed mb-4 line-clamp-2 flex-1">
          {desc}
        </p>

        <div className="flex items-center justify-between gap-2 mt-auto pt-3 border-t border-gold/10">
          <div className="flex items-center gap-1.5 text-xs text-muted-foreground/70">
            <Youtube className="w-3.5 h-3.5 text-red-400" />
            <span className="font-sanskrit">{channel}</span>
            <span className="text-gold/40 mx-1">·</span>
            <span>{formattedDate}</span>
          </div>
          <a
            href={watchUrl}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-1.5 text-[11px] font-bold font-sanskrit text-white bg-red-600 hover:bg-red-500 transition-colors px-3 py-1.5 rounded-full shrink-0"
          >
            <Youtube className="w-3 h-3" />
            {language === 'ta' ? 'காண்க' : 'Watch'}
          </a>
        </div>
      </div>
    </motion.div>
  );
};

// ─────────────────────────────────────────
// Blog Page
// ─────────────────────────────────────────
const Blog = () => {
  useSEO(SEO_PAGES.blog);
  const { language } = useLanguage();
  const { recentBlog } = useSiteData();
  const [activeVideoCategory, setActiveVideoCategory] = useState('all');
  const [activeArticleCategory, setActiveArticleCategory] = useState('all');

  const combinedArticles = useMemo(() => {
    if (!recentBlog || recentBlog.length === 0) return articles;
    const dbFormatted = recentBlog.map((p: any, idx: number) => ({
      id: p.id || idx + 100,
      titleEn: p.title_en,
      titleTa: p.title_ta || p.title_en,
      sourceEn: p.author_en || 'Manniththalai Sivan Kovil',
      sourceTa: p.author_ta || 'மண்ணித்தலை சிவன் கோவில்',
      date: p.published_at ? p.published_at.substring(0, 10) : '2026-01-01',
      authorEn: p.author_en || 'Manniththalai Sivan Kovil',
      authorTa: p.author_ta || 'மண்ணித்தலை சிவன் கோவில்',
      excerptEn: p.excerpt_en || p.content_en?.replace(/<[^>]+>/g, '').substring(0, 200) || '',
      excerptTa: p.excerpt_ta || p.content_ta?.replace(/<[^>]+>/g, '').substring(0, 200) || '',
      url: p.slug ? `/blog/${p.slug}` : '',
      category: p.category || 'news',
      readTimeMin: p.read_time_min || 5,
      isHighlight: true,
    }));
    return [...dbFormatted, ...articles];
  }, [recentBlog]);

  const filteredVideos = activeVideoCategory === 'all'
    ? videos
    : videos.filter(v => v.category === activeVideoCategory);

  const filteredArticles = activeArticleCategory === 'all'
    ? combinedArticles
    : combinedArticles.filter(a => a.category === activeArticleCategory);

  return (
    <Layout>
      {/* Page Hero */}
      <div className="relative h-[45vh] min-h-[320px] overflow-hidden">
        <img src={heroImg} alt="Blog & Media" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-cosmic/85 to-cosmic/70" />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6 pt-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <p className="font-sanskrit text-gold/80 text-xs tracking-[0.4em] uppercase mb-3">
              {language === 'ta' ? 'செய்திகள், கட்டுரைகள் & வீடியோக்கள்' : 'Articles, News & Videos'}
            </p>
            <h1 className="font-sacred text-3xl sm:text-4xl md:text-6xl font-bold text-cosmic-foreground mb-3 drop-shadow-md">
              {language === 'ta' ? 'செய்திகள் & ஊடகம்' : 'Blog & Media'}
            </h1>
            <p className="font-body text-cosmic-foreground/70 text-sm md:text-base max-w-xl mx-auto">
              {language === 'ta'
                ? 'மண்ணித்தலை சிவன் கோவில் பற்றிய கட்டுரைகள், ஆவணப்படங்கள் மற்றும் யூடியூப் காணொளிகள்'
                : 'Curated articles, documentary films & YouTube videos about Manniththalai Sivan Kovil'}
            </p>
            <div className="w-20 h-0.5 bg-gold/60 mx-auto rounded-full mt-4" />
          </motion.div>
        </div>
      </div>

      <div className="relative bg-background overflow-hidden">
        {/* ═══ YOUTUBE VIDEOS SECTION ═══ */}
        <section className="py-14 md:py-20 border-b border-gold/10">
          <div className="container mx-auto px-4 sm:px-6 max-w-7xl">
            {/* Section Header */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 md:mb-12"
            >
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <Youtube className="w-5 h-5 text-red-500" />
                  <span className="font-sanskrit text-gold text-xs tracking-[0.4em] uppercase">
                    {language === 'ta' ? 'யூடியூப் காணொளிகள்' : 'YouTube Videos'}
                  </span>
                </div>
                <h2 className="font-sacred text-2xl sm:text-3xl md:text-4xl font-bold text-foreground">
                  {language === 'ta' ? 'காணொளி தொகுப்பு' : 'Video Collection'}
                </h2>
              </div>

              {/* Video category filters */}
              <div className="flex flex-wrap gap-2">
                {categories.map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => setActiveVideoCategory(cat.id)}
                    className={`px-3 py-1.5 rounded-full text-xs font-sanskrit transition-all duration-200 border ${
                      activeVideoCategory === cat.id
                        ? 'bg-gold text-cosmic border-gold'
                        : 'bg-transparent border-gold/30 text-gold hover:border-gold hover:bg-gold/5'
                    }`}
                  >
                    {language === 'ta' ? cat.labelTa : cat.labelEn}
                  </button>
                ))}
              </div>
            </motion.div>

            {/* Video Grid */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeVideoCategory}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6"
              >
                {filteredVideos.map((video, index) => (
                  <VideoCard key={video.id} video={video} language={language} index={index} />
                ))}
              </motion.div>
            </AnimatePresence>
          </div>
        </section>

        {/* Divider */}
        <div className="py-8">
          <SacredDivider variant="lotus" />
        </div>

        {/* ═══ ARTICLES SECTION ═══ */}
        <section className="py-14 md:py-20">
          <div className="container mx-auto px-4 sm:px-6 max-w-7xl">
            {/* Section Header */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 md:mb-12"
            >
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <Newspaper className="w-5 h-5 text-gold/70" />
                  <span className="font-sanskrit text-gold text-xs tracking-[0.4em] uppercase">
                    {language === 'ta' ? 'கட்டுரைகள் & செய்திகள்' : 'Articles & News'}
                  </span>
                </div>
                <h2 className="font-sacred text-2xl sm:text-3xl md:text-4xl font-bold text-foreground">
                  {language === 'ta' ? 'வெளியிடப்பட்ட கட்டுரைகள்' : 'Published Articles'}
                </h2>
              </div>

              {/* Article category filters */}
              <div className="flex flex-wrap gap-2">
                {articleCategories.map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => setActiveArticleCategory(cat.id)}
                    className={`px-3 py-1.5 rounded-full text-xs font-sanskrit transition-all duration-200 border ${
                      activeArticleCategory === cat.id
                        ? 'bg-gold text-cosmic border-gold'
                        : 'bg-transparent border-gold/30 text-gold hover:border-gold hover:bg-gold/5'
                    }`}
                  >
                    {language === 'ta' ? cat.labelTa : cat.labelEn}
                  </button>
                ))}
              </div>
            </motion.div>

            {/* Articles Grid */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeArticleCategory}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6"
              >
                {filteredArticles.map((article, index) => (
                  <ArticleCard key={article.id} article={article} language={language} index={index} />
                ))}
              </motion.div>
            </AnimatePresence>

            {/* CTA Banner */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="mt-14 md:mt-20 rounded-2xl border border-gold/20 bg-gradient-to-br from-gold/5 via-card/30 to-cosmic/20 p-8 md:p-12 text-center relative overflow-hidden"
            >
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-80 h-40 bg-gold/5 rounded-full blur-3xl pointer-events-none" />
              <span className="font-sanskrit text-gold text-xs tracking-[0.4em] uppercase">
                {language === 'ta' ? 'உங்கள் கட்டுரை சேர்க்க' : 'Contribute'}
              </span>
              <h3 className="font-sacred text-2xl sm:text-3xl font-bold mt-2 mb-3 relative z-10">
                {language === 'ta'
                  ? 'கோவில் பற்றிய உங்கள் ஆவணங்களை பகிருங்கள்'
                  : 'Share Your Research or Articles'}
              </h3>
              <p className="font-body text-muted-foreground text-sm max-w-xl mx-auto mb-6 relative z-10">
                {language === 'ta'
                  ? 'மண்ணித்தலை சிவன் கோவில் பற்றிய ஆவணங்கள், கட்டுரைகள் அல்லது புகைப்படங்கள் உங்களிடம் இருந்தால், அவற்றை எங்களுடன் பகிர்ந்து கொள்ளுங்கள்.'
                  : 'If you have articles, research papers, photographs or videos about Manniththalai Sivan Kovil, we would love to feature them here.'}
              </p>
              <a
                href="mailto:info@srishivaalayam.lk?subject=Contribute Article - Manniththalai Kovil"
                className="inline-flex items-center gap-2 px-7 py-3 bg-gold text-cosmic font-sanskrit font-bold text-xs rounded-full hover:bg-gold-light transition-colors shadow-lg relative z-10"
              >
                {language === 'ta' ? 'எங்களை தொடர்புகொள்ள' : 'Contact Us to Contribute'}
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </motion.div>
          </div>
        </section>
      </div>
    </Layout>
  );
};

export default Blog;
