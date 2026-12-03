'use client';
import { useState } from 'react';
import { Search, MapPin, GraduationCap, IndianRupee, Calendar, Star, CheckCircle2, Stethoscope } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';

interface Doctor {
  id: string;
  name: string;
  specialization: string[];
  institute: string;
  location: string;
  experience: number;
  fee: number;
  rating: number;
  available: boolean;
  avatar: string; // Using emoji as placeholder for avatar
}

const DOCTORS: Doctor[] = [
  {
    id: '1',
    name: 'Dr. Harpreet Singh',
    specialization: ['Plant Pathology', 'Wheat Diseases'],
    institute: 'Punjab Agricultural University (PAU)',
    location: 'Ludhiana, Punjab',
    experience: 15,
    fee: 500,
    rating: 4.9,
    available: true,
    avatar: '👨‍⚕️'
  },
  {
    id: '2',
    name: 'Dr. Anjali Sharma',
    specialization: ['Soil Science', 'Organic Farming'],
    institute: 'Indian Agricultural Research Institute (IARI)',
    location: 'New Delhi',
    experience: 12,
    fee: 800,
    rating: 4.8,
    available: true,
    avatar: '👩‍⚕️'
  },
  {
    id: '3',
    name: 'Dr. Rajesh Kumar',
    specialization: ['Entomology', 'Pest Management'],
    institute: 'Krishi Vigyan Kendra (KVK)',
    location: 'Karnal, Haryana',
    experience: 10,
    fee: 400,
    rating: 4.7,
    available: false,
    avatar: '👨‍🔬'
  },
  {
    id: '4',
    name: 'Dr. Priya Patel',
    specialization: ['Horticulture', 'Fruit Crops'],
    institute: 'Tamil Nadu Agricultural University (TNAU)',
    location: 'Coimbatore, Tamil Nadu',
    experience: 18,
    fee: 600,
    rating: 5.0,
    available: true,
    avatar: '👩‍🌾'
  },
  {
    id: '5',
    name: 'Dr. Vikram Singh',
    specialization: ['Agronomy', 'Crop Physiology'],
    institute: 'G.B. Pant University of Agriculture',
    location: 'Pantnagar, Uttarakhand',
    experience: 20,
    fee: 700,
    rating: 4.9,
    available: true,
    avatar: '👨‍⚕️'
  },
  {
    id: '6',
    name: 'Dr. Meena Reddy',
    specialization: ['Plant Biotechnology', 'Seed Science'],
    institute: 'University of Agricultural Sciences',
    location: 'Bangalore, Karnataka',
    experience: 14,
    fee: 550,
    rating: 4.8,
    available: true,
    avatar: '👩‍🔬'
  }
];

export default function DoctorsPage() {
  const [search, setSearch] = useState('');
  const [filterSpec, setFilterSpec] = useState('All');

  const specializations = ['All', ...new Set(DOCTORS.flatMap(d => d.specialization))];

  const filteredDoctors = DOCTORS.filter(doc => {
    const matchesSearch = doc.name.toLowerCase().includes(search.toLowerCase()) || 
                          doc.institute.toLowerCase().includes(search.toLowerCase());
    const matchesSpec = filterSpec === 'All' || doc.specialization.includes(filterSpec);
    return matchesSearch && matchesSpec;
  });

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 page-transition">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center shadow-soft">
            <Stethoscope className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="font-display font-bold text-3xl sm:text-4xl text-leaf-800">Agricultural Experts</h1>
            <p className="text-leaf-700">Connect with certified agronomists and plant pathologists.</p>
          </div>
        </div>
      </div>

      {/* Search & Filter */}
      <div className="flex flex-col sm:flex-row gap-3 mb-8">
        <div className="flex-1 relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-leaf-500" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by doctor name or institute..."
            className="w-full pl-12 pr-4 py-3 rounded-xl border border-leaf-200 bg-white focus:border-leaf-500 focus:ring-2 focus:ring-leaf-100 outline-none min-h-[48px]"
          />
        </div>
        <select
          value={filterSpec}
          onChange={(e) => setFilterSpec(e.target.value)}
          className="px-4 py-3 rounded-xl border border-leaf-200 bg-white focus:border-leaf-500 outline-none min-h-[48px] font-medium text-leaf-800"
        >
          {specializations.map(spec => (
            <option key={spec} value={spec}>{spec}</option>
          ))}
        </select>
      </div>

      {/* Doctors Grid */}
      {filteredDoctors.length === 0 ? (
        <div className="text-center py-16 text-leaf-700">
          <p className="text-lg">No experts found matching your criteria.</p>
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredDoctors.map((doc, index) => (
            <Card key={doc.id} className={`p-6 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 border border-gray-100 animate-fade-in-up delay-${(index % 6) * 100}`}>
              {/* Top Row: Avatar & Name */}
              <div className="flex items-start gap-4 mb-4">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-leaf-100 to-leaf-200 flex items-center justify-center text-3xl flex-shrink-0 border border-leaf-200">
                  {doc.avatar}
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-1.5 mb-1">
                    <h3 className="font-display font-bold text-lg text-gray-900 leading-tight">{doc.name}</h3>
                    <CheckCircle2 className="w-4 h-4 text-blue-500 flex-shrink-0" />
                  </div>
                  <div className="flex items-center gap-1 text-xs text-amber-600 font-semibold">
                    <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                    <span>{doc.rating}</span>
                    <span className="text-gray-400 font-normal">· {doc.experience} yrs exp</span>
                  </div>
                </div>
              </div>

              {/* Specializations */}
              <div className="flex flex-wrap gap-1.5 mb-4">
                {doc.specialization.map(spec => (
                  <Badge key={spec} variant="info" className="text-xs">{spec}</Badge>
                ))}
              </div>

              {/* Institute & Location */}
              <div className="space-y-2 mb-5 pb-5 border-b border-gray-100">
                <div className="flex items-start gap-2 text-sm text-gray-700">
                  <GraduationCap className="w-4 h-4 text-leaf-600 mt-0.5 flex-shrink-0" />
                  <span className="font-medium">{doc.institute}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <MapPin className="w-4 h-4 text-gray-400 flex-shrink-0" />
                  <span>{doc.location}</span>
                </div>
              </div>

              {/* Footer: Fee & Action */}
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs text-gray-500 mb-0.5">Consultation Fee</p>
                  <div className="flex items-center gap-1">
                    <IndianRupee className="w-4 h-4 text-leaf-700" />
                    <span className="font-bold text-xl text-leaf-800">{doc.fee}</span>
                  </div>
                </div>
                <Button 
                  size="sm" 
                  disabled={!doc.available}
                  className={!doc.available ? 'opacity-50 cursor-not-allowed' : ''}
                >
                  {doc.available ? 'Book Now' : 'Fully Booked'}
                </Button>
              </div>
            </Card>
          ))}
        </div>
      )}

      {/* Disclaimer */}
      <div className="mt-10 p-4 bg-amber-50 border border-amber-200 rounded-xl flex gap-3">
        <div className="text-amber-600 text-xl">⚠️</div>
        <p className="text-sm text-amber-900">
          <strong>Disclaimer:</strong> The experts listed above are for educational and advisory purposes. For critical crop emergencies, always visit your nearest Krishi Vigyan Kendra (KVK) or state agricultural university in person.
        </p>
      </div>
    </div>
  );
}
