import { useState } from 'react';
import { Heart, Sparkles } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { CuteMessageOverlay } from './CuteMessageOverlay';

export function RevealCard() {
  const [isMessageOpen, setIsMessageOpen] = useState(false);

  return (
    <>
      <Card className="max-w-2xl w-full shadow-2xl border-rose-200 animate-fade-in-scale bg-card/95 backdrop-blur-sm">
        <CardHeader className="text-center space-y-6 pb-6">
          <div className="flex justify-center">
            <div className="relative">
              <Heart className="w-24 h-24 text-rose-500 fill-rose-500 animate-heartbeat" />
              <Sparkles className="w-10 h-10 text-amber-400 absolute -top-3 -right-3 animate-spin-slow" />
              <Sparkles className="w-8 h-8 text-pink-400 absolute -bottom-2 -left-2 animate-spin-slow" style={{ animationDelay: '0.5s' }} />
            </div>
          </div>
          <CardTitle className="text-4xl font-bold bg-gradient-to-r from-rose-600 to-pink-600 bg-clip-text text-transparent">
            I Knew You'd Say Yes! 💕
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-8">
          <div className="prose prose-rose max-w-none text-center">
            <p className="text-xl text-foreground leading-relaxed font-medium">
              Dear Trisha,
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed mt-4">
              From the moment I met you, I knew there was something special about you. 
              Your smile lights up every room you enter, and your laughter is my favorite sound in the world.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed mt-4">
              This Valentine's Day, I want you to know how much you mean to me. 
              You make every day brighter, every moment sweeter, and every memory unforgettable.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-4 mt-8 max-w-lg mx-auto">
            <div className="text-center p-6 rounded-lg bg-rose-50 dark:bg-rose-950/20 border border-rose-200 dark:border-rose-800 transition-all hover:scale-105 hover:shadow-lg">
              <Heart className="w-10 h-10 text-rose-500 mx-auto mb-3 fill-rose-500" />
              <h3 className="font-semibold text-rose-700 dark:text-rose-400 mb-2">Endless Love</h3>
              <p className="text-sm text-muted-foreground">
                Every day with you is a gift
              </p>
            </div>
            <div className="text-center p-6 rounded-lg bg-pink-50 dark:bg-pink-950/20 border border-pink-200 dark:border-pink-800 transition-all hover:scale-105 hover:shadow-lg">
              <Sparkles className="w-10 h-10 text-pink-500 mx-auto mb-3" />
              <h3 className="font-semibold text-pink-700 dark:text-pink-400 mb-2">Magic Moments</h3>
              <p className="text-sm text-muted-foreground">
                You make ordinary extraordinary
              </p>
            </div>
          </div>

          <div className="text-center pt-6 border-t border-rose-200 dark:border-rose-800">
            <p className="text-2xl font-bold bg-gradient-to-r from-rose-600 to-pink-600 bg-clip-text text-transparent mb-2">
              Happy Valentine's Day, Trisha! 💝
            </p>
            <p className="text-muted-foreground italic">
              You are loved more than words can express
            </p>
          </div>

          {/* Tap/Click Interaction Cue */}
          <div className="flex justify-center pt-4">
            <button
              onClick={() => setIsMessageOpen(true)}
              className="group relative px-6 py-3 rounded-full bg-gradient-to-r from-rose-100 to-pink-100 dark:from-rose-900/30 dark:to-pink-900/30 border-2 border-rose-300 dark:border-rose-700 hover:border-rose-400 dark:hover:border-rose-600 transition-all duration-300 hover:scale-105 hover:shadow-lg cursor-pointer"
            >
              <div className="flex items-center gap-2">
                <span className="text-rose-600 dark:text-rose-400 font-medium text-sm">
                  Tap for a surprise
                </span>
                <Heart className="w-4 h-4 text-rose-500 fill-rose-500 animate-heartbeat" />
              </div>
              <div className="absolute -top-1 -right-1 w-3 h-3 bg-rose-500 rounded-full animate-ping" />
            </button>
          </div>
        </CardContent>
      </Card>

      <CuteMessageOverlay 
        isOpen={isMessageOpen} 
        onClose={() => setIsMessageOpen(false)} 
      />
    </>
  );
}
