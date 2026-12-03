import { notFound } from 'next/navigation';
import Link from 'next/link';
import { cropsDatabase } from '@/data/crops-database';
import { GrowthTimeline } from '@/components/crops/GrowthTimeline';
import { IrrigationSchedule } from '@/components/crops/IrrigationSchedule';
import { FertilizerSchedule } from '@/components/crops/FertilizerSchedule';
import { Card, CardContent, CardHeader } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { ArrowLeft, Calendar, Thermometer, Droplets, Leaf as LeafIcon, Ruler, Sprout } from 'lucide-react';
import { cn } from '@/lib/utils';

export function generateStaticParams() {
  return cropsDatabase.map((c) => ({ slug: c.slug }));
}

export default function CropDetailPage({ params }: { params: { slug: string } }) {
  const crop = cropsDatabase.find((c) => c.slug === params.slug);
  if (!crop) notFound();

  const quickStats = [
    { icon: Calendar, label: 'Sowing', value: crop.sowingSeason },
    { icon: Calendar, label: 'Harvest', value: crop.harvestSeason },
    { icon: Thermometer, label: 'Ideal Temp', value: crop.idealTemp },
    { icon: LeafIcon, label: 'Soil', value: crop.soilType },
    { icon: Droplets, label: 'Soil pH', value: crop.soilPH },
    { icon: Sprout, label: 'Seed Rate', value: crop.seedRate },
    { icon: Ruler, label: 'Spacing', value: crop.spacing },
    { icon: Ruler, label: 'Depth', value: crop.depth },
  ];

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 page-transition">
      <Link href="/crops" className="inline-flex items-center gap-1 text-leaf-700 hover:text-leaf-900 font-medium mb-6">
        <ArrowLeft className="w-4 h-4" /> Back to crops
      </Link>

      {/* Hero */}
      <div className={cn('rounded-3xl p-8 sm:p-12 mb-8 relative overflow-hidden flex items-center justify-center min-h-[300px]', crop.heroColor)}>
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
        
        {/* Massive Background Emoji */}
        <div className="absolute inset-0 flex items-center justify-center opacity-10 select-none pointer-events-none">
          <span className="text-[20rem] leading-none">{crop.emoji}</span>
        </div>

        <div className="relative flex flex-col sm:flex-row items-center gap-6 sm:gap-8 z-10">
          {/* Main Emoji Icon */}
          <div className="w-24 h-24 sm:w-32 sm:h-32 rounded-[2rem] bg-white/90 backdrop-blur-md shadow-xl flex items-center justify-center border border-white/50 flex-shrink-0">
            <span className="text-6xl sm:text-7xl drop-shadow-sm select-none">{crop.emoji}</span>
          </div>
          
          <div className="text-center sm:text-left flex-1">
            <Badge className="mb-3 bg-white/80 backdrop-blur text-leaf-800 border-white/50 hover:bg-white">{crop.category}</Badge>
            <h1 className="font-display font-black text-3xl sm:text-5xl text-gray-900 mb-1 drop-shadow-sm">{crop.name}</h1>
            <p className="italic text-gray-700 mb-3 text-lg">{crop.scientificName}</p>
            <p className="text-gray-800 text-base sm:text-lg max-w-3xl leading-relaxed font-medium">{crop.summary}</p>
          </div>
        </div>
      </div>

      {/* Quick Stats */}
      <Card className="mb-8 animate-fade-in-up delay-100">
        <CardHeader>
          <h2 className="font-display font-bold text-xl text-leaf-800">Quick Reference</h2>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {quickStats.map((stat, i) => {
              const Icon = stat.icon;
              return (
                <div key={i} className="p-3 rounded-xl bg-leaf-50">
                  <div className="flex items-center gap-2 mb-1">
                    <Icon className="w-4 h-4 text-leaf-600" />
                    <span className="text-xs font-semibold text-leaf-600 uppercase">{stat.label}</span>
                  </div>
                  <p className="font-semibold text-leaf-900 text-sm">{stat.value}</p>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Planting Steps */}
      <Card className="mb-8 animate-fade-in-up delay-200">
        <CardHeader>
          <h2 className="font-display font-bold text-xl text-leaf-800">Step-by-Step Planting Guide</h2>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {crop.plantingSteps.map((step) => (
              <div key={step.step} className="flex gap-4">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-leaf-500 to-leaf-700 flex items-center justify-center text-white font-bold flex-shrink-0">
                  {step.step}
                </div>
                <div className="flex-1 pt-1">
                  <h3 className="font-bold text-leaf-800 mb-1">{step.title}</h3>
                  <p className="text-sm text-leaf-700">{step.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Growth Timeline */}
      <Card className="mb-8 animate-fade-in-up delay-300">
        <CardHeader>
          <h2 className="font-display font-bold text-xl text-leaf-800">Growth Stages Timeline</h2>
          <p className="text-sm text-leaf-700">Total lifecycle: {crop.lifecycleDays} days</p>
        </CardHeader>
        <CardContent>
          <GrowthTimeline stages={crop.growthStages} />
        </CardContent>
      </Card>

      {/* Irrigation */}
      <Card className="mb-8 animate-fade-in-up delay-400">
        <CardHeader>
          <h2 className="font-display font-bold text-xl text-leaf-800 flex items-center gap-2">
            <Droplets className="w-5 h-5 text-sky-600" /> Irrigation Schedule
          </h2>
        </CardHeader>
        <CardContent>
          <IrrigationSchedule schedule={crop.irrigation} />
        </CardContent>
      </Card>

      {/* Fertilizer & Spray */}
      <Card className="mb-8 animate-fade-in-up delay-500">
        <CardHeader>
          <h2 className="font-display font-bold text-xl text-leaf-800">Fertilizer & Spray Schedule</h2>
        </CardHeader>
        <CardContent>
          <FertilizerSchedule fertilizers={crop.fertilizers} sprays={crop.sprays} />
        </CardContent>
      </Card>

      {/* CTA */}
      <div className="flex flex-wrap gap-3 animate-fade-in-up delay-600">
        <Link href="/planner">
          <Button size="lg">Create a Plan for {crop.name}</Button>
        </Link>
        <Link href="/doctor">
          <Button variant="outline" size="lg">Diagnose a Problem</Button>
        </Link>
      </div>
    </div>
  );
}
