import { Logo } from '@/components/logo';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t">
      <div className="container mx-auto flex flex-col items-center justify-between gap-4 px-4 py-8 sm:flex-row md:px-6">
        <Link href="/" aria-label="Home">
          <Logo className="h-5 w-auto" />
        </Link>
        <p className="text-sm text-muted-foreground">
          &copy; {currentYear} Karrot AI Consultancy. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

// Add an import for Link, it's a common omission
import Link from 'next/link';
