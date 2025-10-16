import { Heart, Sparkles, Star, Sun, Flower } from 'lucide-react';

const floatingIconsData = [
  { Icon: Heart, position: { top: '20%', left: '10%' }, color: 'text-pink-400', delay: '0s' },
  { Icon: Sparkles, position: { top: '15%', right: '15%' }, color: 'text-pink-300', delay: '1s' },
  { Icon: Star, position: { top: '60%', left: '8%' }, color: 'text-pink-500', delay: '2s' },
  { Icon: Sun, position: { top: '70%', right: '12%' }, color: 'text-pink-400', delay: '0.5s' },
  { Icon: Flower, position: { top: '40%', left: '5%' }, color: 'text-pink-600', delay: '1.5s' },
  { Icon: Heart, position: { top: '80%', right: '8%' }, color: 'text-pink-300', delay: '3s' },
  { Icon: Sparkles, position: { top: '30%', right: '5%' }, color: 'text-pink-500', delay: '2.5s' },
  { Icon: Star, position: { top: '85%', left: '15%' }, color: 'text-pink-400', delay: '1s' },
];

export function FloatingIcons() {
  return (
    <div className="fixed inset-0 pointer-events-none z-10">
      {floatingIconsData.map((item, index) => {
        const { Icon, position, color, delay } = item;
        return (
          <div
            key={index}
            className={`absolute floating-icon ${color}`}
            style={{
              ...position,
              animationDelay: delay,
            }}
          >
            <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center shadow-lg">
              <Icon size={24} className="animate-sparkle" />
            </div>
          </div>
        );
      })}
    </div>
  );
}