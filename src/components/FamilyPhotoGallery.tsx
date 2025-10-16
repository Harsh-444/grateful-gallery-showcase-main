import { useState, useEffect } from "react";
import { PhotoModal } from "./PhotoModal";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight, Play, Pause } from "lucide-react";
import gallery1 from "@/assets/gallery-1.jpg";
import gallery2 from "@/assets/gallery-2.jpg";
import gallery3 from "@/assets/gallery-3.jpg";
import gallery4 from "@/assets/gallery-4.jpg";

const galleryImages = [gallery1, gallery2, gallery3, gallery4];

const imageDescriptions = [
  "Family gathering - celebrating life's beautiful moments together",
  "Professional achievements - making the family proud",
  "Peaceful moments - finding joy in nature's beauty",
  "Family celebrations - creating memories that last forever"
];

export function FamilyPhotoGallery() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [selectedImage, setSelectedImage] = useState<string>("");
  const [selectedIndex, setSelectedIndex] = useState<number>(0);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Auto-slide functionality
  useEffect(() => {
    if (!isAutoPlaying) return;
    
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % galleryImages.length);
    }, 4000);

    return () => clearInterval(interval);
  }, [isAutoPlaying]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % galleryImages.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + galleryImages.length) % galleryImages.length);
  };

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
  };

  const toggleAutoPlay = () => {
    setIsAutoPlaying(!isAutoPlaying);
  };

  const openModal = (image: string, index: number) => {
    setSelectedImage(image);
    setSelectedIndex(index);
    setIsModalOpen(true);
    setIsAutoPlaying(false); // Pause auto-play when modal opens
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setIsAutoPlaying(true); // Resume auto-play when modal closes
  };

  const navigateImage = (direction: 'prev' | 'next') => {
    let newIndex;
    if (direction === 'prev') {
      newIndex = selectedIndex === 0 ? galleryImages.length - 1 : selectedIndex - 1;
    } else {
      newIndex = selectedIndex === galleryImages.length - 1 ? 0 : selectedIndex + 1;
    }
    setSelectedIndex(newIndex);
    setSelectedImage(galleryImages[newIndex]);
  };

  return (
    <section className="py-20 px-4 max-w-6xl mx-auto">
      <div className="text-center mb-16 animate-fade-in">
        <h2 className="text-4xl font-bold mb-4 text-foreground">Family Photo Gallery</h2>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Precious moments and cherished memories of our beloved Kanji uncle and Nirmala didi
        </p>
      </div>

      {/* Main Carousel */}
      <div className="relative mb-12 carousel-container rounded-2xl overflow-hidden warm-shadow">
        <div className="aspect-[16/9] relative">
          <div
            className="carousel-track h-full"
            style={{ transform: `translateX(-${currentSlide * 100}%)` }}
          >
            {galleryImages.map((image, index) => (
              <div key={index} className="carousel-slide relative">
                <img
                  src={image}
                  alt={imageDescriptions[index]}
                  className="w-full h-full object-cover cursor-pointer"
                  onClick={() => openModal(image, index)}
                />
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-6">
                  <p className="text-white text-lg font-medium">
                    {imageDescriptions[index]}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Navigation Controls */}
        <Button
          variant="ghost"
          size="icon"
          className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white text-black"
          onClick={prevSlide}
        >
          <ChevronLeft className="h-6 w-6" />
        </Button>

        <Button
          variant="ghost"
          size="icon"
          className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white text-black"
          onClick={nextSlide}
        >
          <ChevronRight className="h-6 w-6" />
        </Button>

        {/* Auto-play Control */}
        <Button
          variant="ghost"
          size="icon"
          className="absolute top-4 right-4 bg-white/90 hover:bg-white text-black"
          onClick={toggleAutoPlay}
        >
          {isAutoPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
        </Button>

        {/* Slide Indicators */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex space-x-2">
          {galleryImages.map((_, index) => (
            <button
              key={index}
              className={`w-3 h-3 rounded-full transition-all ${
                index === currentSlide 
                  ? 'bg-white scale-110' 
                  : 'bg-white/50 hover:bg-white/75'
              }`}
              onClick={() => goToSlide(index)}
            />
          ))}
        </div>
      </div>

      {/* Thumbnail Gallery */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {galleryImages.map((image, index) => (
          <div
            key={index}
            className={`relative group cursor-pointer overflow-hidden rounded-lg smooth-transition hover:shadow-lg ${
              index === currentSlide ? 'ring-2 ring-primary' : ''
            }`}
            onClick={() => {
              setCurrentSlide(index);
              openModal(image, index);
            }}
          >
            <div className="aspect-square overflow-hidden">
              <img
                src={image}
                alt={imageDescriptions[index]}
                className="w-full h-full object-cover smooth-transition group-hover:scale-110"
              />
            </div>
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 smooth-transition flex items-center justify-center">
              <div className="opacity-0 group-hover:opacity-100 smooth-transition">
                <div className="w-10 h-10 rounded-full bg-white/90 flex items-center justify-center">
                  <svg className="w-5 h-5 text-gray-800" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <PhotoModal
        isOpen={isModalOpen}
        onClose={closeModal}
        currentImage={selectedImage}
        images={galleryImages}
        currentIndex={selectedIndex}
        onNavigate={navigateImage}
      />
    </section>
  );
}