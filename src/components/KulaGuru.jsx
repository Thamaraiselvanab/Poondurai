import { motion } from "framer-motion";
import img1 from "../assets/images/pasur_periya_madam-CCPWZxUo.webp";
import img2 from "../assets/images/pasur_chinna_madam-BOzzffoW.webp";
import { useLanguage } from "../context/LanguageContext";
import { translations } from "../utils/translations";

const KulaGuru = () => {
  const { language } = useLanguage();
  const t = translations[language].kulaGuru;

  return (
    <section className="py-20 bg-sacred overflow-hidden relative">
      <div className="container mx-auto px-6 max-w-5xl relative z-10">
        {/* Section Heading */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-block mb-4"
          >
            <div className="w-12 h-[1px] bg-[#c49a3c] mx-auto mb-3" />
          </motion.div>
          <motion.h2 
            key={`${language}-heading`}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-serif text-3xl md:text-4xl text-[#5c2d0e] tracking-wide"
          >
            {t.heading}
          </motion.h2>
        </div>

        {/* Unified Container for Images - Reduced Height and White Space */}
        <div className="bg-[#fdf5e6]/70 backdrop-blur-md p-3 md:p-5 rounded-[40px] border border-[#c49a3c]/20 shadow-xl mb-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
            
            {/* Image 1 - Periya Madam */}
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="flex flex-col items-center"
            >
              <h4 className="mb-4 bg-[#c49a3c] text-white text-[10px] md:text-xs uppercase font-bold px-4 py-1.5 rounded-full shadow-sm">
                {language === 'ta' ? 'பெரிய மடம்' : 'Periya Madam'}
              </h4>
              <div className="relative w-full aspect-[1/1.2] rounded-2xl overflow-hidden border-4 border-white shadow-lg bg-stone-100 group">
                <img 
                  src={img1} 
                  alt="Pasur Periya Madam" 
                  className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-[#5c2d0e]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>
            </motion.div>

            {/* Image 2 - Chinna Madam */}
            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="flex flex-col items-center"
            >
              <h4 className="mb-4 bg-[#c49a3c] text-white text-[10px] md:text-xs uppercase font-bold px-4 py-1.5 rounded-full shadow-sm">
                {language === 'ta' ? 'சின்ன மடம்' : 'Chinna Madam'}
              </h4>
              <div className="relative w-full aspect-[1/1.2] rounded-2xl overflow-hidden border-4 border-white shadow-lg bg-stone-100 group">
                <img 
                  src={img2} 
                  alt="Pasur Chinna Madam" 
                  className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-[#5c2d0e]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>
            </motion.div>

          </div>
        </div>

        {/* Content Below spanning both images */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-4xl mx-auto"
        >
          <p className="text-stone-700 text-base md:text-lg leading-relaxed mb-10 font-light">
            {t.p1}
          </p>

          <button className="group relative px-10 py-3.5 border-2 border-[#5c2d0e] text-[#5c2d0e] rounded-full font-medium overflow-hidden transition-all hover:text-white">
            <span className="absolute inset-0 bg-[#5c2d0e] translate-y-[100%] group-hover:translate-y-0 transition-transform duration-300 ease-in-out" />
            <span className="relative z-10 flex items-center gap-2 tracking-wide uppercase text-sm font-bold">
              {t.link} <span>→</span>
            </span>
          </button>
        </motion.div>
      </div>
    </section>
  );
};

export default KulaGuru;
