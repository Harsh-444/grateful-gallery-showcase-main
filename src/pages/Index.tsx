import { HeroSection } from "@/components/HeroSection";
import { FamilyPhotoGallery } from "@/components/FamilyPhotoGallery";
import { ThankYouMessages } from "@/components/ThankYouMessages";
import { Footer } from "@/components/Footer";
import { FlowerRain } from "@/components/FlowerRain";
import { FloatingIcons } from "@/components/FloatingIcons";

const Index = () => {
  return (
    <div className="min-h-screen relative">
      <FlowerRain />
      <FloatingIcons />
      
      <HeroSection />
      
      <div id="gallery">
        <FamilyPhotoGallery />
      </div>
      
      <div id="messages">
        <ThankYouMessages />
      </div>
      
      <Footer />
    </div>
  );
};

export default Index;
