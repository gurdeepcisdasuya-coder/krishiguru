import { CalendarDays } from 'lucide-react';
import { PlannerCalendar } from '@/components/planner/PlannerCalendar';

export default function PlannerPage() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-amber-500 to-amber-700 flex items-center justify-center shadow-soft">
            <CalendarDays className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="font-display font-bold text-3xl sm:text-4xl text-leaf-800">Smart Farm Planner</h1>
            <p className="text-leaf-700">Plan your crops and track daily tasks.</p>
          </div>
        </div>
      </div>
      <PlannerCalendar />
    </div>
  );
}