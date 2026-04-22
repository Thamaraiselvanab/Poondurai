import { motion } from "framer-motion";
import img1 from "../assets/images/angalaaman-DFWBKo-A.webp";
import img2 from "../assets/images/eswaran_kovil_1-D1sRlrA6.webp";
import img3 from "../assets/images/karikaliaman_1-BmA6tM5O.webp";
import img4 from "../assets/images/perumal_kovil_1-nbee0m8b.webp";
import { useLanguage } from "../context/LanguageContext";
import { translations } from "../utils/translations";

const Temples = () => {
  const { language } = useLanguage();
  const t = translations[language].temples;

  const templeData = [
    {
      id: 1,
      name: t.items[0].name,
      desc: t.items[0].desc,
      image: img1
    },
    {
      id: 2,
      name: t.items[1].name,
      desc: t.items[1].desc,
      image: img2
    },
    {
      id: 3,
      name: t.items[2].name,
      desc: t.items[2].desc,
      image: img3
    },
    {
      id: 4,
      name: t.items[3].name,
      desc: t.items[3].desc,
      image: img4
    }
  ];

  return (
    <section id="temples-section" className="relative py-28 bg-sacred overflow-hidden border-y border-[#e5dec9]">
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center max-w-4xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-block mb-4"
          >
            <div className="w-10 h-[1px] bg-[#c49a3c] mx-auto mb-3" />
          </motion.div>
          <motion.h2 
            key={`${language}-heading`}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-serif text-3xl md:text-4xl text-[#5c2d0e] mb-6 tracking-wide"
          >
            {t.heading}
          </motion.h2>
          <motion.p 
            key={`${language}-sub`}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-stone-600 text-base md:text-lg leading-relaxed font-light italic px-4"
          >
            {t.sub}
          </motion.p>
        </div>

        {/* Common Container for all 4 temples - Wider Layout with 4 Lotuses in Corners */}
        <div className="max-w-4xl mx-auto p-4 md:p-14 bg-[#fdf5e6]/70 backdrop-blur-md rounded-[40px] border border-[#c49a3c]/20 shadow-2xl relative">
          
          {/* 4 Lotus Ornaments at Corners - Lighter Sandal Color & Merged Style */}
          <div className="absolute -top-10 -left-10 w-20 h-20 md:w-24 md:h-24 text-[#c49a3c]/15 pointer-events-none z-0">
            <svg viewBox="0 0 100 100" fill="currentColor">
              <path d="M50 20 C55 40 70 50 85 55 C70 55 55 60 50 80 C45 60 30 55 15 55 C30 50 45 40 50 20Z" />
              <path d="M50 35 C60 45 75 50 90 50 C75 55 60 60 50 75 C40 60 25 55 10 50 C25 50 40 45 50 35Z" opacity="0.6" />
              <path d="M50 45 C55 50 65 52 75 52 C65 55 55 58 50 65 C45 58 35 55 25 52 C35 52 45 50 50 45Z" opacity="0.8" />
            </svg>
          </div>
          <div className="absolute -top-10 -right-10 w-20 h-20 md:w-24 md:h-24 text-[#c49a3c]/15 pointer-events-none z-0 rotate-90">
            <svg viewBox="0 0 100 100" fill="currentColor">
              <path d="M50 20 C55 40 70 50 85 55 C70 55 55 60 50 80 C45 60 30 55 15 55 C30 50 45 40 50 20Z" />
              <path d="M50 35 C60 45 75 50 90 50 C75 55 60 60 50 75 C40 60 25 55 10 50 C25 50 40 45 50 35Z" opacity="0.6" />
              <path d="M50 45 C55 50 65 52 75 52 C65 55 55 58 50 65 C45 58 35 55 25 52 C35 52 45 50 50 45Z" opacity="0.8" />
            </svg>
          </div>
          <div className="absolute -bottom-10 -left-10 w-20 h-20 md:w-24 md:h-24 text-[#c49a3c]/15 pointer-events-none z-0 -rotate-90">
            <svg viewBox="0 0 100 100" fill="currentColor">
              <path d="M50 20 C55 40 70 50 85 55 C70 55 55 60 50 80 C45 60 30 55 15 55 C30 50 45 40 50 20Z" />
              <path d="M50 35 C60 45 75 50 90 50 C75 55 60 60 50 75 C40 60 25 55 10 50 C25 50 40 45 50 35Z" opacity="0.6" />
              <path d="M50 45 C55 50 65 52 75 52 C65 55 55 58 50 65 C45 58 35 55 25 52 C35 52 45 50 50 45Z" opacity="0.8" />
            </svg>
          </div>
          <div className="absolute -bottom-10 -right-10 w-20 h-20 md:w-24 md:h-24 text-[#c49a3c]/15 pointer-events-none z-0 rotate-180">
            <svg viewBox="0 0 100 100" fill="currentColor">
              <path d="M50 20 C55 40 70 50 85 55 C70 55 55 60 50 80 C45 60 30 55 15 55 C30 50 45 40 50 20Z" />
              <path d="M50 35 C60 45 75 50 90 50 C75 55 60 60 50 75 C40 60 25 55 10 50 C25 50 40 45 50 35Z" opacity="0.6" />
              <path d="M50 45 C55 50 65 52 75 52 C65 55 55 58 50 65 C45 58 35 55 25 52 C35 52 45 50 50 45Z" opacity="0.8" />
            </svg>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8">
            {templeData.map((temple, index) => (
              <motion.div 
                key={`${temple.id}-${language}`}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.8 }}
                className="group relative flex flex-col items-center text-center p-4 rounded-2xl transition-all duration-300 hover:bg-white/40"
              >
                {/* Image Container */}
                <div className="relative w-full mb-4 overflow-hidden rounded-xl shadow-lg aspect-video">
                  <motion.img 
                    src={temple.image} 
                    alt={temple.name} 
                    className="w-full h-full object-cover transition-transform duration-1000 ease-out group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-[#5c2d0e]/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>

                {/* Title */}
                <h3 className="font-serif text-base md:text-xl text-[#5c2d0e] mb-2 tracking-wide group-hover:text-[#c49a3c] transition-colors leading-snug">
                  {temple.name}
                </h3>

                {/* Description */}
                <p className="text-stone-600 leading-relaxed font-light text-xs md:text-sm max-w-sm">
                  {temple.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* View All Button */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
          className="mt-24 text-center"
        >
          <button className="group relative overflow-hidden bg-[#c49a3c] text-white px-10 py-4 hover:bg-[#a68232] transition-all duration-500 rounded-sm shadow-md hover:shadow-lg">
            <span className="relative z-10 flex items-center gap-3 font-serif tracking-widest text-sm uppercase font-bold">
              {t.viewAll} <span>→</span>
            </span>
          </button>
        </motion.div>
      </div>
    </section>
  );
};

export default Temples;
