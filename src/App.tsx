import React, { useState } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'motion/react';

import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { ScrollToTop } from './components/ScrollToTop';

// Pages
import { HomePage } from './pages/HomePage';
import { ExperiencePage } from './pages/ExperiencePage';
import { StoryPage } from './pages/StoryPage';
import { MenuPage } from './pages/MenuPage';
import { GamingPage } from './pages/GamingPage';
import { CateringPage } from './pages/CateringPage';
import { GalleryPage } from './pages/GalleryPage';
import { ContactPage } from './pages/ContactPage';
import { ReservePage } from './pages/ReservePage';

// Modals & Drawers
import { ReservationModal } from './components/modals/ReservationModal';
import { MenuModal } from './components/modals/MenuModal';
import { StoryModal } from './components/modals/StoryModal';
import { LightboxModal } from './components/modals/LightboxModal';
import { ItemDetailModal } from './components/modals/ItemDetailModal';
import { ToastNotification } from './components/modals/ToastNotification';

import { ReservationType, MenuItem, GalleryItem } from './types';
import { GALLERY_ITEMS } from './data/mockData';

export default function App() {
  const location = useLocation();

  // Modal States
  const [reservationModalOpen, setReservationModalOpen] = useState(false);
  const [reservationType, setReservationType] = useState<ReservationType>('table');

  const [menuModalOpen, setMenuModalOpen] = useState(false);
  const [storyModalOpen, setStoryModalOpen] = useState(false);

  const [selectedGalleryItem, setSelectedGalleryItem] = useState<GalleryItem | null>(null);
  const [selectedMenuItem, setSelectedMenuItem] = useState<MenuItem | null>(null);

  // Toast Notification State
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const handleOpenReservation = (type: ReservationType = 'table') => {
    setReservationType(type);
    setReservationModalOpen(true);
  };

  const handleShowToast = (msg: string) => {
    setToastMessage(msg);
  };

  return (
    <div className="min-h-screen bg-[#F8F4EE] text-[#4A3428] font-sans overflow-x-hidden selection:bg-[#C9986E] selection:text-[#F8F4EE] relative flex flex-col justify-between">
      <ScrollToTop />
      
      {/* Background Atmosphere: Soft Natural Light */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <div className="absolute top-[-10%] right-[-10%] w-[600px] h-[600px] bg-[#EAD9CE] opacity-[0.35] blur-[140px] rounded-full" />
        <div className="absolute bottom-[-20%] left-[-10%] w-[700px] h-[700px] bg-[#EAD9CE] opacity-[0.25] blur-[160px] rounded-full" />
      </div>

      {/* Vertical Editorial Side Label */}
      <div className="hidden xl:flex fixed left-6 top-1/2 -translate-y-1/2 flex-col items-center gap-12 pointer-events-none z-30 opacity-70">
        <span className="text-[10px] uppercase tracking-[0.5em] text-[#C9986E] rotate-180 font-mono font-medium" style={{ writingMode: 'vertical-rl' }}>LIFESTYLE &amp; CHAI</span>
        <div className="w-[1px] h-24 bg-[#C9986E]/30"></div>
        <span className="text-[10px] uppercase tracking-[0.5em] text-[#6B4A35] rotate-180 font-mono font-medium" style={{ writingMode: 'vertical-rl' }}>EXPLORE MOE'Z</span>
      </div>
      
      {/* Fixed Navigation Header */}
      <Header
        onOpenReservation={handleOpenReservation}
        onOpenMenu={() => setMenuModalOpen(true)}
        onOpenStory={() => setStoryModalOpen(true)}
      />

      {/* Main Page Routes with Smooth Animated Transitions */}
      <main className="flex-1 relative z-10">
        <AnimatePresence mode="wait">
          <Routes location={location}>
            <Route
              path="/"
              element={
                <HomePage
                  onOpenReservation={handleOpenReservation}
                  onOpenMenu={() => setMenuModalOpen(true)}
                  onOpenStory={() => setStoryModalOpen(true)}
                  onSelectItem={(item) => setSelectedMenuItem(item)}
                  onSelectGalleryItem={(item) => setSelectedGalleryItem(item)}
                  onSuccess={handleShowToast}
                />
              }
            />

            <Route path="/experience" element={<ExperiencePage />} />

            <Route path="/story" element={<StoryPage />} />

            <Route
              path="/menu"
              element={<MenuPage onSelectItem={(item) => setSelectedMenuItem(item)} />}
            />

            <Route path="/gaming" element={<GamingPage />} />

            <Route
              path="/catering"
              element={<CateringPage onSuccess={handleShowToast} />}
            />

            <Route
              path="/gallery"
              element={
                <GalleryPage
                  onSelectGalleryItem={(item) => setSelectedGalleryItem(item)}
                />
              }
            />

            <Route
              path="/contact"
              element={<ContactPage onSuccess={handleShowToast} />}
            />

            <Route
              path="/reserve"
              element={
                <ReservePage
                  initialType={reservationType}
                  onSuccess={handleShowToast}
                />
              }
            />
          </Routes>
        </AnimatePresence>
      </main>

      {/* Luxury Footer */}
      <Footer
        onOpenReservation={handleOpenReservation}
        onOpenMenu={() => setMenuModalOpen(true)}
        onOpenStory={() => setStoryModalOpen(true)}
        onSuccess={handleShowToast}
      />

      {/* MODALS & DRAWERS */}
      <ReservationModal
        isOpen={reservationModalOpen}
        initialType={reservationType}
        onClose={() => setReservationModalOpen(false)}
        onSuccess={handleShowToast}
      />

      <MenuModal
        isOpen={menuModalOpen}
        onClose={() => setMenuModalOpen(false)}
        onSelectItem={(item) => setSelectedMenuItem(item)}
        onReserve={() => handleOpenReservation('table')}
      />

      <StoryModal
        isOpen={storyModalOpen}
        onClose={() => setStoryModalOpen(false)}
        onReserve={() => handleOpenReservation('table')}
      />

      <LightboxModal
        item={selectedGalleryItem}
        items={GALLERY_ITEMS}
        onClose={() => setSelectedGalleryItem(null)}
        onSelect={(item) => setSelectedGalleryItem(item)}
      />

      <ItemDetailModal
        item={selectedMenuItem}
        onClose={() => setSelectedMenuItem(null)}
        onReserve={() => handleOpenReservation('table')}
      />

      {/* Floating Toast Notification */}
      <ToastNotification
        message={toastMessage}
        onClose={() => setToastMessage(null)}
      />
    </div>
  );
}
