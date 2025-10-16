import { Button } from "@/components/ui/button";
import { Heart, ArrowDown } from "lucide-react";
import mainPortrait from "@/assets/main-portrait.jpg";

export function HeroSection() {
  const scrollToGallery = () => {
    const gallerySection = document.querySelector('#gallery');
    gallerySection?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center py-20 px-4 overflow-hidden">
      {/* Background with overlay */}
      <div className="absolute inset-0 hero-gradient opacity-10"></div>
      
      <div className="relative z-10 max-w-4xl mx-auto text-center">
        <div className="mb-8 animate-fade-in">
          <div className="w-48 h-48 mx-auto mb-8 rounded-full overflow-hidden warm-shadow border-4 border-pink-200 floating-icon">
            <img
              src={mainPortrait}
              alt="Portrait"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
        
        <div className="animate-slide-up">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 text-foreground">
            Our Beloved
            <span className="hero-gradient bg-clip-text text-transparent"> Kanji Uncle & Nirmala didi</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-3xl mx-auto leading-relaxed">
            Celebrating the incredible love, wisdom, and warmth of two amazing souls who have 
            been the heart of our family and touched so many lives with their kindness and care.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            <Button 
              size="lg" 
              className="hero-gradient text-white hover:opacity-90 smooth-transition warm-shadow"
              onClick={scrollToGallery}
            >
              <Heart className="mr-2 h-5 w-5" />
              View Photos
            </Button>
            
            <Button 
              variant="outline" 
              size="lg"
              className="border-primary text-primary hover:bg-primary/10 smooth-transition"
              onClick={() => document.querySelector('#messages')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Read Messages
            </Button>
          </div>
          
          <div className="animate-bounce">
            <ArrowDown className="h-6 w-6 text-muted-foreground mx-auto" />
          </div>
        </div>
      </div>
      
      {/* Decorative elements */}
      <div className="absolute top-20 left-20 w-20 h-20 hero-gradient rounded-full opacity-20 animate-pulse floating-icon"></div>
      <div className="absolute bottom-20 right-20 w-16 h-16 hero-gradient rounded-full opacity-15 animate-pulse floating-icon" style={{ animationDelay: '1s' }}></div>
      <div className="absolute top-40 right-40 w-12 h-12 hero-gradient rounded-full opacity-25 animate-pulse floating-icon" style={{ animationDelay: '2s' }}></div>
      <div className="absolute bottom-40 left-40 w-14 h-14 hero-gradient rounded-full opacity-20 animate-pulse floating-icon" style={{ animationDelay: '0.5s' }}></div>
    </section>
  );
}