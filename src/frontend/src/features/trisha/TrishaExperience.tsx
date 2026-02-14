import { useState } from 'react';
import { Heart, Sparkles, Mail } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { RevealCard } from '@/components/trisha/RevealCard';

type Stage = 'warning' | 'envelope' | 'question' | 'reveal';

export function TrishaExperience() {
  const [stage, setStage] = useState<Stage>('warning');
  const [isEnvelopeOpen, setIsEnvelopeOpen] = useState(false);

  const handleOpenWarning = () => {
    setStage('envelope');
  };

  const handleOpenEnvelope = () => {
    setIsEnvelopeOpen(true);
    setTimeout(() => {
      setStage('question');
    }, 800);
  };

  const handleAnswer = (answer: 'yes' | 'no') => {
    if (answer === 'yes') {
      setStage('reveal');
    } else {
      // Playful response - make the "No" button harder to click
      const noButton = document.querySelector('[data-answer="no"]') as HTMLElement;
      if (noButton) {
        const randomX = Math.random() * 200 - 100;
        const randomY = Math.random() * 200 - 100;
        noButton.style.transform = `translate(${randomX}px, ${randomY}px)`;
      }
    }
  };

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Background pattern */}
      <div 
        className="fixed inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: 'url(/assets/generated/hearts-pattern.dim_1600x900.png)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      />
      
      {/* Animated hearts floating in background */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        {[...Array(8)].map((_, i) => (
          <Heart
            key={i}
            className="absolute text-rose-200/20 animate-float"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${i * 0.5}s`,
              animationDuration: `${4 + Math.random() * 3}s`,
            }}
            size={20 + Math.random() * 30}
          />
        ))}
      </div>

      <div className="relative z-10 flex items-center justify-center min-h-screen p-4">
        {stage === 'warning' && (
          <Card className="max-w-lg w-full shadow-2xl border-rose-200 animate-fade-in bg-card/95 backdrop-blur-sm">
            <CardHeader className="text-center space-y-4 pb-4">
              <div className="flex justify-center">
                <div className="relative">
                  <Heart className="w-20 h-20 text-rose-500 fill-rose-500 animate-pulse" />
                  <Sparkles className="w-8 h-8 text-amber-400 absolute -top-2 -right-2 animate-spin-slow" />
                </div>
              </div>
              <CardTitle className="text-4xl font-bold text-rose-600">
                Open at Your Own Risk
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6 text-center">
              <p className="text-lg text-muted-foreground leading-relaxed">
                Dear Trisha,
              </p>
              <p className="text-base text-muted-foreground leading-relaxed">
                What lies beyond this button may cause:
              </p>
              <ul className="text-left space-y-2 text-muted-foreground max-w-sm mx-auto">
                <li className="flex items-start gap-2">
                  <Heart className="w-5 h-5 text-rose-400 flex-shrink-0 mt-0.5" />
                  <span>Uncontrollable smiling</span>
                </li>
                <li className="flex items-start gap-2">
                  <Heart className="w-5 h-5 text-rose-400 flex-shrink-0 mt-0.5" />
                  <span>Sudden warmth in your chest</span>
                </li>
                <li className="flex items-start gap-2">
                  <Heart className="w-5 h-5 text-rose-400 flex-shrink-0 mt-0.5" />
                  <span>An overwhelming sense of being cherished</span>
                </li>
              </ul>
              <p className="text-sm text-muted-foreground italic">
                Proceed only if you're ready for something special...
              </p>
              <Button
                onClick={handleOpenWarning}
                size="lg"
                className="w-full bg-gradient-to-r from-rose-500 to-pink-500 hover:from-rose-600 hover:to-pink-600 text-white font-semibold text-lg py-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
              >
                I'm Ready
              </Button>
            </CardContent>
          </Card>
        )}

        {stage === 'envelope' && (
          <div className="max-w-lg w-full animate-fade-in">
            <div className="text-center space-y-8">
              <h2 className="text-3xl font-bold text-rose-600 mb-8">
                You've Got Mail
              </h2>
              <div 
                className={`relative cursor-pointer transition-all duration-700 hover:scale-105 ${
                  isEnvelopeOpen ? 'scale-110 opacity-0' : ''
                }`}
                onClick={handleOpenEnvelope}
              >
                <img
                  src="/assets/generated/valentine-envelope.dim_1024x1024.png"
                  alt="Valentine's envelope"
                  className="w-full max-w-md mx-auto drop-shadow-2xl"
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="bg-white/90 backdrop-blur-sm rounded-full p-4 shadow-lg animate-pulse">
                    <Mail className="w-12 h-12 text-rose-500" />
                  </div>
                </div>
              </div>
              <p className="text-lg text-muted-foreground animate-bounce">
                Click to open
              </p>
            </div>
          </div>
        )}

        {stage === 'question' && (
          <Card className="max-w-lg w-full shadow-2xl border-rose-200 animate-fade-in bg-card/95 backdrop-blur-sm">
            <CardHeader className="text-center space-y-4">
              <div className="flex justify-center">
                <img
                  src="/assets/generated/heart-character.dim_1024x1024.png"
                  alt="Heart character"
                  className="w-32 h-32 object-contain animate-bounce-gentle"
                />
              </div>
              <CardTitle className="text-3xl font-bold text-rose-600">
                Trisha, will you be my Valentine?
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <p className="text-center text-muted-foreground text-lg">
                This Valentine's Day, I want to celebrate with the most amazing person I know...
              </p>
              <div className="flex gap-4 justify-center flex-wrap">
                <Button
                  onClick={() => handleAnswer('yes')}
                  size="lg"
                  className="bg-gradient-to-r from-rose-500 to-pink-500 hover:from-rose-600 hover:to-pink-600 text-white font-semibold px-12 py-6 text-lg shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110"
                >
                  Yes! 💕
                </Button>
                <Button
                  data-answer="no"
                  onClick={() => handleAnswer('no')}
                  variant="outline"
                  size="lg"
                  className="border-rose-300 text-rose-600 hover:bg-rose-50 px-12 py-6 text-lg transition-all duration-200"
                >
                  No
                </Button>
              </div>
              <p className="text-center text-sm text-muted-foreground italic">
                (Hint: There's only one right answer 😉)
              </p>
            </CardContent>
          </Card>
        )}

        {stage === 'reveal' && <RevealCard />}
      </div>

      {/* Footer */}
      <footer className="fixed bottom-0 left-0 right-0 py-4 text-center text-sm text-muted-foreground bg-gradient-to-t from-background/80 to-transparent backdrop-blur-sm z-20">
        <p>
          © {new Date().getFullYear()} · Built with{' '}
          <Heart className="inline w-4 h-4 text-rose-500 fill-rose-500" /> using{' '}
          <a
            href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(
              typeof window !== 'undefined' ? window.location.hostname : 'trisha-valentine'
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-rose-600 hover:text-rose-700 font-medium transition-colors"
          >
            caffeine.ai
          </a>
        </p>
      </footer>
    </div>
  );
}
