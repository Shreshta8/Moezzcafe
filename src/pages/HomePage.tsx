import React from 'react';
import { motion } from 'motion/react';
import { Hero } from '../components/Hero';
import { AboutPreview } from '../components/AboutPreview';
import { SignatureExperience } from '../components/SignatureExperience';
import { MenuPreview } from '../components/MenuPreview';
import { GamingExperience } from '../components/GamingExperience';
import { CateringPreview } from '../components/CateringPreview';
import { GalleryPreview } from '../components/GalleryPreview';
import { Testimonials } from '../components/Testimonials';
import { ReservationSection } from '../components/ReservationSection';
import { ReservationType, MenuItem, GalleryItem } from '../types';

interface HomePageProps {
  onOpenReservation: (type?: ReservationType) => void;
  onOpenMenu: () => void;
  onOpenStory: () => void;
  onSelectItem: (item: MenuItem) => void;
  onSelectGalleryItem: (item: GalleryItem) => void;
  onSuccess: (msg: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  onOpenReservation,
  onOpenMenu,
  onOpenStory,
  onSelectItem,
  onSelectGalleryItem,
  onSuccess,
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
    >
      {/* 1. Hero Section */}
      <Hero
        onOpenReservation={onOpenReservation}
        onOpenMenu={onOpenMenu}
      />

      {/* 2. About Preview */}
      <AboutPreview
        onOpenStory={onOpenStory}
      />

      {/* 3. Signature Experience */}
      <SignatureExperience
        onOpenReservation={onOpenReservation}
        onOpenMenu={onOpenMenu}
        onOpenStory={onOpenStory}
      />

      {/* 4. Menu Preview */}
      <MenuPreview
        onOpenMenu={onOpenMenu}
        onSelectItem={onSelectItem}
      />

      {/* 5. Gaming Experience */}
      <GamingExperience
        onOpenReservation={onOpenReservation}
      />

      {/* 6. Catering Preview */}
      <CateringPreview
        onOpenReservation={onOpenReservation}
      />

      {/* 7. Gallery Preview */}
      <GalleryPreview
        onSelectItem={onSelectGalleryItem}
      />

      {/* 8. Community Reflections & Reviews */}
      <Testimonials />

      {/* 9. Reservation CTA */}
      <ReservationSection
        onOpenReservation={onOpenReservation}
        onSuccess={onSuccess}
      />
    </motion.div>
  );
};
