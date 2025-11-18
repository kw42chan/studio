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
        <div className="mx-auto max-w-2xl text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl font-headline">
            Why Choose AI Leap?
          </h2>
          <p className="mt-4 text-muted-foreground md:text-lg">
            We deliver tangible results through a combination of expertise, speed, and custom-tailored solutions.
          </p>
        </div>
        <div className="grid gap-8 md:grid-cols-3">
          {features.map((feature) => (
            <Card
              key={feature.title}
              className="bg-card text-center flex flex-col items-center p-6 hover:shadow-xl transition-shadow duration-300"
            >
              <CardHeader className="p-0 mb-4">
                <div className="bg-primary/10 rounded-full p-3 inline-flex">
                  {feature.icon}
                </div>
              </CardHeader>
              <CardTitle className="text-xl font-semibold mb-2">{feature.title}</CardTitle>
              <CardContent className="p-0">
                <p className="text-muted-foreground">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
