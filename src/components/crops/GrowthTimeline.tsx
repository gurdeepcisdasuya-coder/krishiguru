import type { GrowthStage } from '@/data/crops-database';

export function GrowthTimeline({ stages }: { stages: GrowthStage[] }) {
  return (
    <div className="relative">
      <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-leaf-200" />
      <div className="space-y-4">
        {stages.map((stage, idx) => (
          <div key={idx} className="relative pl-16">
            <div className="absolute left-0 w-12 h-12 rounded-full bg-gradient-to-br from-leaf-400 to-leaf-600 flex items-center justify-center text-2xl shadow-soft">
              {stage.icon}
            </div>
            <div className="bg-white border border-leaf-100 rounded-xl p-4 shadow-soft">
              <div className="flex items-start justify-between gap-2 mb-1">
                <h4 className="font-bold text-leaf-800">{stage.name}</h4>
                <span className="text-xs font-semibold text-leaf-600 whitespace-nowrap bg-leaf-50 px-2 py-1 rounded-full">
                  {stage.durationDays[0]}–{stage.durationDays[1]} days
                </span>
              </div>
              <p className="text-sm text-leaf-700">{stage.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}