import { X } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface CuteMessageOverlayProps {
  isOpen: boolean;
  onClose: () => void;
}

export function CuteMessageOverlay({ isOpen, onClose }: CuteMessageOverlayProps) {
  if (!isOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 animate-fade-in"
        onClick={onClose}
      />
      
      {/* Message Card */}
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none">
        <div 
          className="bg-gradient-to-br from-rose-50 to-pink-50 dark:from-rose-950/90 dark:to-pink-950/90 rounded-2xl shadow-2xl border-2 border-rose-300 dark:border-rose-700 max-w-md w-full p-8 animate-fade-in-scale pointer-events-auto relative"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Close button */}
          <Button
            onClick={onClose}
            variant="ghost"
            size="icon"
            className="absolute top-3 right-3 text-rose-600 hover:text-rose-700 hover:bg-rose-100 dark:hover:bg-rose-900/50"
          >
            <X className="w-5 h-5" />
          </Button>

          {/* Content */}
          <div className="text-center space-y-4 pt-2">
            <div className="text-6xl mb-2 animate-bounce-gentle">💝</div>
            <h3 className="text-2xl font-bold bg-gradient-to-r from-rose-600 to-pink-600 bg-clip-text text-transparent">
              A Little Secret...
            </h3>
            <p className="text-lg text-foreground leading-relaxed">
              Every time you smile, my heart does a little happy dance! 💃
            </p>
            <p className="text-base text-muted-foreground leading-relaxed">
              You're not just my Valentine — you're my favorite person, my best friend, and the reason I believe in magic. ✨
            </p>
            <p className="text-sm text-rose-600 dark:text-rose-400 italic font-medium pt-2">
              P.S. You're stuck with me now! 😊
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
