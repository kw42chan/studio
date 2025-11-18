'use client';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import Image from 'next/image';

const heroImage = PlaceHolderImages.find((img) => img.id === 'hero-background');

export function HeroSection() {
  return (
    <section className="relative w-full py-20 md:py-32 lg:py-40">
      {heroImage && (
        <Image
          src={heroImage.imageUrl}
          alt={heroImage.description}
          data-ai-hint={heroImage.imageHint}
          fill
          className="object-cover opacity-5 dark:opacity-10"
        />
      )}
      <div
        className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent"
        aria-hidden="true"
      />
      <div className="container mx-auto px-4 md:px-6 relative">
        <div className="mx-auto max-w-4xl text-center">
          <div className="inline-block rounded-full bg-secondary px-3 py-1 text-sm font-medium text-secondary-foreground mb-4">
            ✨ AI Consulting Excellence
          </div>
          <h1 className="text-4xl font-extrabold tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl font-headline">
            AI Automation Society
          </h1>
          <p className="mt-4 text-lg font-medium text-primary md:text-xl">
            AI Consulting
          </p>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground md:text-xl">
            Get Your Free{' '}
            <span className="underline decoration-accent decoration-2 underline-offset-4">
              AI Implementation Guide
            </span>
          </p>
          <div className="mt-8 flex justify-center">
            <Button asChild size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90 focus:ring-accent">
              <Link href="#get-roadmap">Get your free AI implementation guide</Link>
            </Button>
          </div>
        </div>
      </div>
      <div
        style={{
          width: '10px',
          height: '10px',
          backgroundColor: '#FACC15', // yellow-400
          borderRadius: '9999px',
          position: 'absolute',
          animation: 'moveDot 15s infinite alternate ease-in-out',
        }}
        className="hidden md:block"
      />
      <style jsx>{`
        @keyframes moveDot {
          0% { top: 20%; left: 10%; }
          25% { top: 80%; left: 40%; }
          50% { top: 30%; left: 90%; }
          75% { top: 60%; left: 60%; }
          100% { top: 20%; left: 10%; }
        }
      `}</style>
    </section>
  );
}
