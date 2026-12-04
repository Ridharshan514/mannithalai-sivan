import { motion } from 'framer-motion';
import { KolamDivider } from './decorative/KolamPattern';

interface Festival {
  tamilName: string;
  englishName: string;
  month: string;
  tamilMonth: string;
  description: string;
  significance: string;
}

const festivals: Festival[] = [
  {
    tamilName: 'தைப்பொங்கல்',
    englishName: 'Thai Pongal',
    month: 'January',
    tamilMonth: 'தை',
    description: 'Harvest festival thanking the Sun God',
    significance: 'Four-day celebration of gratitude and prosperity'
  },
  {
    tamilName: 'மஹா சிவராத்திரி',
    englishName: 'Maha Shivaratri',
    month: 'February/March',
    tamilMonth: 'மாசி',
    description: 'The Great Night of Lord Shiva',
    significance: 'Night-long vigil, fasting, and worship'
  },
  {
    tamilName: 'தைப்பூசம்',
    englishName: 'Thai Poosam',
    month: 'January/February',
    tamilMonth: 'தை',
    description: 'Sacred festival for Lord Murugan',
    significance: 'Kavadi processions and acts of devotion'
  },
  {
    tamilName: 'நல்லூர் திருவிழா',
    englishName: 'Nallur Festival',
    month: 'July - August',
    tamilMonth: 'ஆடி - ஆவணி',
    description: 'Grand temple festival of Jaffna',
    significance: '25-day celebration with chariot processions'
  },
  {
    tamilName: 'நவராத்திரி',
    englishName: 'Navaratri',
    month: 'September/October',
    tamilMonth: 'புரட்டாசி',
    description: 'Nine nights honoring the Divine Mother',
    significance: 'Worship of Durga, Lakshmi, and Saraswati'
  },
  {
    tamilName: 'தீபாவளி',
    englishName: 'Deepavali',
    month: 'October/November',
    tamilMonth: 'ஐப்பசி',
    description: 'Festival of Lights',
    significance: 'Victory of light over darkness'
  },
  {
    tamilName: 'கார்த்திகை தீபம்',
    englishName: 'Karthigai Deepam',
    month: 'November/December',
    tamilMonth: 'கார்த்திகை',
    description: 'Festival of Lamps for Lord Shiva',
    significance: 'Lighting of sacred lamps at temples and homes'
  },
  {
    tamilName: 'ஆருத்ரா தரிசனம்',
    englishName: 'Arudra Darshan',
    month: 'December/January',
    tamilMonth: 'மார்கழி',
    description: 'Cosmic dance of Lord Nataraja',
    significance: 'Witnessing Shiva as the cosmic dancer'
  }
];

const FestivalCalendar = () => {
  return (
    <div className="w-full">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {festivals.map((festival, index) => (
          <motion.div
            key={festival.englishName}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="relative group"
          >
            <div className="p-4 rounded-xl bg-cosmic/50 border border-gold/10 hover:border-gold/30 transition-all duration-300">
              {/* Tamil month indicator */}
              <div className="absolute -top-2 -right-2 px-2 py-0.5 rounded-full bg-kumkum/80 text-cosmic-foreground text-xs font-sanskrit">
                {festival.tamilMonth}
              </div>
              
              {/* Festival names */}
              <div className="mb-2">
                <h4 className="font-sanskrit text-lg text-gold/90 leading-tight">
                  {festival.tamilName}
                </h4>
                <h5 className="font-sacred text-sm text-cosmic-foreground/80">
                  {festival.englishName}
                </h5>
              </div>
              
              {/* Month */}
              <p className="text-xs text-gold/60 mb-2 font-mono">
                {festival.month}
              </p>
              
              {/* Description */}
              <p className="text-sm text-cosmic-foreground/70 mb-1">
                {festival.description}
              </p>
              
              {/* Significance */}
              <p className="text-xs text-cosmic-foreground/50 italic">
                {festival.significance}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
      
      <KolamDivider className="text-gold mt-8" />
      
      {/* Legend */}
      <div className="mt-4 text-center">
        <p className="text-xs text-cosmic-foreground/40">
          திருவிழா நாட்காட்டி • Festival Calendar
        </p>
        <p className="text-xs text-cosmic-foreground/30 mt-1">
          Dates vary according to the Tamil lunar calendar
        </p>
      </div>
    </div>
  );
};

export default FestivalCalendar;
