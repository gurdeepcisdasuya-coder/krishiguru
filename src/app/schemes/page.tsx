'use client';
import { useState } from 'react';
import { Calculator, CheckCircle2, IndianRupee, FileText, Shield } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';

interface Scheme {
  name: string;
  benefit: string;
  icon: any;
  color: string;
}

export default function SchemesPage() {
  const [state, setState] = useState('Punjab');
  const [landSize, setLandSize] = useState('2');
  const [cropCategory, setCropCategory] = useState('Cereal');
  const [showResults, setShowResults] = useState(false);

  const calculateSchemes = (): Scheme[] => {
    const schemes: Scheme[] = [];
    const size = parseFloat(landSize) || 0;

    // 1. Soil Health Card (Everyone)
    schemes.push({
      name: 'Soil Health Card',
      benefit: 'FREE soil testing every 2 years + personalized fertilizer recommendations.',
      icon: FileText,
      color: 'bg-emerald-100 text-emerald-800 border-emerald-200'
    });

    // 2. PM-KISAN (Landowners)
    if (size > 0) {
      schemes.push({
        name: 'PM-KISAN Samman Nidhi',
        benefit: '₹6,000 per year in 3 equal installments directly to your bank account.',
        icon: IndianRupee,
        color: 'bg-blue-100 text-blue-800 border-blue-200'
      });
    }

    // 3. PMFBY (Crop Insurance)
    if (['Cereal', 'Oilseed', 'Legume'].includes(cropCategory)) {
      const premium = cropCategory === 'Cereal' ? '2%' : '1.5%';
      schemes.push({
        name: 'PM Fasal Bima Yojana (PMFBY)',
        benefit: `Crop insurance at just ${premium} premium. Protects against drought, flood, and pests.`,
        icon: Shield,
        color: 'bg-amber-100 text-amber-800 border-amber-200'
      });
    }

    // 4. State Specific
    if (state === 'Punjab' || state === 'Haryana') {
      schemes.push({
        name: 'Free Agricultural Electricity',
        benefit: 'Subsidized/free power supply for agricultural tube wells.',
        icon: CheckCircle2,
        color: 'bg-purple-100 text-purple-800 border-purple-200'
      });
    }
    
    if (size >= 1) {
       schemes.push({
        name: 'Micro-Irrigation Subsidy',
        benefit: '55% to 90% subsidy on Drip/Sprinkler irrigation systems under PMKSY.',
        icon: CheckCircle2,
        color: 'bg-sky-100 text-sky-800 border-sky-200'
      });
    }

    return schemes;
  };

  const results = calculateSchemes();

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 page-transition">
      <div className="mb-8">
        <h1 className="font-display font-bold text-3xl sm:text-4xl text-leaf-800 mb-2 flex items-center gap-3">
          <Calculator className="w-10 h-10 text-leaf-600" />
          Scheme Eligibility Calculator
        </h1>
        <p className="text-leaf-700">Find out which government subsidies and schemes you qualify for.</p>
      </div>

      <Card className="p-6 mb-8 bg-gradient-to-br from-leaf-50 to-white border-leaf-200">
        <div className="grid sm:grid-cols-3 gap-4 mb-6">
          <div>
            <label className="block text-sm font-semibold text-leaf-800 mb-2">Your State</label>
            <select 
              value={state} 
              onChange={(e) => setState(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-leaf-200 bg-white focus:border-leaf-500 outline-none"
            >
              <option>Punjab</option>
              <option>Haryana</option>
              <option>Uttar Pradesh</option>
              <option>Maharashtra</option>
              <option>Karnataka</option>
              <option>Madhya Pradesh</option>
              <option>Rajasthan</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-semibold text-leaf-800 mb-2">Land Size (Acres)</label>
            <input 
              type="number" 
              value={landSize} 
              onChange={(e) => setLandSize(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-leaf-200 bg-white focus:border-leaf-500 outline-none"
              min="0"
              step="0.1"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-leaf-800 mb-2">Main Crop Category</label>
            <select 
              value={cropCategory} 
              onChange={(e) => setCropCategory(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-leaf-200 bg-white focus:border-leaf-500 outline-none"
            >
              <option>Cereal</option>
              <option>Vegetable</option>
              <option>Fruit</option>
              <option>Legume</option>
              <option>Oilseed</option>
              <option>Cash Crop</option>
            </select>
          </div>
        </div>
        <Button size="lg" className="w-full sm:w-auto" onClick={() => setShowResults(true)}>
          <Calculator className="w-4 h-4 mr-2" /> Check My Eligibility
        </Button>
      </Card>

      {showResults && (
        <div className="space-y-4 animate-fade-in-up">
          <h2 className="font-bold text-xl text-leaf-800 mb-4">
            You are eligible for {results.length} schemes:
          </h2>
          {results.map((scheme, idx) => {
            const Icon = scheme.icon;
            return (
              <Card key={idx} className={`p-5 border-l-4 ${scheme.color.replace('bg-', 'border-l-').split(' ')[0]} hover:shadow-md transition-all`}>
                <div className="flex items-start gap-4">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 ${scheme.color.split(' ')[0]}`}>
                    <Icon className={`w-6 h-6 ${scheme.color.split(' ')[1]}`} />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-bold text-lg text-leaf-900">{scheme.name}</h3>
                      <Badge className={scheme.color}>Eligible</Badge>
                    </div>
                    <p className="text-leaf-700">{scheme.benefit}</p>
                  </div>
                </div>
              </Card>
            );
          })}
          
          <div className="mt-6 p-4 bg-amber-50 border border-amber-200 rounded-xl flex gap-3">
            <FileText className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
            <p className="text-sm text-amber-900">
              <strong>Note:</strong> Eligibility is indicative. Always verify with your local Patwari, Krishi Vigyan Kendra (KVK), or the official portal (pmkisan.gov.in) before applying.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
