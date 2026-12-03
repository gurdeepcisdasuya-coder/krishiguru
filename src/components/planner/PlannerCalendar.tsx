'use client';
import { useState, useMemo } from 'react';
import { useAppStore } from '@/lib/store';
import { cropsDatabase } from '@/data/crops-database';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Modal } from '@/components/ui/Modal';
import { Plus, Trash2, Droplets, Leaf, FlaskConical, CalendarDays } from 'lucide-react';
import { cn } from '@/lib/utils';
import { addDays, format, differenceInDays, isToday, parseISO } from 'date-fns';

export function PlannerCalendar() {
  const { plannerEntries, addPlannerEntry, removePlannerEntry, tasks, addTask, toggleTask, removeTasksForPlanner } = useAppStore();
  const [showAdd, setShowAdd] = useState(false);
  const [selectedCrop, setSelectedCrop] = useState('');
  const [plantingDate, setPlantingDate] = useState('');

  const handleAdd = () => {
    const crop = cropsDatabase.find((c) => c.slug === selectedCrop);
    if (!crop || !plantingDate) return;
    const id = `${crop.slug}-${Date.now()}`;
    addPlannerEntry({ id, cropSlug: crop.slug, cropName: crop.name, plantingDate, emoji: crop.emoji });

    // Auto-generate tasks from crop data
    const start = parseISO(plantingDate);
    crop.irrigation.forEach((irr, i) => {
      const dayOffset = i === 0 ? 1 : 7 + i * 10;
      addTask({
        id: `${id}-irr-${i}`,
        plannerId: id,
        title: `Irrigate: ${irr.stage}`,
        dueDate: format(addDays(start, dayOffset), 'yyyy-MM-dd'),
        category: 'Irrigation',
        completed: false,
      });
    });
    crop.fertilizers.slice(0, 3).forEach((f, i) => {
      const dayOffset = i === 0 ? 0 : 25 + i * 20;
      addTask({
        id: `${id}-fert-${i}`,
        plannerId: id,
        title: `Fertilize: ${f.stage}`,
        dueDate: format(addDays(start, dayOffset), 'yyyy-MM-dd'),
        category: 'Fertilizer',
        completed: false,
      });
    });
    crop.sprays.slice(0, 2).forEach((s, i) => {
      const dayOffset = 30 + i * 20;
      addTask({
        id: `${id}-spray-${i}`,
        plannerId: id,
        title: `Spray: ${s.purpose}`,
        dueDate: format(addDays(start, dayOffset), 'yyyy-MM-dd'),
        category: 'Spray',
        completed: false,
      });
    });

    setShowAdd(false);
    setSelectedCrop('');
    setPlantingDate('');
  };

  const handleRemove = (id: string) => {
    removePlannerEntry(id);
    removeTasksForPlanner(id);
  };

  const allTasks = useMemo(() => {
    return [...tasks].sort((a, b) => a.dueDate.localeCompare(b.dueDate));
  }, [tasks]);

  const todayTasks = allTasks.filter((t) => isToday(parseISO(t.dueDate)));
  const upcomingTasks = allTasks.filter((t) => !isToday(parseISO(t.dueDate)) && parseISO(t.dueDate) >= new Date());

  const categoryIcons = {
    Irrigation: Droplets,
    Fertilizer: Leaf,
    Spray: FlaskConical,
    Other: CalendarDays,
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="font-display font-bold text-2xl text-leaf-800">My Crop Plans</h2>
          <p className="text-leaf-700 text-sm">Active plans: {plannerEntries.length}</p>
        </div>
        <Button onClick={() => setShowAdd(true)} size="lg">
          <Plus className="w-5 h-5" /> New Plan
        </Button>
      </div>

      {plannerEntries.length === 0 ? (
        <Card className="p-10 text-center">
          <CalendarDays className="w-16 h-16 text-leaf-300 mx-auto mb-4" />
          <h3 className="font-display font-bold text-xl text-leaf-800 mb-2">No plans yet</h3>
          <p className="text-leaf-700 mb-4">Create your first crop plan to get a personalized task calendar.</p>
          <Button onClick={() => setShowAdd(true)}>
            <Plus className="w-5 h-5" /> Create Plan
          </Button>
        </Card>
      ) : (
        <div className="grid md:grid-cols-2 gap-4">
          {plannerEntries.map((entry) => {
            const crop = cropsDatabase.find((c) => c.slug === entry.cropSlug);
            if (!crop) return null;
            const start = parseISO(entry.plantingDate);
            const harvestDate = addDays(start, crop.lifecycleDays);
            const daysIn = differenceInDays(new Date(), start);
            const progress = Math.min(100, Math.max(0, (daysIn / crop.lifecycleDays) * 100));
            return (
              <Card key={entry.id} className="overflow-hidden">
                <div className={cn('h-24 bg-gradient-to-br relative', crop.heroColor)}>
                  <div className="absolute inset-0 flex items-center justify-between px-5">
                    <span className="text-5xl">{crop.emoji}</span>
                    <button
                      onClick={() => handleRemove(entry.id)}
                      className="p-2 rounded-full bg-white/80 hover:bg-white min-h-[40px] min-w-[40px] flex items-center justify-center"
                      aria-label="Remove plan"
                    >
                      <Trash2 className="w-4 h-4 text-red-600" />
                    </button>
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="font-display font-bold text-lg text-leaf-800">{crop.name}</h3>
                  <p className="text-xs text-leaf-600 mb-3">
                    Planted {format(start, 'dd MMM yyyy')} · Harvest {format(harvestDate, 'dd MMM yyyy')}
                  </p>
                  <div className="mb-2 flex items-center justify-between text-xs">
                    <span className="text-leaf-700">Day {Math.max(0, daysIn)} of {crop.lifecycleDays}</span>
                    <span className="font-semibold text-leaf-800">{Math.round(progress)}%</span>
                  </div>
                  <div className="h-2 bg-leaf-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-leaf-400 to-leaf-600 transition-all"
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      )}

      <div>
        <h2 className="font-display font-bold text-2xl text-leaf-800 mb-4">Today's Tasks</h2>
        {todayTasks.length === 0 ? (
          <Card className="p-6 text-center text-leaf-700">
            🎉 No tasks for today. Enjoy the farm!
          </Card>
        ) : (
          <div className="space-y-2">
            {todayTasks.map((task) => {
              const Icon = categoryIcons[task.category];
              return (
                <Card
                  key={task.id}
                  className={cn(
                    'p-4 flex items-center gap-3 cursor-pointer transition-all',
                    task.completed && 'opacity-60',
                  )}
                  onClick={() => toggleTask(task.id)}
                >
                  <div className={cn(
                    'w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0',
                    task.category === 'Irrigation' && 'bg-sky-100 text-sky-700',
                    task.category === 'Fertilizer' && 'bg-emerald-100 text-emerald-700',
                    task.category === 'Spray' && 'bg-amber-100 text-amber-700',
                    task.category === 'Other' && 'bg-leaf-100 text-leaf-700',
                  )}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="flex-1">
                    <p className={cn('font-semibold text-leaf-800', task.completed && 'line-through')}>
                      {task.title}
                    </p>
                    <p className="text-xs text-leaf-600">Today</p>
                  </div>
                  <div className={cn(
                    'w-6 h-6 rounded-full border-2 flex items-center justify-center',
                    task.completed ? 'bg-leaf-600 border-leaf-600' : 'border-leaf-300',
                  )}>
                    {task.completed && <span className="text-white text-xs">✓</span>}
                  </div>
                </Card>
              );
            })}
          </div>
        )}
      </div>

      <div>
        <h2 className="font-display font-bold text-2xl text-leaf-800 mb-4">Upcoming</h2>
        {upcomingTasks.length === 0 ? (
          <Card className="p-6 text-center text-leaf-700">No upcoming tasks.</Card>
        ) : (
          <div className="space-y-2">
            {upcomingTasks.slice(0, 10).map((task) => {
              const Icon = categoryIcons[task.category];
              return (
                <Card key={task.id} className="p-4 flex items-center gap-3">
                  <div className={cn(
                    'w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0',
                    task.category === 'Irrigation' && 'bg-sky-100 text-sky-700',
                    task.category === 'Fertilizer' && 'bg-emerald-100 text-emerald-700',
                    task.category === 'Spray' && 'bg-amber-100 text-amber-700',
                    task.category === 'Other' && 'bg-leaf-100 text-leaf-700',
                  )}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="flex-1">
                    <p className="font-semibold text-leaf-800">{task.title}</p>
                    <p className="text-xs text-leaf-600">{format(parseISO(task.dueDate), 'dd MMM yyyy')}</p>
                  </div>
                </Card>
              );
            })}
          </div>
        )}
      </div>

      <Modal open={showAdd} onClose={() => setShowAdd(false)} title="Create New Crop Plan">
        <div className="p-5 space-y-4">
          <div>
            <label className="block text-sm font-semibold text-leaf-800 mb-2">Select Crop</label>
            <select
              value={selectedCrop}
              onChange={(e) => setSelectedCrop(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-leaf-200 bg-white min-h-[48px]"
            >
              <option value="">Choose a crop...</option>
              {cropsDatabase.map((c) => (
                <option key={c.slug} value={c.slug}>{c.emoji} {c.name}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-semibold text-leaf-800 mb-2">Planting Date</label>
            <input
              type="date"
              value={plantingDate}
              onChange={(e) => setPlantingDate(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-leaf-200 bg-white min-h-[48px]"
            />
          </div>
          <Button onClick={handleAdd} disabled={!selectedCrop || !plantingDate} size="lg" className="w-full">
            <Plus className="w-5 h-5" /> Create Plan
          </Button>
        </div>
      </Modal>
    </div>
  );
}