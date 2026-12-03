import { Droplets, AlertTriangle } from 'lucide-react';
import type { IrrigationEntry } from '@/data/crops-database';
import { cn } from '@/lib/utils';

export function IrrigationSchedule({ schedule }: { schedule: IrrigationEntry[] }) {
  return (
    <div className="space-y-3">
      {schedule.map((entry, idx) => (
        <div
          key={idx}
          className={cn(
            'border rounded-xl p-4',
            entry.criticalWindow ? 'border-amber-300 bg-amber-50' : 'border-leaf-100 bg-white',
          )}
        >
          <div className="flex items-start gap-3">
            <div className={cn(
              'w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0',
              entry.criticalWindow ? 'bg-amber-500 text-white' : 'bg-leaf-100 text-leaf-700',
            )}>
              {entry.criticalWindow ? <AlertTriangle className="w-5 h-5" /> : <Droplets className="w-5 h-5" />}
            </div>
            <div className="flex-1">
              <div className="flex items-start justify-between gap-2 mb-1">
                <h4 className="font-bold text-leaf-800">{entry.stage}</h4>
                {entry.criticalWindow && (
                  <span className="text-xs font-bold text-amber-800 bg-amber-200 px-2 py-0.5 rounded-full whitespace-nowrap">
                    CRITICAL
                  </span>
                )}
              </div>
              <div className="grid grid-cols-2 gap-2 text-sm mb-2">
                <div>
                  <span className="text-leaf-600 text-xs">Frequency</span>
                  <p className="font-medium text-leaf-800">{entry.frequency}</p>
                </div>
                <div>
                  <span className="text-leaf-600 text-xs">Volume</span>
                  <p className="font-medium text-leaf-800">{entry.volumePerAcre}</p>
                </div>
              </div>
              <p className="text-xs text-leaf-700">{entry.notes}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}