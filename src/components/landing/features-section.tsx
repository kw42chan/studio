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
  },
  {
    id: 'fast-delivery',
    title: 'Fast Delivery',
    description:
      'Receive your personalized, actionable roadmap in minutes, not weeks. Start your automation journey today.',
    href: '#',
    image: 'https://picsum.photos/seed/2/600/400',
  },
  {
    id: 'expert-guidance',
    title: 'Expert Guidance',
    description:
      'Benefit from actionable insights and recommendations from our team of experienced AI implementation specialists.',
    href: '#',
    image: 'https://picsum.photos/seed/3/600/400',
  },
  {
    id: 'nextjs',
    title: 'Next.js: The React Framework for Production',
    description:
      'Explore how Next.js has become the go-to framework for building full-stack React applications, offering features like server components, file-based routing, and automatic optimization.',
    href: '#',
    image: 'https://picsum.photos/seed/4/600/400',
  },
  {
    id: 'react',
    title: 'React: Pioneering Component-Based UI',
    description:
      'See how React continues to shape modern web development with its component-based architecture, enabling developers to build complex user interfaces with reusable, maintainable code.',
    href: '#',
    image: 'https://picsum.photos/seed/5/600/400',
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