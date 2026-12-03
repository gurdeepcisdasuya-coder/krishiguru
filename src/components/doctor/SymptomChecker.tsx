'use client';
import { useState } from 'react';
import { allAffectedParts, allSymptoms, diseasesDatabase } from '@/data/diseases-database';
import type { AffectedPart, Symptom, Disease } from '@/data/diseases-database';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { DiseaseCard } from './DiseaseCard';
import { ArrowLeft, Leaf, AlertCircle, CheckCircle2 } from 'lucide-react';
import { cn } from '@/lib/utils';

type Step = 'part' | 'symptom' | 'results';

export function SymptomChecker() {
  const [step, setStep] = useState<Step>('part');
  const [selectedPart, setSelectedPart] = useState<AffectedPart | null>(null);
  const [selectedSymptoms, setSelectedSymptoms] = useState<Symptom[]>([]);
  const [results, setResults] = useState<Disease[]>([]);

  const reset = () => {
    setStep('part');
    setSelectedPart(null);
    setSelectedSymptoms([]);
    setResults([]);
  };

  const handlePartSelect = (part: AffectedPart) => {
    setSelectedPart(part);
    setStep('symptom');
  };

  const toggleSymptom = (symptom: Symptom) => {
    setSelectedSymptoms((prev) =>
      prev.includes(symptom) ? prev.filter((s) => s !== symptom) : [...prev, symptom],
    );
  };

  const findMatches = () => {
    if (!selectedPart) return;
    const matches = diseasesDatabase.filter((d) => {
      const partMatch = d.affectedParts.includes(selectedPart);
      const symptomMatch = d.symptoms.some((s) => selectedSymptoms.includes(s));
      return partMatch && symptomMatch;
    });
    setResults(matches);
    setStep('results');
  };

  return (
    <div>
      {step !== 'part' && (
        <button
          onClick={() => {
            if (step === 'results') setStep('symptom');
            else setStep('part');
          }}
          className="mb-4 text-leaf-700 hover:text-leaf-900 flex items-center gap-1 font-medium"
        >
          <ArrowLeft className="w-4 h-4" /> Back
        </button>
      )}

      {step === 'part' && (
        <div>
          <div className="mb-6">
            <h3 className="font-display font-bold text-2xl text-leaf-800 mb-2">
              Step 1: Which part is affected?
            </h3>
            <p className="text-leaf-700">Tap the part of the plant showing problems.</p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {allAffectedParts.map((part) => (
              <button
                key={part}
                onClick={() => handlePartSelect(part)}
                className="p-6 rounded-2xl border-2 border-leaf-200 hover:border-leaf-500 hover:bg-leaf-50 transition-all bg-white min-h-[120px] flex flex-col items-center justify-center gap-2"
              >
                <Leaf className="w-10 h-10 text-leaf-600" />
                <span className="font-semibold text-leaf-800">{part}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      {step === 'symptom' && (
        <div>
          <div className="mb-6">
            <h3 className="font-display font-bold text-2xl text-leaf-800 mb-2">
              Step 2: What symptoms do you see?
            </h3>
            <p className="text-leaf-700">Select all that apply on the <strong>{selectedPart}</strong>.</p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-6">
            {allSymptoms.map((symptom) => {
              const selected = selectedSymptoms.includes(symptom);
              return (
                <button
                  key={symptom}
                  onClick={() => toggleSymptom(symptom)}
                  className={cn(
                    'p-4 rounded-2xl border-2 transition-all font-semibold min-h-[80px] flex items-center justify-center text-center',
                    selected
                      ? 'bg-leaf-600 border-leaf-600 text-white'
                      : 'bg-white border-leaf-200 text-leaf-800 hover:border-leaf-500',
                  )}
                >
                  {symptom}
                </button>
              );
            })}
          </div>
          <Button
            onClick={findMatches}
            disabled={selectedSymptoms.length === 0}
            size="lg"
            className="w-full"
          >
            <CheckCircle2 className="w-5 h-5" />
            Diagnose ({selectedSymptoms.length} selected)
          </Button>
        </div>
      )}

      {step === 'results' && (
        <div>
          <div className="mb-6">
            <h3 className="font-display font-bold text-2xl text-leaf-800 mb-2">
              Possible Diagnoses
            </h3>
            <p className="text-leaf-700">
              {results.length > 0
                ? `Found ${results.length} possible condition${results.length > 1 ? 's' : ''}. Review each below.`
                : 'No matching conditions found. Try different symptoms or consult a local expert.'}
            </p>
          </div>
          {results.length === 0 ? (
            <Card className="p-8 text-center">
              <AlertCircle className="w-12 h-12 text-amber-500 mx-auto mb-3" />
              <p className="text-leaf-700">No matches found.</p>
            </Card>
          ) : (
            <div className="space-y-4">
              {results.map((d) => <DiseaseCard key={d.slug} disease={d} />)}
            </div>
          )}
          <Button onClick={reset} variant="outline" size="lg" className="w-full mt-6">
            Start New Diagnosis
          </Button>
        </div>
      )}
    </div>
  );
}