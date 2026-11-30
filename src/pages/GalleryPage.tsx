import { useEffect, useRef, useState } from 'react';
import { ImagePlus, Trash2, Upload, X } from 'lucide-react';
import { GALLERY_PHOTOS, GalleryPhoto } from '../data/hotelData';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { OptimizedImage } from '../components/OptimizedImage';

interface GalleryPageProps {
  onNavigate: (path: string) => void;
}

type GalleryCategory = 'All' | GalleryPhoto['category'];

interface CustomGalleryPhoto extends GalleryPhoto {
  isCustom: true;
}

const CATEGORIES: GalleryCategory[] = [
  'All',
  'Property & Pool',
  'Rooms & Suites',
  'Dining',
  'Rushikonda & Vizag',
];

const UPLOAD_CATEGORIES: GalleryPhoto['category'][] = [
  'Property & Pool',
  'Rooms & Suites',
  'Dining',
  'Rushikonda & Vizag',
];

const CUSTOM_PHOTOS_STORAGE_KEY = 'siera_custom_gallery_photos_v1';

function loadSavedPhotos(): CustomGalleryPhoto[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(CUSTOM_PHOTOS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item): item is CustomGalleryPhoto =>
        Boolean(item?.id && item?.src && item?.caption && item?.category)
    );
  } catch {
    return [];
  }
}

async function compressImageToDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Could not read the selected image file.'));
    reader.onload = () => {
      const result = reader.result;
      if (typeof result !== 'string') {
        reject(new Error('Invalid image file format.'));
        return;
      }

      const img = new Image();
      img.onerror = () => resolve(result);
      img.onload = () => {
        const maxDim = 1400;
        const scale = Math.min(1, maxDim / Math.max(img.width || maxDim, img.height || maxDim));
        const width = Math.max(1, Math.round(img.width * scale));
        const height = Math.max(1, Math.round(img.height * scale));
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(result);
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);
        try {
          resolve(canvas.toDataURL('image/jpeg', 0.84));
        } catch {
          resolve(result);
        }
      };
      img.src = result;
    };
    reader.readAsDataURL(file);
  });
}

