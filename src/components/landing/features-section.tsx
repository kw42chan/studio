'use client';

import { Gallery4 } from '@/components/ui/gallery4';
import type { Gallery4Item } from '@/components/ui/gallery4';

const features: Gallery4Item[] = [
  {
    id: 'custom-strategy',
    title: 'Custom Strategy',
    description:
      'Tailored AI solutions designed specifically for your business needs, ensuring maximum impact and ROI.',
    href: '#',
    image: 'https://picsum.photos/seed/1/600/400',
    imageHint: 'abstract illustration',
  },
  {
    id: 'fast-delivery',
    title: 'Fast Delivery',
    description:
      'Receive your personalized, actionable roadmap in minutes, not weeks. Start your automation journey today.',
    href: '#',
    image: 'https://picsum.photos/seed/2/600/400',
    imageHint: 'fast delivery',
  },
  {
    id: 'expert-guidance',
    title: 'Expert Guidance',
    description:
      'Benefit from actionable insights and recommendations from our team of experienced AI implementation specialists.',
    href: '#',
    image: 'https://picsum.photos/seed/3/600/400',
    imageHint: 'expert consultant',
  },
  {
    id: 'nextjs',
    title: 'Powered by Next.js',
    description:
      'Our platform is built on the latest web technologies like Next.js to deliver a fast, reliable, and seamless user experience.',
    href: '#',
    image: 'https://picsum.photos/seed/4/600/400',
    imageHint: 'modern technology',
  },
];

export function FeaturesSection() {
  return (
    <Gallery4
      title="Why Choose AI Leap?"
      description="We deliver tangible results through a combination of expertise, speed, and custom-tailored solutions."
      items={features}
    />
  );
}
