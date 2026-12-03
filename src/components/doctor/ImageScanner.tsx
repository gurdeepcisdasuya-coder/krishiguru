'use client';
import { useState, useRef } from 'react';
import { Upload, Scan, Loader2, AlertTriangle, Leaf, FlaskConical, ShieldCheck, X } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';

interface ScanResult {
  cropIdentified: string;
  diseaseName: string;
  cause: string;
  confidence: string;
  description: string;
  organicRemedies: string[];
  chemicalRemedies: string[];
  preventionTips: string[];
}

export function ImageScanner() {
  const [image, setImage] = useState<string | null>(null);
  const [mimeType, setMimeType] = useState<string>('image/jpeg');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<ScanResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      setError('Please upload a valid image file.');
      return;
    }

    setError(null);
    setResult(null);
    
    const reader = new FileReader();
    reader.onload = (event) => {
      const base64String = event.target?.result as string;
      // Remove the "data:image/jpeg;base64," prefix for the API
      const base64Data = base64String.split(',')[1];
      setImage(base64String); // Keep full string for preview
      setMimeType(file.type);
      
      // Auto-trigger scan
      scanImage(base64Data, file.type);
    };
    reader.readAsDataURL(file);
  };

  const scanImage = async (base64Data: string, type: string) => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch('/api/scan-disease', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ imageBase64: base64Data, mimeType: type }),
      });

      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'Scan failed');
      
      setResult(data);
    } catch (err: any) {
      setError(err.message || 'Failed to connect to AI scanner. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const resetScanner = () => {
    setImage(null);
    setResult(null);
    setError(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  return (
    <div className="space-y-6">
      {/* Upload Area */}
      {!image && (
        <Card className="border-2 border-dashed border-leaf-300 bg-leaf-50/50 hover:bg-leaf-50 transition-colors cursor-pointer" 
              onClick={() => fileInputRef.current?.click()}>
          <CardContent className="flex flex-col items-center justify-center py-12 text-center">
            <div className="w-16 h-16 rounded-full bg-leaf-100 flex items-center justify-center mb-4">
              <Upload className="w-8 h-8 text-leaf-600" />
            </div>
            <h3 className="font-display font-bold text-xl text-leaf-800 mb-2">Upload Crop Image</h3>
            <p className="text-sm text-leaf-600 mb-4 max-w-sm">
              Take a clear photo of the affected leaf, fruit, or stem. Our AI will analyze it instantly.
            </p>
            <Button variant="primary">
              <Scan className="w-4 h-4 mr-2" /> Choose Image
            </Button>
            <input 
              ref={fileInputRef}
              type="file" 
              accept="image/*" 
              className="hidden" 
              onChange={handleFileChange} 
            />
          </CardContent>
        </Card>
      )}

      {/* Loading State */}
      {loading && (
        <Card className="p-8 text-center">
          <Loader2 className="w-10 h-10 text-leaf-600 animate-spin mx-auto mb-4" />
          <h3 className="font-display font-bold text-lg text-leaf-800">Analyzing Image...</h3>
          <p className="text-sm text-leaf-600">Our AI pathologist is examining the details.</p>
        </Card>
      )}

      {/* Error State */}
      {error && (
        <Card className="p-6 border-red-200 bg-red-50">
          <div className="flex items-start gap-3">
            <AlertTriangle className="w-6 h-6 text-red-600 flex-shrink-0 mt-0.5" />
            <div>
              <h3 className="font-bold text-red-800">Analysis Failed</h3>
              <p className="text-sm text-red-700 mt-1">{error}</p>
              <Button variant="outline" size="sm" className="mt-3" onClick={resetScanner}>
                Try Again
              </Button>
            </div>
          </div>
        </Card>
      )}

      {/* Results Display */}
      {result && image && (
        <div className="space-y-6 animate-fade-in-up">
          {/* Image Preview & Summary */}
          <Card className="overflow-hidden">
            <div className="relative h-64 bg-gray-100">
              <img src={image} alt="Scanned crop" className="w-full h-full object-cover" />
              <button 
                onClick={resetScanner}
                className="absolute top-3 right-3 p-2 bg-white/90 backdrop-blur rounded-full hover:bg-white shadow-md transition-all"
              >
                <X className="w-5 h-5 text-gray-700" />
              </button>
            </div>
            <CardContent className="p-6">
              <div className="flex flex-wrap items-center gap-2 mb-3">
                <Badge variant={result.cause === 'Healthy' ? 'success' : 'warning'}>
                  {result.cause}
                </Badge>
                <Badge variant="info">{result.confidence} Confidence</Badge>
              </div>
              <h2 className="font-display font-bold text-2xl text-leaf-800 mb-1">
                {result.diseaseName === 'Healthy' ? '✅ Plant Looks Healthy!' : `⚠️ ${result.diseaseName}`}
              </h2>
              <p className="text-sm text-gray-600 italic mb-3">Identified Crop: {result.cropIdentified}</p>
              <p className="text-leaf-700 leading-relaxed">{result.description}</p>
            </CardContent>
          </Card>

          {/* Remedies Grid */}
          <div className="grid md:grid-cols-2 gap-4">
            {/* Organic */}
            <Card className="border-emerald-200 bg-emerald-50/50">
              <CardHeader className="pb-2">
                <h3 className="font-bold text-emerald-800 flex items-center gap-2">
                  <Leaf className="w-5 h-5" /> Organic Remedies
                </h3>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {result.organicRemedies.map((remedy, i) => (
                    <li key={i} className="text-sm text-emerald-900 flex gap-2">
                      <span className="text-emerald-600 font-bold">•</span> {remedy}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            {/* Chemical */}
            <Card className="border-sky-200 bg-sky-50/50">
              <CardHeader className="pb-2">
                <h3 className="font-bold text-sky-800 flex items-center gap-2">
                  <FlaskConical className="w-5 h-5" /> Chemical Remedies
                </h3>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {result.chemicalRemedies.map((remedy, i) => (
                    <li key={i} className="text-sm text-sky-900 flex gap-2">
                      <span className="text-sky-600 font-bold">•</span> {remedy}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>

          {/* Prevention */}
          <Card className="border-leaf-200 bg-leaf-50/50">
            <CardHeader className="pb-2">
              <h3 className="font-bold text-leaf-800 flex items-center gap-2">
                <ShieldCheck className="w-5 h-5" /> Prevention Tips
              </h3>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2">
                {result.preventionTips.map((tip, i) => (
                  <li key={i} className="text-sm text-leaf-900 flex gap-2">
                    <span className="text-leaf-600 font-bold">✓</span> {tip}
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          <div className="text-center">
            <Button variant="outline" onClick={resetScanner}>
              <Scan className="w-4 h-4 mr-2" /> Scan Another Image
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}

// Helper components for the card layout
function CardHeader({ children, className }: { children: React.ReactNode; className?: string }) {
  return <div className={`px-6 pt-6 ${className}`}>{children}</div>;
}
