import Link from 'next/link';
import { Sprout, Leaf, Stethoscope, CalendarDays, GraduationCap, ArrowRight, Wheat, CloudRain, MessageCircle, Calculator } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { cropsDatabase } from '@/data/crops-database';
import { CropCard } from '@/components/crops/CropCard';
import { WeatherWidget } from '@/components/weather/WeatherWidget';
import { FarmerSlideshow } from '@/components/home/FarmerSlideshow';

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
      href: '/doctors',
      icon: Stethoscope,
      title: 'Consult Experts',
      description: 'Book consultations with certified agricultural doctors and plant pathologists.',
      color: 'from-purple-400 to-purple-600',
    },
  ];

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden bg-page-50 border-b border-soil-200/50 py-12 lg:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          
          {/* Left Column: Text */}
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-leaf-100 text-leaf-800 text-sm font-medium">
              <span>🌱</span> Your Digital Farming Companion
            </div>
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-soil-900 tracking-tight leading-tight">
              Farm smarter.<br />Grow stronger.
            </h1>
            
            <p className="text-lg text-soil-600 max-w-xl leading-relaxed">
              From seed to harvest — get expert guidance on crop selection, disease diagnosis, irrigation planning, and sustainable practices. Built for new and beginning farmers.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <a href="/crops" className="inline-flex items-center justify-center px-6 py-3 rounded-lg bg-leaf-800 text-white font-medium hover:bg-leaf-900 transition-colors">
                Explore Crops <span className="ml-2">→</span>
              </a>
              <a href="/doctor" className="inline-flex items-center justify-center px-6 py-3 rounded-lg bg-white border border-soil-300 text-soil-800 font-medium hover:bg-soil-50 transition-colors">
                <span className="mr-2">🩺</span> Plant Doctor
              </a>
            </div>
          </div>

          {/* Right Column: Farmer Slideshow */}
          <div className="hidden lg:flex justify-center items-center relative h-[500px]">
            <FarmerSlideshow />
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
      <section className="py-16">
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