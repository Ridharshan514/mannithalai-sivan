import { motion } from 'framer-motion';
import { KolamMandala, KolamDivider, KolamCorner } from '../decorative/KolamPattern';
import { Trishul, NandiSilhouette } from '../decorative/GopuramFrame';
import FestivalCalendar from '../FestivalCalendar';
import { Link } from 'react-router-dom';
import { Camera } from 'lucide-react';

interface SceneOverlayProps {
  scrollProgress: number;
}

const SceneOverlay = ({ scrollProgress }: SceneOverlayProps) => {
  const getOpacity = (start: number, peak: number, end: number) => {
    if (scrollProgress < start) return 0;
    if (scrollProgress < peak) return (scrollProgress - start) / (peak - start);
    if (scrollProgress < end) return 1 - (scrollProgress - peak) / (end - peak);
    return 0;
  };

  const heroOpacity = scrollProgress < 0.12 ? 1 - scrollProgress / 0.12 : 0;
  const aboutOpacity = getOpacity(0.10, 0.16, 0.24);
  const historyOpacity = getOpacity(0.22, 0.28, 0.36);
  const spiritualOpacity = getOpacity(0.34, 0.42, 0.50);
  const ritualsOpacity = getOpacity(0.48, 0.56, 0.64);
  const festivalsOpacity = getOpacity(0.62, 0.70, 0.78);
  const visitOpacity = scrollProgress > 0.76 ? Math.min(1, (scrollProgress - 0.76) / 0.12) : 0;

  return (
    <div className="fixed inset-0 pointer-events-none z-10">
      {/* Decorative Kolam mandalas in corners - more visible */}
      <div className="absolute top-4 left-4 text-gold/30">
        <KolamMandala size={120} />
      </div>
      <div className="absolute top-4 right-4 text-gold/30">
        <KolamMandala size={120} />
      </div>
      <div className="absolute bottom-4 left-4 text-gold/15">
        <KolamMandala size={80} />
      </div>
      <div className="absolute bottom-4 right-4 text-gold/15">
        <KolamMandala size={80} />
      </div>

      {/* Hero Section - Text positioned BELOW the statue */}
      <motion.div
        style={{ opacity: heroOpacity, willChange: 'opacity' }}
        className="absolute inset-0 flex flex-col items-center justify-end pb-8 text-center px-6"
      >
        {/* Trishul & Om at top, above statue */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.5, delay: 0.5 }}
          className="absolute top-6 left-1/2 -translate-x-1/2 flex flex-col items-center"
        >
          <Trishul className="text-gold/50 mx-auto mb-2" size={36} />
          <span className="text-5xl md:text-6xl text-gold/70 font-sanskrit om-pulse">
            ॐ
          </span>
        </motion.div>

        {/* Temple Name - Bottom area, below the 3D models */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.8 }}
          className="mb-2"
        >
          <h1
            className="font-sanskrit text-xl md:text-2xl lg:text-3xl text-manjal mb-1"
            style={{ textShadow: '0 0 40px hsla(45, 100%, 50%, 0.5)' }}
          >
            மண்ணித்தலை சிவன் கோவில்
          </h1>
          <h2
            className="font-sacred text-2xl md:text-4xl lg:text-5xl font-bold tracking-wide"
            style={{
              color: 'hsl(40 30% 85%)',
              textShadow: '0 0 60px hsla(43, 50%, 50%, 0.4)'
            }}
          >
            Sri Shiva Aalayam
          </h2>
        </motion.div>

        {/* Location */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.5, delay: 1 }}
          className="font-sanskrit text-sm md:text-base tracking-[0.3em] uppercase mb-3"
          style={{ color: 'hsl(43 40% 60%)' }}
        >
          மண்ணித்தலை, பூநகரி • Manniththalai, Kilinochchi, Sri Lanka
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 2, delay: 1.3 }}
          className="space-y-1 mb-4"
        >
          <p className="font-sacred italic text-lg md:text-xl text-cosmic-foreground/60">
            "ॐ நமசிவாய"
          </p>
          <p className="font-sanskrit text-xs text-gold/50">
            ஓம் நமசிவாய — Om Namah Shivaya
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 2 }}
          className="flex flex-col items-center gap-2"
        >
          <span className="text-[10px] text-gold/40 uppercase tracking-[0.3em] font-sanskrit">
            கீழே உருட்டவும் • Scroll
          </span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="w-5 h-8 border border-gold/20 rounded-full flex justify-center pt-1.5"
          >
            <div className="w-0.5 h-1.5 bg-gold/40 rounded-full" />
          </motion.div>
        </motion.div>
      </motion.div>

      {/* About Section */}
      <div
        style={{ opacity: aboutOpacity, willChange: 'opacity, transform' }}
        className="absolute inset-0 flex items-end justify-start px-8 md:px-16 pb-24 pointer-events-none"
      >
        <div className="max-w-lg">
          <div className="relative p-6 rounded-2xl bg-cosmic/70 backdrop-blur-md border border-gold/10">
            <KolamCorner position="top-left" className="absolute -top-2 -left-2 text-gold/40" />
            <KolamCorner position="bottom-right" className="absolute -bottom-2 -right-2 text-gold/40" />

            <div className="mb-4">
              <span className="text-kumkum-light font-sanskrit text-xs tracking-[0.3em]">
                கோவிலைப் பற்றி
              </span>
              <span className="text-gold/40 mx-2">•</span>
              <span className="text-gold/60 font-sanskrit text-xs tracking-[0.3em] uppercase">
                About the Temple
              </span>
            </div>

            <h2 className="font-sanskrit text-xl text-manjal mb-1">
              ஸ்ரீ சிவன் ஆலயம்
            </h2>
            <h3 className="font-sacred text-2xl md:text-3xl font-bold text-cosmic-foreground/90 mb-4">
              Sri Shiva Aalayam
            </h3>

            <p className="text-cosmic-foreground/75 text-sm md:text-base leading-relaxed mb-4">
              <span className="font-sanskrit text-manjal/80">யாழ்ப்பாணத்தின் புனித நிலத்தில்</span> —
              In the sacred land of Jaffna, this ancient temple stands as a beacon of Shaiva
              spirituality, where devotees seek the divine presence of Lord Shiva.
            </p>

            <p className="text-cosmic-foreground/60 text-sm leading-relaxed">
              <span className="font-sanskrit text-gold/70">இந்த புனிதமான தலம்</span> offers
              solace to all who enter, preserving the rich Tamil spiritual heritage of
              Sri Lanka through centuries of devoted worship.
            </p>
          </div>
        </div>
      </div>

      {/* History Section */}
      <div
        style={{ opacity: historyOpacity, willChange: 'opacity, transform' }}
        className="absolute inset-0 flex items-end justify-end px-8 md:px-16 pb-24 pointer-events-none"
      >
        <div className="max-w-lg">
          <div className="relative p-6 rounded-2xl bg-cosmic/70 backdrop-blur-md border border-gold/10">
            <KolamCorner position="top-right" className="absolute -top-2 -right-2 text-gold/40" />
            <KolamCorner position="bottom-left" className="absolute -bottom-2 -left-2 text-gold/40" />

            <div className="mb-4">
              <span className="text-kumkum-light font-sanskrit text-xs tracking-[0.3em]">
                வரலாறு
              </span>
              <span className="text-gold/40 mx-2">•</span>
              <span className="text-gold/60 font-sanskrit text-xs tracking-[0.3em] uppercase">
                Sacred Heritage
              </span>
            </div>

            <h2 className="font-sanskrit text-xl text-manjal mb-1">
              கோவிலின் வரலாறு
            </h2>
            <h3 className="font-sacred text-2xl md:text-3xl font-bold text-cosmic-foreground/90 mb-4">
              History of the Kovil
            </h3>

            <p className="text-cosmic-foreground/75 text-sm md:text-base leading-relaxed mb-4">
              <span className="font-sanskrit text-manjal/80">பழங்கால சைவ மரபில் வேரூன்றி</span> —
              Rooted in ancient Shaiva tradition, this Kovil was established by devoted
              souls following the sacred principles of Agama Shastra.
            </p>

            <p className="text-cosmic-foreground/60 text-sm leading-relaxed mb-3">
              <span className="font-sanskrit text-gold/70">தலைமுறைகளாக</span>, this temple
              has been the spiritual heart of the Jaffna Tamil community — a place where
              families gather during <span className="text-manjal/70">நல்லூர் திருவிழா</span> (Nallur Festival)
              and countless sacred occasions.
            </p>

            <p className="text-cosmic-foreground/55 text-sm leading-relaxed">
              Every stone carries the prayers of devotees, connecting the present to an
              unbroken lineage of worship spanning centuries.
            </p>
          </div>
        </div>
      </div>

      {/* Spiritual Significance Section */}
      <div
        style={{ opacity: spiritualOpacity, willChange: 'opacity, transform' }}
        className="absolute inset-0 flex items-start justify-center px-8 pt-24 pointer-events-none"
      >
        <div className="max-w-3xl">
          <div className="relative p-6 rounded-2xl bg-cosmic/70 backdrop-blur-md border border-gold/10">
            <div className="mb-4 text-center">
              <span className="text-kumkum-light font-sanskrit text-xs tracking-[0.3em]">
                மகாதேவன் — சிவபெருமான்
              </span>
              <br />
              <span className="text-gold/60 font-sanskrit text-xs tracking-[0.3em] uppercase">
                Mahadeva — The Great God
              </span>
            </div>

            <h2 className="font-sanskrit text-2xl text-manjal mb-2 text-center">
              ஆன்மீக முக்கியத்துவம்
            </h2>
            <h3 className="font-sacred text-2xl md:text-4xl font-bold text-cosmic-foreground/90 mb-6 text-center">
              Spiritual Significance
            </h3>

            <div className="grid md:grid-cols-3 gap-6 mb-6">
              <div className="text-center space-y-2">
                <div className="w-12 h-12 mx-auto rounded-full bg-kumkum/20 flex items-center justify-center mb-3">
                  <Trishul className="text-manjal" size={24} />
                </div>
                <h4 className="font-sanskrit text-sm text-manjal/80">சிவன் மகாதேவன்</h4>
                <h5 className="font-sacred text-lg text-gold/80">Shiva as Mahadeva</h5>
                <p className="text-xs text-cosmic-foreground/60 leading-relaxed">
                  Lord Shiva is <span className="text-manjal/70">மகாதேவன்</span> — the Supreme Being
                  who transcends all forms, the destroyer of evil and source of liberation (மோட்சம்).
                </p>
              </div>

              <div className="text-center space-y-2">
                <div className="w-12 h-12 mx-auto rounded-full bg-kumkum/20 flex items-center justify-center mb-3">
                  <span className="text-2xl">🙏</span>
                </div>
                <h4 className="font-sanskrit text-sm text-manjal/80">பக்தி மார்க்கம்</h4>
                <h5 className="font-sacred text-lg text-gold/80">Path of Devotion</h5>
                <p className="text-xs text-cosmic-foreground/60 leading-relaxed">
                  Through sincere devotion (<span className="text-manjal/70">பக்தி</span>),
                  chanting sacred mantras, and meditation, devotees realize their unity with the divine.
                </p>
              </div>

              <div className="text-center space-y-2">
                <div className="w-12 h-12 mx-auto rounded-full bg-kumkum/20 flex items-center justify-center mb-3">
                  <span className="text-2xl">✨</span>
                </div>
                <h4 className="font-sanskrit text-sm text-manjal/80">புனித சூழ்நிலை</h4>
                <h5 className="font-sacred text-lg text-gold/80">Sacred Atmosphere</h5>
                <p className="text-xs text-cosmic-foreground/60 leading-relaxed">
                  The Kovil radiates spiritual vibration — sacred chants,
                  <span className="text-manjal/70"> ஊதுபத்தி</span> (incense), and temple bells
                  create profound peace.
                </p>
              </div>
            </div>

            <KolamDivider className="text-gold/50" />

            <p className="text-cosmic-foreground/50 text-sm text-center leading-relaxed">
              <span className="font-sanskrit text-manjal/60">சைவ சித்தாந்தத்தில்</span> —
              In Shaiva Siddhanta, Lord Shiva represents pure consciousness underlying all existence.
            </p>
          </div>
        </div>
      </div>

      {/* Rituals Section */}
      <div
        style={{ opacity: ritualsOpacity, willChange: 'opacity, transform' }}
        className="absolute inset-0 flex items-end justify-start px-8 md:px-16 pb-24 pointer-events-none"
      >
        <div className="max-w-lg">
          <div className="relative p-6 rounded-2xl bg-cosmic/70 backdrop-blur-md border border-gold/10">
            <KolamCorner position="top-left" className="absolute -top-2 -left-2 text-gold/40" />

            <div className="mb-4">
              <span className="text-kumkum-light font-sanskrit text-xs tracking-[0.3em]">
                நித்திய பூஜை
              </span>
              <span className="text-gold/40 mx-2">•</span>
              <span className="text-gold/60 font-sanskrit text-xs tracking-[0.3em] uppercase">
                Sacred Rituals
              </span>
            </div>

            <h2 className="font-sanskrit text-xl text-manjal mb-1">
              தினசரி பூஜைகள்
            </h2>
            <h3 className="font-sacred text-2xl md:text-3xl font-bold text-cosmic-foreground/90 mb-4">
              Daily Poojas & Worship
            </h3>

            <p className="text-cosmic-foreground/70 text-sm leading-relaxed mb-4">
              <span className="font-sanskrit text-manjal/80">ஆகம முறைப்படி</span> — Following
              Agama traditions passed through generations, each ritual is a sacred offering to Lord Shiva.
            </p>

            <div className="space-y-3 mb-4">
              {[
                { time: '5:30', tamilName: 'உஷக்கால பூஜை', name: 'Usha Kala Pooja', desc: 'Sacred dawn awakening' },
                { time: '8:00', tamilName: 'ருத்ர அபிஷேகம்', name: 'Rudra Abhishekam', desc: 'Ritual bathing ceremony' },
                { time: '12:00', tamilName: 'உச்சிக்கால பூஜை', name: 'Uchi Kala Pooja', desc: 'Midday offering' },
                { time: '18:00', tamilName: 'பிரதோஷ பூஜை', name: 'Pradosha Pooja', desc: 'Twilight worship' },
                { time: '21:00', tamilName: 'அர்த்தஜாம பூஜை', name: 'Artha Jama Pooja', desc: 'Night ceremony' },
              ].map((pooja, index) => (
                <div
                  key={index}
                  className="flex items-center gap-4 p-2 rounded-lg bg-cosmic/40 border border-kumkum/10"
                >
                  <span className="text-manjal/70 font-mono text-xs w-12 shrink-0">{pooja.time}</span>
                  <div>
                    <h4 className="font-sanskrit text-sm text-manjal/90">{pooja.tamilName}</h4>
                    <p className="text-xs text-cosmic-foreground/60">{pooja.name} — {pooja.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <p className="text-cosmic-foreground/55 text-xs leading-relaxed">
              <span className="font-sanskrit text-gold/60">வில்வ இலைகள், தேங்காய், பூக்கள்</span> —
              Bilva leaves, coconuts, flowers, and incense offered with devotion.
            </p>
          </div>
        </div>
      </div>

      {/* Festivals Section */}
      <div
        style={{ opacity: festivalsOpacity, willChange: 'opacity, transform' }}
        className="absolute inset-0 flex items-end justify-end px-8 md:px-16 pb-24 pointer-events-auto"
      >
        <div className="max-w-2xl max-h-[70vh] overflow-y-auto">
          <div className="relative p-6 rounded-2xl bg-cosmic/80 backdrop-blur-md border border-gold/10">
            <div className="mb-4">
              <span className="text-kumkum-light font-sanskrit text-xs tracking-[0.3em]">
                திருவிழாக்கள்
              </span>
              <span className="text-gold/40 mx-2">•</span>
              <span className="text-gold/60 font-sanskrit text-xs tracking-[0.3em] uppercase">
                Sacred Celebrations
              </span>
            </div>

            <h2 className="font-sanskrit text-xl text-manjal mb-1">
              பண்டிகைகள் & புனித நாட்கள்
            </h2>
            <h3 className="font-sacred text-2xl md:text-3xl font-bold text-cosmic-foreground/90 mb-4">
              Festivals & Holy Days
            </h3>

            <p className="text-cosmic-foreground/70 text-sm leading-relaxed mb-6">
              <span className="font-sanskrit text-manjal/80">ஆண்டு முழுவதும்</span> — Throughout
              the year, the Kovil comes alive with sacred festivals celebrating Lord Shiva
              and honoring the divine.
            </p>

            <FestivalCalendar />
          </div>
        </div>
      </div>

      {/* Visit Section */}
      <div
        style={{ opacity: visitOpacity, willChange: 'opacity, transform' }}
        className="absolute inset-0 flex items-center justify-center px-6 pointer-events-none"
      >
        <div className="max-w-2xl text-center">
          <div className="relative p-8 rounded-2xl bg-cosmic/70 backdrop-blur-md border border-gold/10">
            <KolamCorner position="top-left" className="absolute -top-2 -left-2 text-gold/40" />
            <KolamCorner position="top-right" className="absolute -top-2 -right-2 text-gold/40" />
            <KolamCorner position="bottom-left" className="absolute -bottom-2 -left-2 text-gold/40" />
            <KolamCorner position="bottom-right" className="absolute -bottom-2 -right-2 text-gold/40" />

            <div className="mb-4">
              <span className="text-kumkum-light font-sanskrit text-xs tracking-[0.3em]">
                தரிசனம்
              </span>
              <span className="text-gold/40 mx-2">•</span>
              <span className="text-gold/60 font-sanskrit text-xs tracking-[0.3em] uppercase">
                Darshan
              </span>
            </div>

            <h2 className="font-sanskrit text-2xl text-manjal mb-2">
              கோவிலுக்கு வாருங்கள்
            </h2>
            <h3 className="font-sacred text-3xl md:text-4xl font-bold text-cosmic-foreground/90 mb-6">
              Visit Sri Shiva Aalayam
            </h3>

            <p className="text-cosmic-foreground/70 text-base leading-relaxed mb-6">
              <span className="font-sanskrit text-manjal/80">அனைத்து பக்தர்களையும் வரவேற்கிறோம்</span> —
              We welcome all seekers to experience the divine presence of Lord Shiva
              in the sacred land of Jaffna.
            </p>

            <div className="grid grid-cols-2 gap-4 mb-6">
              <div className="p-4 rounded-xl bg-cosmic/50 border border-kumkum/10">
                <h4 className="font-sanskrit text-manjal/80 mb-2 text-sm">கோவில் நேரம்</h4>
                <h5 className="font-sacred text-gold/80 mb-2 text-sm">Temple Hours</h5>
                <p className="text-sm text-cosmic-foreground/70">காலை: 5:00 - 12:00</p>
                <p className="text-sm text-cosmic-foreground/70">மாலை: 4:00 - 9:30</p>
              </div>
              <div className="p-4 rounded-xl bg-cosmic/50 border border-kumkum/10">
                <h4 className="font-sanskrit text-manjal/80 mb-2 text-sm">ஆடை முறை</h4>
                <h5 className="font-sacred text-gold/80 mb-2 text-sm">Dress Code</h5>
                <p className="text-sm text-cosmic-foreground/70">பாரம்பரிய ஆடை</p>
                <p className="text-sm text-cosmic-foreground/70">Traditional attire</p>
              </div>
            </div>

            <KolamDivider className="text-gold/40" />

            <div className="pt-4">
              <p className="font-sacred italic text-cosmic-foreground/60 mb-2">
                "யாழ்ப்பாணம் — தமிழ் பண்பாட்டின் இதயம்"
              </p>
              <p className="text-sm text-cosmic-foreground/50">
                Jaffna — The Heart of Tamil Culture
              </p>
              <p className="font-sanskrit text-gold/50 text-lg mt-4">
                ஓம் நமசிவாய 🙏
              </p>

              <Link
                to="/gallery"
                className="pointer-events-auto inline-flex items-center gap-2 mt-6 px-6 py-3 rounded-full bg-kumkum/20 border border-kumkum/30 hover:bg-kumkum/30 hover:border-kumkum/50 transition-all duration-300 group"
              >
                <Camera className="w-4 h-4 text-manjal group-hover:text-gold transition-colors" />
                <span className="font-sanskrit text-sm text-manjal group-hover:text-gold transition-colors">
                  படங்கள் பார்க்க • View Gallery
                </span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SceneOverlay;
