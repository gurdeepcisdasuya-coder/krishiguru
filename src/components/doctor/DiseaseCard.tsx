import { useState } from 'react';
import type { Disease } from '@/data/diseases-database';
import { Card, CardContent } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { AlertTriangle, Leaf, FlaskConical, Shield, ChevronDown, ChevronUp } from 'lucide-react';
import { cn } from '@/lib/utils';

export function DiseaseCard({ disease }: { disease: Disease }) {
  const [expanded, setExpanded] = useState(false);

  const causeColors: Record<string, 'danger' | 'warning' | 'info' | 'success'> = {
    Fungal: 'warning',
    Bacterial: 'danger',
    Viral: 'danger',
    Nematode: 'info',
    Nutrient: 'info',
    Pest: 'warning',
  };

  return (
    <Card>
      <div className="bg-gradient-to-br from-leaf-50 to-soil-50 p-6 flex items-center gap-4">
        <div className="w-20 h-20 rounded-2xl bg-white flex items-center justify-center text-4xl shadow-soft flex-shrink-0">
          🔬
        </div>
        <div className="flex-1">
          <h3 className="font-display font-bold text-xl text-leaf-800 mb-1">{disease.name}</h3>
          {disease.pathogen && (
            <p className="text-xs italic text-leaf-600 mb-2">{disease.pathogen}</p>
          )}
          <div className="flex flex-wrap gap-1.5">
            <Badge variant={causeColors[disease.cause]}>{disease.cause}</Badge>
            {disease.affectedParts.slice(0, 3).map((p) => (
              <Badge key={p} variant="default">{p}</Badge>
            ))}
          </div>
        </div>
      </div>
      <CardContent>
        <p className="text-sm text-leaf-700 mb-4">{disease.description}</p>

        <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 mb-4">
          <h4 className="font-semibold text-amber-900 mb-2 flex items-center gap-2 text-sm">
            <AlertTriangle className="w-4 h-4" /> Early Warning Signs
          </h4>
          <ul className="space-y-1">
            {disease.earlyWarningSigns.map((sign, i) => (
              <li key={i} className="text-sm text-amber-900 flex gap-2">
                <span className="text-amber-600">•</span> {sign}
              </li>
            ))}
          </ul>
        </div>

        <button
          onClick={() => setExpanded(!expanded)}
          className="w-full py-3 text-leaf-700 hover:text-leaf-900 font-semibold flex items-center justify-center gap-2 border-t border-leaf-100"
        >
          {expanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          {expanded ? 'Hide' : 'Show'} Remedies & Prevention
        </button>

        {expanded && (
          <div className="mt-4 space-y-4">
            <div>
              <h4 className="font-semibold text-leaf-800 mb-2 flex items-center gap-2">
                <Leaf className="w-4 h-4 text-emerald-600" /> Organic Remedies
              </h4>
              <div className="space-y-2">
                {disease.organicRemedies.map((r, i) => (
                  <div key={i} className="bg-emerald-50 border border-emerald-200 rounded-lg p-3">
                    <p className="font-semibold text-emerald-900 text-sm">{r.title}</p>
                    <p className="text-xs text-emerald-800 mt-1"><strong>Recipe:</strong> {r.recipe}</p>
                    <p className="text-xs text-emerald-800"><strong>Apply:</strong> {r.application}</p>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h4 className="font-semibold text-leaf-800 mb-2 flex items-center gap-2">
                <FlaskConical className="w-4 h-4 text-sky-600" /> Chemical Remedies
              </h4>
              <div className="space-y-2">
                {disease.chemicalRemedies.map((r, i) => (
                  <div key={i} className="bg-sky-50 border border-sky-200 rounded-lg p-3">
                    <p className="font-semibold text-sky-900 text-sm">{r.product}</p>
                    <p className="text-xs text-sky-800 mt-1"><strong>Dosage:</strong> {r.dosage}</p>
                    <p className="text-xs text-sky-800"><strong>Timing:</strong> {r.timing}</p>
                    <div className="flex flex-wrap gap-1 mt-2">
                      {r.safetyGear.map((g, j) => (
                        <span key={j} className="text-xs bg-sky-100 text-sky-800 px-2 py-0.5 rounded-full">
                          {g}
                        </span>
                      ))}
                    </div>
                    <p className="text-xs text-amber-700 mt-2">⚠️ {r.precautions}</p>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h4 className="font-semibold text-leaf-800 mb-2 flex items-center gap-2">
                <Shield className="w-4 h-4 text-leaf-600" /> Prevention
              </h4>
              <ul className="space-y-1.5 bg-leaf-50 border border-leaf-200 rounded-lg p-3">
                {disease.prevention.map((p, i) => (
                  <li key={i} className="text-sm text-leaf-800 flex gap-2">
                    <span className="text-leaf-600">✓</span> {p}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}