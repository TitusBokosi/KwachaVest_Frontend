import { useState, useEffect } from 'react';
import { Outlet } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { TrendingUp, ShieldCheck, PiggyBank } from 'lucide-react';
import piggyBank from '@/assets/piggyBank.png';
import Logo from '@/components/common/Logo';

const slides = [
  {
    id: 1,
    image: piggyBank,
    alt: 'KwachaVest savings',
    message:
      'Start growing your financial future today with flexible savings goals.',
    icon: PiggyBank,
  },
  {
    id: 2,
    image: piggyBank, // Replace with additional images as needed
    alt: 'Secure Investment',
    message:
      'Bank-grade security keeping your deposits safe and accessible 24/7.',
    icon: ShieldCheck,
  },
  {
    id: 3,
    image: piggyBank, // Replace with additional images as needed
    alt: 'High Yield Returns',
    message: 'Earn higher interest rates on your tailored investment plans.',
    icon: TrendingUp,
  },
];

export default function AuthLayout() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % slides.length);
    }, 5000);

    return () => clearInterval(timer);
  }, []);

  const currentSlide = slides[currentIndex];
  const IconComponent = currentSlide.icon;

  return (
    <div className="grid min-h-svh lg:grid-cols-2">
      {/* Left Column: Form Outlet */}
      <div className="flex flex-col gap-4 p-6 md:p-10">
        <div className="flex justify-center gap-2 md:justify-start">
          <Logo className="h-8 w-auto" />
        </div>

        <div className="flex flex-1 items-center justify-center">
          <div className="w-full max-w-md">
            <Outlet />
          </div>
        </div>
      </div>

      {/* Right Column: Animated Image & Message Carousel */}
      <div className="relative hidden bg-muted lg:flex items-center justify-center overflow-hidden p-10">
        <AnimatePresence mode="wait">
          <div
            key={currentSlide.id}
            className="relative w-full h-full flex items-center"
          >
            {/* Image Container: 80% height, 70% width, 10% left margin, 20% right margin */}
            <motion.div
              initial={{ x: '-100%', opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: '-100%', opacity: 0 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="absolute top-[5%] h-[80%] w-[70%] left-0 right-[30%] overflow-hidden rounded-2xl shadow-xl"
            >
              <img
                src={currentSlide.image}
                alt={currentSlide.alt}
                className="h-full w-full object-cover dark:brightness-[0.4] dark:grayscale"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
            </motion.div>

            {/* Floating Message Overlay: Centered over container, slides from right */}
            <motion.div
              initial={{ x: '100%', opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: '-100%', opacity: 0 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="absolute left-[60%] top-[70%] -translate-x-1/2 -translate-y-1/2 z-10 w-max h-max max-w-sm"
            >
              <div className="relative bg-background/95 backdrop-blur-md text-foreground p-4  py-8 rounded-full shadow-2xl border border-border flex items-start gap-3">
                <div className="p-2 rounded-full bg-primary/10 text-primary shrink-0">
                  <IconComponent className="h-5 w-5" />
                </div>
                <p className="text-sm font-medium leading-relaxed">
                  {currentSlide.message}
                </p>

                {/* SVG Tail Line extending from bottom-right towards the right */}
                <svg
                  className="absolute -bottom-5 right-2 h-6 w-12 text-border overflow-visible"
                  viewBox="0 0 48 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                >
                  <path d="M 12 0 C 12 12, 24 20, 48 20" />
                </svg>
              </div>
            </motion.div>
          </div>
        </AnimatePresence>

        {/* Slide Indicators */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2 z-20">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              aria-label={`Go to slide ${index + 1}`}
              className={`h-2 rounded-full transition-all duration-300 ${
                index === currentIndex ? 'w-8 bg-primary' : 'w-2 bg-primary/30'
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
