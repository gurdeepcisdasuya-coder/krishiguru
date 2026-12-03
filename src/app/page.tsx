import Link from 'next/link';
import { Sprout, Leaf, Stethoscope, CalendarDays, GraduationCap, ArrowRight, Wheat, CloudRain, MessageCircle, Calculator } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { cropsDatabase } from '@/data/crops-database';
import { CropCard } from '@/components/crops/CropCard';
import { WeatherWidget } from '@/components/weather/WeatherWidget';

export default function HomePage() {
  const featured = cropsDatabase.slice(0, 4);

  const features = [
    {
      href: '/crops',
      icon: Leaf,
      title: 'Crop Encyclopedia',
      description: 'Detailed profiles for 8+ crops with planting guides, irrigation schedules, and fertilizer plans.',
      color: 'from-leaf-400 to-leaf-600',
    },
    {
      href: '/doctor',
      icon: Stethoscope,
      title: 'Plant Doctor',
      description: 'Interactive symptom checker to diagnose diseases and get organic/chemical remedies.',
      color: 'from-emerald-400 to-emerald-600',
    },
    {
      href: '/planner',
      icon: CalendarDays,
      title: 'Smart Planner',
      description: 'Auto-generate personalized task calendars based on your planting date.',
      color: 'from-amber-400 to-amber-600',
    },
    {
      href: '/academy',
      icon: GraduationCap,
      title: 'Beginner\'s Academy',
      description: 'Bite-sized guides on soil, water, safety, and sustainable farming.',
      color: 'from-soil-400 to-soil-600',
    },
    {
      href: '/schemes',
      icon: Calculator,
      title: 'Subsidy Calculator',
      description: 'Check your eligibility for PM-KISAN, crop insurance, and state schemes instantly.',
      color: 'from-blue-400 to-blue-600',
    },
    {
      href: '/forum',
      icon: MessageCircle,
      title: 'Ask an Expert',
      description: 'Connect with experienced farmers and agronomists to solve your crop problems.',
      color: 'from-purple-400 to-purple-600',
    },
  ];

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-leaf-600 via-leaf-700 to-leaf-800 text-white">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 text-9xl">🌾</div>
          <div className="absolute bottom-10 right-10 text-9xl">🌱</div>
          <div className="absolute top-1/2 left-1/2 text-9xl">🌽</div>
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur px-4 py-2 rounded-full mb-6">
              <Sprout className="w-5 h-5" />
              <span className="text-sm font-medium">Your Digital Farming Companion</span>
            </div>
            <h1 className="font-display font-black text-4xl sm:text-5xl lg:text-6xl mb-4 leading-tight">
              Farm smarter.<br />Grow stronger.
            </h1>
            <p className="text-lg sm:text-xl text-leaf-100 mb-8 max-w-2xl">
              From seed to harvest — get expert guidance on crop selection, disease diagnosis, irrigation planning, and sustainable practices. Built for new and beginning farmers.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link href="/crops">
                <Button size="lg" className="bg-white text-leaf-800 hover:bg-leaf-50">
                  Explore Crops <ArrowRight className="w-5 h-5" />
                </Button>
              </Link>
              <Link href="/doctor">
                <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10">
                  <Stethoscope className="w-5 h-5" /> Plant Doctor
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="font-display font-bold text-3xl sm:text-4xl text-leaf-800 mb-2 text-center">
          Everything you need to succeed
        </h2>
        <p className="text-center text-leaf-700 mb-10 max-w-2xl mx-auto">
          Four powerful tools working together to guide you through every stage of farming.
        </p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {features.map((f) => {
            const Icon = f.icon;
            return (
              <Link key={f.href} href={f.href}>
                <Card className="h-full hover:shadow-card hover:-translate-y-1 transition-all">
                  <div className="p-6">
                    <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${f.color} flex items-center justify-center mb-4 shadow-soft`}>
                      <Icon className="w-7 h-7 text-white" />
                    </div>
                    <h3 className="font-display font-bold text-xl text-leaf-800 mb-2">{f.title}</h3>
                    <p className="text-sm text-leaf-700 mb-4">{f.description}</p>
                    <span className="text-sm font-semibold text-leaf-600 flex items-center gap-1">
                      Learn more <ArrowRight className="w-4 h-4" />
                    </span>
                  </div>
                </Card>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Featured Crops */}
      <section className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-8">
            <div>
              <h2 className="font-display font-bold text-3xl text-leaf-800 mb-2 flex items-center gap-2">
                <Wheat className="w-8 h-8" /> Featured Crops
              </h2>
              <p className="text-leaf-700">Start with these beginner-friendly crops.</p>
            </div>
            <Link href="/crops" className="hidden sm:flex items-center gap-1 text-leaf-700 hover:text-leaf-900 font-semibold">
              View all <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {featured.map((crop) => <CropCard key={crop.slug} crop={crop} />)}
          </div>
          <div className="mt-6 text-center sm:hidden">
            <Link href="/crops">
              <Button variant="outline">View all crops <ArrowRight className="w-4 h-4" /></Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Stats / Trust */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid sm:grid-cols-3 gap-6">
          {[
            { value: '8+', label: 'Crop Profiles' },
            { value: '16+', label: 'Disease Guides' },
            { value: '8', label: 'Learning Articles' },
          ].map((s) => (
            <Card key={s.label} className="p-8 text-center">
              <div className="font-display font-black text-5xl text-leaf-700 mb-2">{s.value}</div>
              <div className="text-leaf-700 font-medium">{s.label}</div>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}