import { useState, useEffect, useMemo } from 'react';
import { ZoomIn, X, ChevronLeft, ChevronRight, Search, Camera, Instagram, Film, LayoutGrid, Frame } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLocation, Link } from 'react-router-dom';
import { localPhotos } from '../data/photography';
import SEO from '../components/common/SEO';

const COLLECTIONS = [
  { id: 'all', label: 'All Moments' },
  { id: 'italy', label: 'Italy' },
  { id: 'new york', label: 'New York' },
  { id: 'switzerland', label: 'Switzerland & Alps' },
  { id: 'upstate', label: 'Upstate NY' },
  { id: 'europe', label: 'Europe' },
];

const Photography = () => {
  const photos = localPhotos;
  const [selectedPhotoIndex, setSelectedPhotoIndex] = useState<number | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedCamera, setSelectedCamera] = useState<'All' | 'Fujifilm' | 'Lumix'>('All');
  const [selectedCollection, setSelectedCollection] = useState('all');
  const [viewMode, setViewMode] = useState<'editorial' | 'polaroid'>('polaroid');
  const location = useLocation();

  const [touchStart, setTouchStart] = useState<number | null>(null);
  const [touchEnd, setTouchEnd] = useState<number | null>(null);

  useEffect(() => {
    if (location.hash) {
      const id = location.hash.replace('#', '');
      setTimeout(() => {
        const element = document.getElementById(id);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth', block: 'center' });
          element.classList.add('ring-4', 'ring-primary', 'ring-offset-4', 'ring-offset-background');
          setTimeout(() => element.classList.remove('ring-4', 'ring-primary', 'ring-offset-4', 'ring-offset-background'), 2000);
        }
      }, 500);
    }
  }, [location]);

  const categories = useMemo(() => ['All', ...Array.from(new Set(photos.map(p => p.category)))], [photos]);

  const filteredPhotos = useMemo(() => {
    const query = searchQuery.toLowerCase();
    return photos.filter(photo => {
      const matchesSearch =
        photo.title.toLowerCase().includes(query) ||
        photo.location.toLowerCase().includes(query) ||
        photo.category.toLowerCase().includes(query) ||
        (photo.vibe && photo.vibe.toLowerCase().includes(query)) ||
        (photo.people && photo.people.some(p => p.toLowerCase().includes(query))) ||
        (photo.tags && photo.tags.some(t => t.toLowerCase().includes(query)));
      const matchesCategory = selectedCategory === 'All' || photo.category === selectedCategory;
      const matchesCamera = selectedCamera === 'All' || photo.camera === selectedCamera;

      const locLower = `${photo.location} ${photo.title} ${(photo.tags || []).join(' ')}`.toLowerCase();
      let matchesCollection = true;
      if (selectedCollection === 'italy') {
        matchesCollection = locLower.includes('italy') || locLower.includes('como') || locLower.includes('venice') || locLower.includes('verona') || locLower.includes('taormina') || locLower.includes('palermo') || locLower.includes('catania') || locLower.includes('pompeii');
      } else if (selectedCollection === 'new york') {
        matchesCollection = locLower.includes('new york') || locLower.includes('brooklyn') || locLower.includes('manhattan') || locLower.includes('whitney') || locLower.includes('central park');
      } else if (selectedCollection === 'switzerland') {
        matchesCollection = locLower.includes('switzerland') || locLower.includes('swiss') || locLower.includes('bern') || locLower.includes('thun') || locLower.includes('slovenia') || locLower.includes('bled');
      } else if (selectedCollection === 'upstate') {
        matchesCollection = locLower.includes('upstate') || locLower.includes('watkins glen') || locLower.includes('taughannock') || locLower.includes('montour') || locLower.includes('cold spring');
      } else if (selectedCollection === 'europe') {
        matchesCollection = locLower.includes('paris') || locLower.includes('prague') || locLower.includes('lisbon') || locLower.includes('barcelona') || locLower.includes('budapest') || locLower.includes('berlin') || locLower.includes('edinburgh') || locLower.includes('belgium') || locLower.includes('ghent') || locLower.includes('malta') || locLower.includes('cannes') || locLower.includes('madrid');
      }

      return matchesSearch && matchesCategory && matchesCamera && matchesCollection;
    });
  }, [searchQuery, selectedCategory, selectedCamera, selectedCollection, photos]);

  useEffect(() => {
    if (selectedPhotoIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedPhotoIndex(null);
      } else if (e.key === 'ArrowRight') {
        setSelectedPhotoIndex((prev) => (prev !== null ? (prev + 1) % filteredPhotos.length : null));
      } else if (e.key === 'ArrowLeft') {
        setSelectedPhotoIndex((prev) => (prev !== null ? (prev - 1 + filteredPhotos.length) % filteredPhotos.length : null));
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedPhotoIndex, filteredPhotos.length]);

  const handleNext = (e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    if (selectedPhotoIndex !== null) setSelectedPhotoIndex((selectedPhotoIndex + 1) % filteredPhotos.length);
  };

  const handlePrev = (e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    if (selectedPhotoIndex !== null)
      setSelectedPhotoIndex((selectedPhotoIndex - 1 + filteredPhotos.length) % filteredPhotos.length);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchEnd(null);
    setTouchStart(e.targetTouches[0].clientX);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const handleTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    const minSwipeDistance = 50;
    const distance = touchStart - touchEnd;
    if (distance > minSwipeDistance) {
      handleNext();
    } else if (distance < -minSwipeDistance) {
      handlePrev();
    }
  };

  const getCameraLabel = (camera?: string) =>
    camera === 'Fujifilm' ? 'Fujifilm X-T30 III' : 'Panasonic Lumix G85';

  return (
    <div className="min-h-screen pt-24 pb-16 bg-transparent relative overflow-hidden">
      <SEO
        title="Photography | Niya Shroff (@niya.shots) - Visual Storytelling & Travel"
        description="Curated travel, landscape, city, and portrait photography by Niya Shroff (@niya.shots), shot on Fujifilm X-T30 III and Panasonic Lumix G85."
        path="/photography"
      />

      <div className="container mx-auto px-6 relative z-10 w-full">
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="mb-10">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6 mt-4">
            <div className="inline-flex items-center gap-3 bg-coral/20 px-4 py-1.5 rounded-lg border border-coral/15">
              <Camera className="text-coral" size={16} />
              <span className="text-sm font-serif text-gray-900 dark:text-white font-semibold tracking-wide">@niya.shots</span>
            </div>

            <div className="flex items-center gap-4">
              <a
                href="https://www.instagram.com/niya.shots/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-slate-600 dark:text-slate-300 hover:text-coral transition-colors"
              >
                <Instagram size={14} /> Instagram
              </a>
              <Link
                to="/videography"
                className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-slate-600 dark:text-slate-300 hover:text-coral transition-colors"
              >
                <Film size={14} /> Video Work &rarr;
              </Link>
            </div>
          </div>

          <h1 className="text-4xl md:text-5xl font-serif font-bold text-ink dark:text-white mb-3 tracking-tight">
            Photography &amp; Visual Stories
          </h1>

          <p className="font-serif italic text-slate-600 dark:text-slate-400 text-lg mb-6 max-w-2xl">
            Capturing life&apos;s moments and memories across travel, landscapes, cities, and people.
          </p>

          {/* Equipment Bar */}
          <div className="flex flex-wrap items-center gap-2 mb-8 text-xs font-mono text-slate-600 dark:text-slate-400">
            <span className="uppercase tracking-widest text-slate-400 mr-1">Kit:</span>
            <span className="px-2.5 py-1 rounded-md bg-white/70 dark:bg-white/5 border border-black/5 dark:border-white/10">Fujifilm X-T30 III</span>
            <span className="px-2.5 py-1 rounded-md bg-white/70 dark:bg-white/5 border border-black/5 dark:border-white/10">DJI Osmo Pocket 3</span>
            <span className="px-2.5 py-1 rounded-md bg-white/70 dark:bg-white/5 border border-black/5 dark:border-white/10">Panasonic Lumix G85</span>
          </div>

          {/* Travel Collections */}
          <div className="flex flex-wrap gap-2 mb-6">
            {COLLECTIONS.map((col) => (
              <button
                key={col.id}
                onClick={() => setSelectedCollection(col.id)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-serif transition-all ${
                  selectedCollection === col.id
                    ? 'bg-coral text-white shadow-sm'
                    : 'bg-white/60 dark:bg-white/5 text-slate-600 dark:text-slate-300 border border-black/5 dark:border-white/10 hover:border-coral/40'
                }`}
              >
                {col.label}
              </button>
            ))}
          </div>

          {/* Search, Filters & View Mode */}
          <div className="flex flex-col lg:flex-row gap-4 bg-white/55 dark:bg-[#1D1A22]/55 p-4 border border-black/5 dark:border-white/5 rounded-2xl relative">
            <div className="relative flex-grow w-full">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" size={16} />
              <input
                type="text"
                placeholder="Search by location, title, mood..."
                aria-label="Search photographs"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-background border border-black/10 dark:border-white/10 rounded-xl pl-10 pr-4 py-2.5 text-gray-900 dark:text-white font-sans text-sm focus:outline-none focus:border-coral transition-colors"
              />
            </div>

            <div className="grid grid-cols-2 sm:flex gap-3 w-full lg:w-auto items-center">
              <div className="relative flex-1 sm:min-w-[150px]">
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  aria-label="Filter by category"
                  className="w-full bg-background border border-black/10 dark:border-white/10 rounded-xl pl-4 pr-8 py-2.5 text-gray-900 dark:text-white font-serif text-sm appearance-none focus:outline-none focus:border-coral transition-colors cursor-pointer capitalize"
                >
                  {categories.map((category) => (
                    <option key={category} value={category}>
                      {category === 'All' ? 'All Categories' : category}
                    </option>
                  ))}
                </select>
                <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">▼</div>
              </div>

              <div className="relative flex-1 sm:min-w-[160px]">
                <select
                  value={selectedCamera}
                  onChange={(e) => setSelectedCamera(e.target.value as 'All' | 'Fujifilm' | 'Lumix')}
                  aria-label="Filter by camera"
                  className="w-full bg-background border border-black/10 dark:border-white/10 rounded-xl pl-4 pr-8 py-2.5 text-gray-900 dark:text-white font-serif text-sm appearance-none focus:outline-none focus:border-coral transition-colors cursor-pointer"
                >
                  <option value="All">All Cameras</option>
                  <option value="Fujifilm">Fujifilm X-T30 III</option>
                  <option value="Lumix">Panasonic Lumix G85</option>
                </select>
                <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">▼</div>
              </div>

              <div className="col-span-2 sm:col-span-1 flex items-center bg-background border border-black/10 dark:border-white/10 rounded-xl p-1">
                <button
                  type="button"
                  onClick={() => setViewMode('editorial')}
                  aria-label="Editorial gallery view"
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-serif transition-colors ${
                    viewMode === 'editorial' ? 'bg-coral text-white' : 'text-slate-600 dark:text-slate-300'
                  }`}
                >
                  <LayoutGrid size={13} /> Gallery
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('polaroid')}
                  aria-label="Polaroid archive view"
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-serif transition-colors ${
                    viewMode === 'polaroid' ? 'bg-coral text-white' : 'text-slate-600 dark:text-slate-300'
                  }`}
                >
                  <Frame size={13} /> Polaroid
                </button>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Gallery */}
        {viewMode === 'editorial' ? (
          <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
            {filteredPhotos.length > 0 ? (
              filteredPhotos.map((photo, index) => (
                <motion.figure
                  key={photo.id}
                  id={`photo-${photo.id}`}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: (index % 9) * 0.04 }}
                  className="break-inside-avoid group relative overflow-hidden rounded-2xl bg-black/5 dark:bg-white/5 border border-black/5 dark:border-white/10 cursor-pointer shadow-sm"
                  onClick={() => setSelectedPhotoIndex(index)}
                >
                  <img
                    src={photo.url}
                    alt={`${photo.title} - ${photo.location}`}
                    loading={index < 6 ? 'eager' : 'lazy'}
                    decoding="async"
                    className="w-full h-auto block transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                  <figcaption className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-5">
                    <span className="font-mono text-[10px] uppercase tracking-widest text-white/75 mb-1">
                      {photo.location || photo.category}
                    </span>
                    <h3 className="text-lg font-serif font-semibold text-white mb-1">{photo.title}</h3>
                    <div className="flex items-center justify-between text-[11px] text-white/80">
                      <span>{getCameraLabel(photo.camera)}</span>
                      <span className="inline-flex items-center gap-1">
                        <ZoomIn size={12} /> View
                      </span>
                    </div>
                  </figcaption>
                </motion.figure>
              ))
            ) : (
              <div className="col-span-full text-center py-20 text-slate-500 font-serif italic">
                No photographs found matching that query.
              </div>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredPhotos.length > 0 ? (
              filteredPhotos.map((photo, index) => (
                <motion.div
                  key={photo.id}
                  id={`photo-${photo.id}`}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: (index % 9) * 0.05 }}
                  className={`polaroid-frame cursor-pointer mb-2 break-inside-avoid
                      ${index % 3 === 0 ? 'rotate-[-1.5deg]' : index % 3 === 1 ? 'rotate-[1deg]' : 'rotate-[-0.5deg]'}
                      hover:rotate-0 hover:scale-[1.02] transition-all duration-300
                  `}
                  onClick={() => setSelectedPhotoIndex(index)}
                >
                  <div className="relative overflow-hidden group">
                    <img
                      src={photo.url}
                      alt={`${photo.title} - ${photo.location}`}
                      loading={index < 6 ? 'eager' : 'lazy'}
                      decoding="async"
                      className="w-full h-auto block"
                    />
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
                      <h3 className="text-lg font-bold font-serif text-white mb-1">{photo.title}</h3>
                      <p className="text-xs font-sans text-coral mb-0.5">{photo.location || photo.category}</p>
                      <p className="text-[10px] font-sans text-slate-300 mb-2">Shot on {getCameraLabel(photo.camera)}</p>
                      <div className="flex items-center text-white/80 text-[11px] font-sans">
                        <ZoomIn size={12} className="mr-1" />
                        View Photograph
                      </div>
                    </div>
                  </div>
                  <div className="polaroid-caption">{photo.title}</div>
                </motion.div>
              ))
            ) : (
              <div className="col-span-full text-center py-20 text-slate-500 font-serif italic">
                No photographs found matching that query.
              </div>
            )}
          </div>
        )}

        {/* Lightbox */}
        <AnimatePresence>
          {selectedPhotoIndex !== null && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm select-none"
              onClick={() => setSelectedPhotoIndex(null)}
              onTouchStart={handleTouchStart}
              onTouchMove={handleTouchMove}
              onTouchEnd={handleTouchEnd}
            >
              <button
                className="absolute top-6 right-6 p-2 text-white/70 hover:text-white rounded-full hover:bg-white/5 transition-colors z-50 focus:outline-none"
                aria-label="Close lightbox"
                onClick={() => setSelectedPhotoIndex(null)}
              >
                <X size={32} />
              </button>

              <button
                className="absolute left-6 top-1/2 transform -translate-y-1/2 p-2 text-white/70 hover:text-white rounded-full hover:bg-white/5 transition-colors z-50 hidden md:block"
                aria-label="Previous photograph"
                onClick={handlePrev}
              >
                <ChevronLeft size={48} />
              </button>

              <button
                className="absolute right-6 top-1/2 transform -translate-y-1/2 p-2 text-white/70 hover:text-white rounded-full hover:bg-white/5 transition-colors z-50 hidden md:block"
                aria-label="Next photograph"
                onClick={handleNext}
              >
                <ChevronRight size={48} />
              </button>

              <motion.div
                key={selectedPhotoIndex}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="relative max-w-5xl max-h-[85vh] w-full flex flex-col items-center justify-center p-2"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="relative inline-block border border-black/10 dark:border-white/10 p-3 bg-white dark:bg-[#1D1A22] shadow-2xl rounded-sm">
                  <img
                    src={filteredPhotos[selectedPhotoIndex].url}
                    alt={filteredPhotos[selectedPhotoIndex].title}
                    loading="eager"
                    decoding="async"
                    className="max-w-full max-h-[70vh] object-contain shadow-md relative z-10"
                  />
                </div>

                <div className="mt-6 text-center text-white">
                  <h3 className="font-serif text-2xl font-bold mb-1">{filteredPhotos[selectedPhotoIndex].title}</h3>
                  <p className="text-coral font-sans text-sm italic mb-1">
                    {filteredPhotos[selectedPhotoIndex].location || filteredPhotos[selectedPhotoIndex].category}
                  </p>
                  <p className="text-slate-400 font-sans text-xs">
                    Shot on {getCameraLabel(filteredPhotos[selectedPhotoIndex].camera)}
                  </p>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default Photography;
