import { useState, useEffect, useCallback } from 'react';
import { Dialog, DialogContent, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/i18n/LanguageContext';
import { SEO } from '@/components/SEO';
import { getBreadcrumbSchema } from '@/lib/structuredData';
import { PageHero } from '@/components/PageHero';

import { motion, AnimatePresence } from 'framer-motion';

// Import gallery images
import kidsRoom1 from '@/assets/gallery/retouched/kids-room-1.jpg.asset.json';
import kidsRoom2 from '@/assets/gallery/treated/kids-room-2.jpg.asset.json';
import kidsRoom3 from '@/assets/gallery/retouched/kids-room-3.jpg.asset.json';
import kidsRoom4 from '@/assets/gallery/treated/kids-room-4.jpg.asset.json';
import kidsRoom5 from '@/assets/gallery/retouched/kids-room-5.jpg.asset.json';
import kidsRoom6 from '@/assets/gallery/treated/kids-room-6.jpg.asset.json';
import kidsRoom7 from '@/assets/gallery/retouched/kids-room-7.jpg.asset.json';
import familyHome3 from '@/assets/gallery/treated/family-home-3.jpg.asset.json';
import familyHome4 from '@/assets/gallery/retouched/family-home-4.jpg.asset.json';
import familyHome5 from '@/assets/gallery/retouched/family-home-5.jpg.asset.json';
import familyHome7 from '@/assets/gallery/retouched/family-home-7.jpg.asset.json';
import familyHome8 from '@/assets/gallery/treated/family-home-8.jpg.asset.json';
import familyHome9 from '@/assets/gallery/treated/family-home-9.jpg.asset.json';
import familyHome10 from '@/assets/gallery/treated/family-home-10.jpg.asset.json';
import familyHome11 from '@/assets/gallery/treated/family-home-11.jpg.asset.json';
import lisbonApt1 from '@/assets/gallery/treated/lisbon-apt-1.jpg.asset.json';
import lisbonApt2 from '@/assets/gallery/treated/lisbon-apt-2.jpg.asset.json';
import lisbonApt3 from '@/assets/gallery/treated/lisbon-apt-3.jpg.asset.json';
import lisbonApt4 from '@/assets/gallery/treated/lisbon-apt-4.jpg.asset.json';
import lisbonApt5 from '@/assets/gallery/treated/lisbon-apt-5.jpg.asset.json';
import lisbonApt6 from '@/assets/gallery/retouched/lisbon-apt-6.jpg.asset.json';
import riverApt1 from '@/assets/gallery/treated/river-apt-1.jpg.asset.json';
import riverApt2 from '@/assets/gallery/treated/river-apt-2.jpg.asset.json';
import riverApt3 from '@/assets/gallery/retouched/river-apt-3.jpg.asset.json';
import riverApt4 from '@/assets/gallery/retouched/river-apt-4.jpg.asset.json';
import riverApt5 from '@/assets/gallery/retouched/river-apt-5.jpg.asset.json';
import familyWhatsApp from '@/assets/gallery/treated/family-whatsapp-20240417.jpg.asset.json';
import family1161 from '@/assets/gallery/treated/img_1161.jpg.asset.json';
import family1165 from '@/assets/gallery/treated/img_1165.jpg.asset.json';
import river6828 from '@/assets/gallery/retouched/img_6828.jpg.asset.json';
import river6837 from '@/assets/gallery/treated/img_6837.jpg.asset.json';
import kids140141 from '@/assets/gallery/treated/img_20250703_140141.jpg.asset.json';
import kids140216 from '@/assets/gallery/retouched/img_20250703_140216.jpg.asset.json';
import kids140306 from '@/assets/gallery/retouched/img_20250703_140306_edit_22589737080496.jpg.asset.json';
import kids140341 from '@/assets/gallery/treated/img_20250703_140341.jpg.asset.json';
import kids153718 from '@/assets/gallery/treated/img_20260807_153718_edit_366031121847452.jpg.asset.json';
import kids153103 from '@/assets/gallery/retouched/img_20261105_153103.jpg.asset.json';
import kids153115 from '@/assets/gallery/treated/img_20261105_153115.jpg.asset.json';

const galleries = {
  kidsRooms: [
    { src: kids140141.url, caption: "Kids' Room Design 9" },
    { src: kids140216.url, caption: "Kids' Room Design 10" },
    { src: kids140306.url, caption: "Kids' Room Design 11" },
    { src: kids140341.url, caption: "Kids' Room Design 12" },
    { src: kids153718.url, caption: "Kids' Room Design 13" },
    { src: kidsRoom1.url, caption: "Kids' Room Design 1" },
    { src: kidsRoom2.url, caption: "Kids' Room Design 2" },
    { src: kidsRoom3.url, caption: "Kids' Room Design 3" },
    { src: kidsRoom4.url, caption: "Kids' Room Design 4" },
    { src: kidsRoom5.url, caption: "Kids' Room Design 5" },
    { src: kidsRoom6.url, caption: "Kids' Room Design 6" },
    { src: kidsRoom7.url, caption: "Kids' Room Design 7" },
    { src: kids153103.url, caption: "Kids' Room Design 14" },
    { src: kids153115.url, caption: "Kids' Room Design 15" },
  ],
  familyHome: [
    { src: family1161.url, caption: 'Family Home Interior 13' },
    { src: family1165.url, caption: 'Family Home Interior 14' },
    { src: familyHome11.url, caption: 'Family Home Interior 11' },
    { src: familyHome3.url, caption: 'Family Home Interior 3' },
    { src: familyHome4.url, caption: 'Family Home Interior 4' },
    { src: familyHome5.url, caption: 'Family Home Interior 5' },
    { src: familyHome7.url, caption: 'Family Home Interior 7' },
    { src: familyHome8.url, caption: 'Family Home Interior 8' },
    { src: familyHome9.url, caption: 'Family Home Interior 9' },
    { src: familyHome10.url, caption: 'Family Home Interior 10' },
    { src: familyWhatsApp.url, caption: 'Family Home Interior 12' },
  ],
  lisbon: [
    { src: lisbonApt1.url, caption: 'Lisbon Apartment 1' },
    { src: lisbonApt2.url, caption: 'Lisbon Apartment 2' },
    { src: lisbonApt3.url, caption: 'Lisbon Apartment 3' },
    { src: lisbonApt4.url, caption: 'Lisbon Apartment 4' },
    { src: lisbonApt5.url, caption: 'Lisbon Apartment 5' },
    { src: lisbonApt6.url, caption: 'Lisbon Apartment 6' },
  ],
  river: [
    { src: river6828.url, caption: 'River Apartment 6' },
    { src: riverApt1.url, caption: 'River Apartment 1' },
    { src: riverApt2.url, caption: 'River Apartment 2' },
    { src: riverApt3.url, caption: 'River Apartment 3' },
    { src: riverApt4.url, caption: 'River Apartment 4' },
    { src: riverApt5.url, caption: 'River Apartment 5' },
    { src: river6837.url, caption: 'River Apartment 7' },
  ],
};

export const Work = () => {
  const { t, locale } = useLanguage();
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentImage, setCurrentImage] = useState<{ src: string; caption: string } | null>(null);
  const [currentGallery, setCurrentGallery] = useState<{ src: string; caption: string }[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [imageLoading, setImageLoading] = useState(false);
  const [touchStart, setTouchStart] = useState(0);
  const [touchEnd, setTouchEnd] = useState(0);

  const openLightbox = (images: { src: string; caption: string }[], index: number) => {
    setCurrentGallery(images);
    setCurrentIndex(index);
    setCurrentImage(images[index]);
    setLightboxOpen(true);
    setImageLoading(true);
  };

  const closeLightbox = useCallback(() => {
    setLightboxOpen(false);
    setCurrentImage(null);
    setCurrentGallery([]);
  }, []);

  const goToNext = useCallback(() => {
    setCurrentIndex(prev => {
      const nextIndex = (prev + 1) % currentGallery.length;
      setCurrentImage(currentGallery[nextIndex]);
      setImageLoading(true);
      return nextIndex;
    });
  }, [currentGallery]);

  const goToPrevious = useCallback(() => {
    setCurrentIndex(prev => {
      const prevIndex = (prev - 1 + currentGallery.length) % currentGallery.length;
      setCurrentImage(currentGallery[prevIndex]);
      setImageLoading(true);
      return prevIndex;
    });
  }, [currentGallery]);

  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStart(e.targetTouches[0].clientX);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const handleTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > 50;
    const isRightSwipe = distance < -50;
    
    if (isLeftSwipe) {
      goToNext();
    } else if (isRightSwipe) {
      goToPrevious();
    }
    setTouchStart(0);
    setTouchEnd(0);
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!lightboxOpen) return;
      
      if (e.key === 'ArrowRight') {
        goToNext();
      } else if (e.key === 'ArrowLeft') {
        goToPrevious();
      } else if (e.key === 'Escape') {
        closeLightbox();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [lightboxOpen, goToNext, goToPrevious, closeLightbox]);

  const metaDescription = locale === 'pt'
    ? 'Portfólio de projetos de design de interiores para famílias. Veja casas, apartamentos e quartos de crianças projetados pelo Atelier Casa Mãe.'
    : 'Portfolio of interior design projects for families. See homes, apartments and children\'s rooms designed by Atelier Casa Mãe.';

  const breadcrumbSchema = getBreadcrumbSchema([
    { name: 'Home', url: typeof window !== 'undefined' ? window.location.origin : '' },
    { name: locale === 'pt' ? 'Portfólio' : 'Work', url: typeof window !== 'undefined' ? window.location.href : '' }
  ]);

  const Gallery = ({ images }: { images: typeof galleries.kidsRooms }) => (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {images.map((image, idx) => (
        <motion.div
          key={idx}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-10% 0px' }}
          transition={{ duration: 0.8, delay: Math.min(idx * 0.06, 0.5), ease: [0.22, 1, 0.36, 1] }}
          whileHover={{ y: -6 }}
          className="group relative overflow-hidden rounded-2xl shadow-lg cursor-pointer hover:shadow-2xl"
          onClick={() => openLightbox(images, idx)}
        >
          <img
            src={image.src}
            alt={image.caption}
            className="w-full h-80 object-cover img-zoom"
            loading="lazy"
          />
          {/* Specimen label — slides in on hover */}
          <div className="absolute top-4 left-4 bg-background/90 backdrop-blur px-3 py-1 rounded-full font-mono text-[10px] tracking-[0.2em] uppercase text-foreground translate-x-[-120%] group-hover:translate-x-0 transition-transform duration-500 ease-out">
            {`CM·${String(idx + 1).padStart(3, '0')}`}
          </div>
          {/* Caption */}
          <div className="absolute bottom-0 left-0 right-0 p-5 bg-gradient-to-t from-foreground/80 via-foreground/10 to-transparent opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-500 pointer-events-none">
            <p className="font-mono text-[10px] tracking-[0.2em] uppercase text-background/70 mb-1">2024</p>
            <p className="text-background text-sm">{image.caption}</p>
          </div>
        </motion.div>
      ))}
    </div>
  );

  return (
    <div className="overflow-hidden">
      <div className="container mx-auto px-4 py-12">
      <SEO 
        title={locale === 'pt' ? 'Portfólio' : 'Work'}
        description={metaDescription}
        type="website"
        jsonLd={breadcrumbSchema}
      />

      <div className="mb-14">
        <PageHero
          eyebrow={locale === 'pt' ? 'Portfólio' : 'Portfolio'}
          headline={t.work.title}
          description={t.work.intro}
        />
      </div>

      <Tabs defaultValue="familyHome" className="w-full">
        {/* Mobile: horizontal scroll, Desktop: grid */}
        <div className="mb-8">
          <TabsList className="grid grid-cols-2 md:grid-cols-4 gap-2 p-1.5 h-auto bg-muted/60 rounded-xl">
            <TabsTrigger
              value="familyHome"
              className="px-3 py-2.5 text-xs sm:text-sm font-medium text-center rounded-lg transition-elegant data-[state=active]:bg-background data-[state=active]:shadow-md data-[state=active]:text-primary"
            >
              {t.work.categories.familyHome}
            </TabsTrigger>
            <TabsTrigger
              value="lisbon"
              className="px-3 py-2.5 text-xs sm:text-sm font-medium text-center rounded-lg transition-elegant data-[state=active]:bg-background data-[state=active]:shadow-md data-[state=active]:text-primary"
            >
              {t.work.categories.lisbon}
            </TabsTrigger>
            <TabsTrigger
              value="river"
              className="px-3 py-2.5 text-xs sm:text-sm font-medium text-center rounded-lg transition-elegant data-[state=active]:bg-background data-[state=active]:shadow-md data-[state=active]:text-primary"
            >
              {t.work.categories.river}
            </TabsTrigger>
            <TabsTrigger
              value="kidsRooms"
              className="px-3 py-2.5 text-xs sm:text-sm font-medium text-center rounded-lg transition-elegant data-[state=active]:bg-background data-[state=active]:shadow-md data-[state=active]:text-primary"
            >
              {t.work.categories.kidsRooms}
            </TabsTrigger>
          </TabsList>
        </div>

        <TabsContent value="familyHome">
          <Gallery images={galleries.familyHome} />
        </TabsContent>
        <TabsContent value="lisbon">
          <Gallery images={galleries.lisbon} />
        </TabsContent>
        <TabsContent value="river">
          <Gallery images={galleries.river} />
        </TabsContent>
        <TabsContent value="kidsRooms">
          <Gallery images={galleries.kidsRooms} />
        </TabsContent>
      </Tabs>

      </div>

      {/* Behind the design — technical artifacts revealed on scroll */}
      

      <div className="container mx-auto px-4">
      {/* Lightbox Dialog */}
      <Dialog open={lightboxOpen} onOpenChange={setLightboxOpen}>
        <DialogContent className="max-w-7xl w-full h-[90dvh] md:h-[90vh] p-0 overflow-hidden bg-black/95 gap-0">
          <DialogTitle className="sr-only">
            {locale === 'pt' ? 'Visualizador de imagem' : 'Image viewer'}
          </DialogTitle>
          <DialogDescription className="sr-only">
            {locale === 'pt'
              ? 'Use as setas para navegar e Esc para fechar.'
              : 'Use arrow keys to navigate and Esc to close.'}
          </DialogDescription>
          
          <div 
            className="grid h-full w-full min-h-0 grid-rows-[minmax(0,1fr)_auto]"
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
          >
            {/* Image viewport (row 1) */}
            <div className="relative w-full h-full min-h-0 overflow-hidden flex items-center justify-center">
              {/* Previous button */}
              <Button
                variant="ghost"
                size="icon"
                onClick={goToPrevious}
                className="absolute left-4 top-1/2 -translate-y-1/2 z-50 text-white hover:bg-white/20"
                aria-label="Previous image"
              >
                <ChevronLeft className="h-8 w-8" />
              </Button>

              {/* Spinner */}
              {imageLoading && (
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  <div className="w-10 h-10 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                </div>
              )}

              {/* Image */}
              {currentImage && (
                <img
                  key={currentImage.src}
                  src={currentImage.src}
                  alt={currentImage.caption}
                  className="block max-w-full max-h-full object-contain select-none transition-all duration-500 ease-out"
                  style={{
                    opacity: imageLoading ? 0 : 1,
                    transform: imageLoading ? 'scale(0.98)' : 'scale(1)',
                  }}
                  onLoad={() => setImageLoading(false)}
                  loading="eager"
                  draggable={false}
                />
              )}

              {/* Next button */}
              <Button
                variant="ghost"
                size="icon"
                onClick={goToNext}
                className="absolute right-4 top-1/2 -translate-y-1/2 z-50 text-white hover:bg-white/20"
                aria-label="Next image"
              >
                <ChevronRight className="h-8 w-8" />
              </Button>
            </div>

            {/* Caption row (row 2) - no longer overlays the image */}
            {currentImage && (
              <div className="flex items-center justify-center gap-3 py-2 px-4 text-center text-white/90 bg-black/60 backdrop-blur-sm pb-[env(safe-area-inset-bottom)]">
                <div className="text-sm">
                  {currentImage.caption} ({currentIndex + 1} / {currentGallery.length})
                </div>
                <div className="text-white/60 text-xs md:hidden">
                  {locale === 'pt' ? 'Deslize para navegar' : 'Swipe to navigate'}
                </div>
              </div>
            )}
          </div>
        </DialogContent>
      </Dialog>
      </div>
    </div>
  );
};