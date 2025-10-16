import { Heart } from "lucide-react";

export function Footer() {
  return (
    <footer className="py-12 px-4 bg-foreground text-background">
      <div className="max-w-4xl mx-auto text-center">
        <div className="flex items-center justify-center mb-4">
          <Heart className="h-5 w-5 text-red-400 mr-2" />
          <span className="text-lg font-medium">Forever in Our Hearts</span>
        </div>
        
        <p className="text-background/80 mb-6 max-w-2xl mx-auto">
          Your love, wisdom, and warmth continue to be the foundation of our family. 
          The beautiful memories we've shared and the lessons you've taught us will forever be treasured.
        </p>
        
        <div className="pt-6 border-t border-background/20">
          <p className="text-sm text-background/60">
            "Family is not just an important thing, it's everything. Thank you for being the heart of ours."
          </p>
        </div>
      </div>
    </footer>
  );
}