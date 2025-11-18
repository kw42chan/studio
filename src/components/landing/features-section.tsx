import { BarChart, Zap, Sparkles } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const features = [
  {
    icon: <BarChart className="h-8 w-8 text-primary" />,
    title: 'Custom Strategy',
    description:
      'Tailored AI solutions designed specifically for your business needs, ensuring maximum impact and ROI.',
  },
  {
    icon: <Zap className="h-8 w-8 text-primary" />,
    title: 'Fast Delivery',
    description:
      'Receive your personalized, actionable roadmap in minutes, not weeks. Start your automation journey today.',
  },
  {
    icon: <Sparkles className="h-8 w-8 text-primary" />,
    title: 'Expert Guidance',
    description:
      'Benefit from actionable insights and recommendations from our team of experienced AI implementation specialists.',
  },
];

export function FeaturesSection() {
  return (
    <section className="py-16 sm:py-24 bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid gap-8 md:grid-cols-3">
          {features.map((feature) => (
            <Card key={feature.title} className="bg-card hover:shadow-lg transition-shadow duration-300">
              <CardHeader className="flex flex-row items-center gap-4 pb-4">
                {feature.icon}
                <CardTitle className="text-xl font-semibold">{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
