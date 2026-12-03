import { Stethoscope, Camera, AlertCircle, Scan } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/Card';
import { SymptomChecker } from '@/components/doctor/SymptomChecker';
import { ImageScanner } from '@/components/doctor/ImageScanner';

export default function DoctorPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-emerald-500 to-emerald-700 flex items-center justify-center shadow-soft">
            <Stethoscope className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="font-display font-bold text-3xl sm:text-4xl text-leaf-800">Plant Doctor</h1>
            <p className="text-leaf-700">Diagnose crop diseases in 3 simple steps.</p>
          </div>
        </div>
      </div>

      {/* AI Scanner Placeholder */}
      <Card className="mb-8 border-2 border-leaf-200 shadow-soft">
        <div className="p-6 border-b border-leaf-100 bg-gradient-to-r from-leaf-50 to-emerald-50">
          <h2 className="font-display font-bold text-2xl text-leaf-800 flex items-center gap-2">
            <Scan className="w-6 h-6 text-leaf-600" /> AI Disease Scanner
          </h2>
          <p className="text-sm text-leaf-700 mt-1">
            Upload a photo of your affected plant for instant AI-powered diagnosis powered by Google Gemini.
          </p>
        </div>
        <CardContent>
          <ImageScanner />
        </CardContent>
      </Card>

      {/* Disclaimer */}
      <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 mb-6 flex gap-3">
        <AlertCircle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
        <div>
          <p className="font-semibold text-amber-900 text-sm">Important</p>
          <p className="text-xs text-amber-800">
            This tool provides general guidance only. For accurate diagnosis, consult your local Krishi Vigyan Kendra (KVK) or agricultural extension officer.
          </p>
        </div>
      </div>

      <SymptomChecker />
    </div>
  );
}