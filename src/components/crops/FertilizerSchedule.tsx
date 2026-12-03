import { Leaf, FlaskConical } from 'lucide-react';
import type { FertilizerEntry, SprayEntry } from '@/data/crops-database';
import { cn } from '@/lib/utils';

export function FertilizerSchedule({ fertilizers, sprays }: { fertilizers: FertilizerEntry[]; sprays: SprayEntry[] }) {
  return (
    <div className="space-y-6">
      <div>
        <h4 className="font-bold text-leaf-800 mb-3 flex items-center gap-2">
          <Leaf className="w-5 h-5" /> Fertilizer Schedule
        </h4>
        <div className="space-y-2">
          {fertilizers.map((f, idx) => (
            <div key={idx} className="border border-leaf-100 rounded-xl p-4 bg-white">
              <div className="flex items-start justify-between gap-2 mb-2">
                <h5 className="font-semibold text-leaf-800">{f.stage}</h5>
                <span className={cn(
                  'text-xs font-semibold px-2 py-0.5 rounded-full',
                  f.type === 'Organic' ? 'bg-emerald-100 text-emerald-800' : 'bg-sky-100 text-sky-800',
                )}>
                  {f.type}
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm">
                <div>
                  <span className="text-leaf-600 text-xs">Product</span>
                  <p className="font-medium text-leaf-800">{f.product}</p>
                </div>
                <div>
                  <span className="text-leaf-600 text-xs">Dosage</span>
                  <p className="font-medium text-leaf-800">{f.dosage}</p>
                </div>
              </div>
              <p className="text-xs text-leaf-700 mt-2">
                <span className="font-semibold">Method:</span> {f.method}
              </p>
              <p className="text-xs text-amber-700 mt-1">
                <span className="font-semibold">⚠️</span> {f.precautions}
              </p>
            </div>
          ))}
        </div>
      </div>

      <div>
        <h4 className="font-bold text-leaf-800 mb-3 flex items-center gap-2">
          <FlaskConical className="w-5 h-5" /> Spray Schedule
        </h4>
        <div className="space-y-2">
          {sprays.map((s, idx) => (
            <div key={idx} className="border border-leaf-100 rounded-xl p-4 bg-white">
              <div className="flex items-start justify-between gap-2 mb-2">
                <h5 className="font-semibold text-leaf-800">{s.purpose}</h5>
                <span className={cn(
                  'text-xs font-semibold px-2 py-0.5 rounded-full',
                  s.type === 'Organic' ? 'bg-emerald-100 text-emerald-800' : 'bg-sky-100 text-sky-800',
                )}>
                  {s.type}
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm mb-2">
                <div>
                  <span className="text-leaf-600 text-xs">Product</span>
                  <p className="font-medium text-leaf-800">{s.product}</p>
                </div>
                <div>
                  <span className="text-leaf-600 text-xs">Dosage</span>
                  <p className="font-medium text-leaf-800">{s.dosage}</p>
                </div>
              </div>
              <p className="text-xs text-leaf-700">
                <span className="font-semibold">Timing:</span> {s.timing}
              </p>
              <div className="mt-2">
                <span className="text-xs font-semibold text-leaf-700">Safety gear:</span>
                <div className="flex flex-wrap gap-1 mt-1">
                  {s.safetyGear.map((g, i) => (
                    <span key={i} className="text-xs bg-leaf-50 text-leaf-800 px-2 py-0.5 rounded-full">
                      {g}
                    </span>
                  ))}
                </div>
              </div>
              <p className="text-xs text-amber-700 mt-2">
                <span className="font-semibold">⚠️</span> {s.precautions}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}