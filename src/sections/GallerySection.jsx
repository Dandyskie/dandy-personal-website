import React from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import BlurText from '../components/BlurText';

const GALLERY_ITEMS = [
  { id: 1, src: '/gallery/galleryphoto-1.jpeg', aspect: 'aspect-[4/3]', span: 'col-span-2' },
  { id: 2, src: '/gallery/galleryphoto-2.jpeg', aspect: 'aspect-square', span: 'col-span-1' },
  { id: 3, src: '/gallery/galleryphoto-3.jpeg', aspect: 'aspect-square', span: 'col-span-1' },
  { id: 4, src: '/gallery/galleryphoto-4.jpeg', aspect: 'aspect-[4/3]', span: 'col-span-2' },
  { id: 5, src: '/gallery/galleryphoto-5.jpeg', aspect: 'aspect-[4/3]', span: 'col-span-2' },
];

const GallerySection = () => {
  const { t } = useTranslation();

  return (
    <section id="gallery" className="py-24 md:py-32 border-t border-[#E8E8E2]">
      <div className="max-w-6xl mx-auto px-6 md:px-12">

        <div className="flex flex-col gap-2 mb-12">
          <BlurText
            key={t('gallery.title')}
            text={t('gallery.title')}
            delay={40}
            animateBy="words"
            direction="top"
            className="text-3xl sm:text-4xl md:text-5xl font-sans font-bold text-[#111] tracking-tight"
          />
          <p className="text-sm sm:text-base font-sans text-[#777] max-w-md">
            {t('gallery.subtitle')}
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
          {GALLERY_ITEMS.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.08, duration: 0.5 }}
              className={`${item.span} ${item.aspect} rounded-2xl bg-[#ECECE4] border border-[#E8E8E2] overflow-hidden group hover:border-[#38BDF8]/50 transition-all`}
            >
              <img
                src={item.src}
                alt={`Gallery photo ${item.id}`}
                loading="lazy"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default GallerySection;