export function GalleryPage({ onNavigate }: GalleryPageProps) {
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>('All');
  const [lightboxPhoto, setLightboxPhoto] = useState<GalleryPhoto | null>(null);
  const [customPhotos, setCustomPhotos] = useState<CustomGalleryPhoto[]>(() => loadSavedPhotos());

  // Add Photo modal state
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [draftCaption, setDraftCaption] = useState('');
  const [draftCategory, setDraftCategory] = useState<GalleryPhoto['category']>('Property & Pool');
  const [draftPreviewUrl, setDraftPreviewUrl] = useState<string | null>(null);
  const [formError, setFormError] = useState<string | null>(null);
  const [isProcessingFile, setIsProcessingFile] = useState(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(CUSTOM_PHOTOS_STORAGE_KEY, JSON.stringify(customPhotos));
    } catch {
      // Ignore storage quota errors cleanly
    }
  }, [customPhotos]);

  useEffect(() => {
    if (!lightboxPhoto && !isAddModalOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxPhoto(null);
        setIsAddModalOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxPhoto, isAddModalOpen]);

  const allPhotos: (GalleryPhoto & { isCustom?: true })[] = [...customPhotos, ...GALLERY_PHOTOS];
  const visiblePhotos =
    activeCategory === 'All'
      ? allPhotos
      : allPhotos.filter((p) => p.category === activeCategory);

  const resetModalDraft = () => {
    setDraftCaption('');
    setDraftCategory('Property & Pool');
    setDraftPreviewUrl(null);
    setFormError(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleOpenAddModal = () => {
    resetModalDraft();
    setIsAddModalOpen(true);
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setFormError('Please select a valid image file (JPG, PNG, or WebP).');
      return;
    }

    setFormError(null);
    setIsProcessingFile(true);
    try {
      const dataUrl = await compressImageToDataUrl(file);
      setDraftPreviewUrl(dataUrl);
      if (!draftCaption.trim()) {
        const cleanName = file.name.replace(/\.[^.]+$/, '').replace(/[_-]+/g, ' ').trim();
        if (cleanName) {
          setDraftCaption(cleanName.charAt(0).toUpperCase() + cleanName.slice(1));
        }
      }
    } catch (err) {
      setFormError(err instanceof Error ? err.message : 'Unable to load the selected photo.');
    } finally {
      setIsProcessingFile(false);
    }
  };

  const handleSavePhoto = (e: React.FormEvent) => {
    e.preventDefault();
    if (!draftPreviewUrl) {
      setFormError('Please choose a photo file to upload.');
      return;
    }
    const cleanCaption = draftCaption.trim();
    if (!cleanCaption) {
      setFormError('Please enter a short caption for the photo.');
      return;
    }

    const newPhoto: CustomGalleryPhoto = {
      id: `custom-${Date.now()}`,
      src: draftPreviewUrl,
      alt: `${cleanCaption} — SIERA BEACH HOTEL, Rushikonda`,
      caption: cleanCaption,
      category: draftCategory,
      isCustom: true,
    };

    setCustomPhotos((prev) => [newPhoto, ...prev]);
    if (activeCategory !== 'All' && activeCategory !== draftCategory) {
      setActiveCategory('All');
    }
    setIsAddModalOpen(false);
    resetModalDraft();
  };

  const handleRemoveCustomPhoto = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setCustomPhotos((prev) => prev.filter((p) => p.id !== id));
    if (lightboxPhoto?.id === id) {
      setLightboxPhoto(null);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-8">
      <div className="space-y-4">
        <Breadcrumbs
          items={[{ label: 'Home', to: '/' }, { label: 'Gallery' }]}
          onNavigate={onNavigate}
        />

        <div className="space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold text-[#0B6E75]">Visual Tour</p>
              <h1 className="mt-1 font-display text-3xl sm:text-5xl font-semibold text-[#11242B]">
                SIERA BEACH HOTEL Photo Gallery
              </h1>
              <p className="mt-3 text-sm sm:text-base text-[#425A63] max-w-2xl">
                Explore our accommodations, swimming pool courtyard, morning breakfast service, and the surrounding Rushikonda coastline.
              </p>
            </div>

            <button
              type="button"
              onClick={handleOpenAddModal}
              className="min-h-[44px] px-4 py-2 rounded-xl bg-[#0B6E75] hover:bg-[#08545A] text-white text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap shrink-0 self-start sm:self-end cursor-pointer"
            >
              <ImagePlus className="w-4 h-4" aria-hidden="true" />
              <span>Add Photo</span>
            </button>
          </div>

          <div
            role="group"
            aria-label="Filter gallery photos"
            className="inline-flex flex-wrap gap-1.5 p-1 bg-[#EDF2F4] rounded-xl"
          >
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`min-h-[40px] px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                  activeCategory === cat
                    ? 'bg-white text-[#11242B] shadow-sm'
                    : 'text-[#4A636C] hover:text-[#11242B]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {visiblePhotos.map((photo) => (
          <figure
            key={photo.id}
            className="bg-white border border-[#DCE4E6] rounded-2xl overflow-hidden group flex flex-col"
          >
            <button
              type="button"
              onClick={() => setLightboxPhoto(photo)}
              aria-label={`Open full view: ${photo.caption}`}
              className="w-full text-left cursor-pointer block"
            >
              <div className="aspect-[4/3] bg-[#EBF0F2] overflow-hidden">
                <OptimizedImage
                  src={photo.src}
                  alt={photo.alt}
                  objectPosition={photo.objectPosition || 'object-center'}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
              </div>
            </button>
            <figcaption className="p-4 flex items-start justify-between gap-3">
              <button
                type="button"
                onClick={() => setLightboxPhoto(photo)}
                className="text-left cursor-pointer flex-1 min-w-0"
              >
                <span className="text-[11px] font-medium text-[#0B6E75] block">
                  {photo.category}
                  {photo.isCustom ? ' · Added Photo' : ''}
                </span>
                <span className="text-sm font-medium text-[#11242B] mt-0.5 block">
                  {photo.caption}
                </span>
              </button>

              {photo.isCustom && (
                <button
                  type="button"
                  onClick={(e) => handleRemoveCustomPhoto(photo.id, e)}
                  aria-label={`Remove added photo: ${photo.caption}`}
                  className="min-w-[36px] min-h-[36px] rounded-lg text-[#6A7F86] hover:text-[#B91C1C] hover:bg-[#FEE2E2]/60 inline-flex items-center justify-center shrink-0 cursor-pointer transition-colors"
                >
                  <Trash2 className="w-4 h-4" aria-hidden="true" />
                </button>
              )}
            </figcaption>
          </figure>
        ))}
      </div>

      {/* Add Photo Modal */}
      {isAddModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="add-photo-modal-title"
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setIsAddModalOpen(false)}
        >
          <div
            className="bg-white rounded-2xl max-w-lg w-full overflow-hidden shadow-2xl border border-[#DCE4E6]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-4 border-b border-[#E6ECEE]">
              <h2
                id="add-photo-modal-title"
                className="font-display text-xl font-semibold text-[#11242B]"
              >
                Add Photo to Gallery
              </h2>
              <button
                type="button"
                onClick={() => setIsAddModalOpen(false)}
                aria-label="Close add photo dialog"
                className="min-w-[40px] min-h-[40px] rounded-xl hover:bg-[#F2F6F7] inline-flex items-center justify-center text-[#11242B] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSavePhoto} className="p-5 space-y-4">
              <div>
                <label
                  htmlFor="gallery-photo-upload"
                  className="block text-xs font-semibold text-[#2B4B55] mb-1.5"
                >
                  Select Image File
                </label>
                <input
                  ref={fileInputRef}
                  id="gallery-photo-upload"
                  type="file"
                  accept="image/*"
                  onChange={handleFileChange}
                  className="sr-only"
                />
                <label
                  htmlFor="gallery-photo-upload"
                  className="flex flex-col items-center justify-center gap-2 border-2 border-dashed border-[#C7D5D9] hover:border-[#0B6E75] rounded-xl p-5 bg-[#F8FAFB] cursor-pointer transition-colors text-center"
                >
                  {draftPreviewUrl ? (
                    <div className="w-full aspect-[16/10] rounded-lg overflow-hidden bg-[#EBF0F2]">
                      <img
                        src={draftPreviewUrl}
                        alt="Selected upload preview"
                        className="w-full h-full object-cover"
                      />
                    </div>
                  ) : (
                    <>
                      <Upload className="w-6 h-6 text-[#0B6E75]" aria-hidden="true" />
                      <span className="text-sm font-medium text-[#11242B]">
                        {isProcessingFile ? 'Preparing image preview...' : 'Click to choose a photo'}
                      </span>
                      <span className="text-xs text-[#5A757E]">JPG, PNG, or WebP from your device</span>
                    </>
                  )}
                </label>
              </div>

              <div>
                <label
                  htmlFor="gallery-photo-category"
                  className="block text-xs font-semibold text-[#2B4B55] mb-1.5"
                >
                  Category
                </label>
                <select
                  id="gallery-photo-category"
                  value={draftCategory}
                  onChange={(e) => setDraftCategory(e.target.value as GalleryPhoto['category'])}
                  className="w-full min-h-[44px] px-3.5 rounded-xl border border-[#DCE4E6] bg-white text-sm text-[#11242B] focus:outline-none focus:ring-2 focus:ring-[#0B6E75]"
                >
                  {UPLOAD_CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="gallery-photo-caption"
                  className="block text-xs font-semibold text-[#2B4B55] mb-1.5"
                >
                  Photo Caption
                </label>
                <input
                  id="gallery-photo-caption"
                  type="text"
                  value={draftCaption}
                  onChange={(e) => setDraftCaption(e.target.value)}
                  placeholder="E.g. Sunset balcony view from Suite Room"
                  maxLength={90}
                  className="w-full min-h-[44px] px-3.5 rounded-xl border border-[#DCE4E6] bg-white text-sm text-[#11242B] placeholder:text-[#7E969E] focus:outline-none focus:ring-2 focus:ring-[#0B6E75]"
                />
              </div>

              {formError && (
                <p role="alert" className="text-xs font-medium text-[#B91C1C]">
                  {formError}
                </p>
              )}

              <div className="flex items-center justify-end gap-3 pt-2 border-t border-[#EBF0F2]">
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="min-h-[44px] px-4 py-2 rounded-xl border border-[#DCE4E6] hover:bg-[#F4F7F8] text-sm font-semibold text-[#11242B] cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isProcessingFile}
                  className="min-h-[44px] px-5 py-2 rounded-xl bg-[#0B6E75] hover:bg-[#08545A] disabled:opacity-60 text-white text-sm font-semibold cursor-pointer"
                >
                  Save to Gallery
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Lightbox Modal */}
      {lightboxPhoto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightboxPhoto.caption}
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setLightboxPhoto(null)}
        >
          <div
            className="bg-white rounded-2xl max-w-4xl w-full overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-[#E6ECEE]">
              <p className="text-sm font-semibold text-[#11242B] truncate pr-4">
                {lightboxPhoto.caption}
              </p>
              <button
                type="button"
                onClick={() => setLightboxPhoto(null)}
                aria-label="Close photo preview"
                className="min-w-[40px] min-h-[40px] rounded-xl hover:bg-[#F2F6F7] inline-flex items-center justify-center text-[#11242B] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="aspect-[16/10] bg-[#11242B]">
              <OptimizedImage
                src={lightboxPhoto.src}
                alt={lightboxPhoto.alt}
                className="w-full h-full object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
