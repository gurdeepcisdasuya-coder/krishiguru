'use client';
import { useState, useEffect } from 'react';
import { MessageCircle, User, Clock, Send, CheckCircle2 } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';

interface Question {
  id: string;
  author: string;
  crop: string;
  question: string;
  date: string;
  answered: boolean;
  answer?: string;
}

const INITIAL_QUESTIONS: Question[] = [
  {
    id: '1',
    author: 'Harpreet Singh',
    crop: 'Wheat',
    question: 'Yellow spots appearing on lower leaves of wheat. What should I spray?',
    date: '2 hours ago',
    answered: true,
    answer: 'This sounds like Early Leaf Blight or Rust. Apply Propiconazole 25% EC @ 1ml/L of water. Ensure you spray in the evening and wear a mask.'
  },
  {
    id: '2',
    author: 'Rajesh Kumar',
    crop: 'Tomato',
    question: 'Flowers are dropping before fruit formation. Why?',
    date: '1 day ago',
    answered: false
  }
];

export default function ForumPage() {
  const [questions, setQuestions] = useState<Question[]>(INITIAL_QUESTIONS);
  const [newQ, setNewQ] = useState({ author: '', crop: 'Wheat', question: '' });

  // Load from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem('krishiguru_forum');
    if (saved) {
      setQuestions(JSON.parse(saved));
    }
  }, []);

  // Save to localStorage on change
  useEffect(() => {
    localStorage.setItem('krishiguru_forum', JSON.stringify(questions));
  }, [questions]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newQ.author || !newQ.question) return;
    
    const q: Question = {
      id: Date.now().toString(),
      author: newQ.author,
      crop: newQ.crop,
      question: newQ.question,
      date: 'Just now',
      answered: false
    };
    
    setQuestions([q, ...questions]);
    setNewQ({ author: '', crop: 'Wheat', question: '' });
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 page-transition">
      <div className="mb-8">
        <h1 className="font-display font-bold text-3xl sm:text-4xl text-leaf-800 mb-2 flex items-center gap-3">
          <MessageCircle className="w-10 h-10 text-leaf-600" />
          Ask an Expert
        </h1>
        <p className="text-leaf-700">Get answers from experienced farmers and agricultural experts.</p>
      </div>

      {/* Ask Question Form */}
      <Card className="mb-8 p-6 bg-leaf-50 border-leaf-200">
        <h2 className="font-bold text-lg text-leaf-800 mb-4">Ask a New Question</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid sm:grid-cols-2 gap-4">
            <input
              type="text"
              placeholder="Your Name"
              value={newQ.author}
              onChange={(e) => setNewQ({...newQ, author: e.target.value})}
              className="px-4 py-3 rounded-xl border border-leaf-200 bg-white focus:border-leaf-500 outline-none"
              required
            />
            <select
              value={newQ.crop}
              onChange={(e) => setNewQ({...newQ, crop: e.target.value})}
              className="px-4 py-3 rounded-xl border border-leaf-200 bg-white focus:border-leaf-500 outline-none"
            >
              <option>Wheat</option>
              <option>Rice</option>
              <option>Tomato</option>
              <option>Potato</option>
              <option>Cotton</option>
              <option>Maize</option>
              <option>Other</option>
            </select>
          </div>
          <textarea
            placeholder="Describe your crop problem in detail..."
            value={newQ.question}
            onChange={(e) => setNewQ({...newQ, question: e.target.value})}
            className="w-full px-4 py-3 rounded-xl border border-leaf-200 bg-white focus:border-leaf-500 outline-none min-h-[100px]"
            required
          />
          <Button type="submit" size="lg" className="w-full sm:w-auto">
            <Send className="w-4 h-4 mr-2" /> Post Question
          </Button>
        </form>
      </Card>

      {/* Questions List */}
      <div className="space-y-4">
        <h2 className="font-bold text-xl text-leaf-800 mb-4">Recent Questions</h2>
        {questions.map((q) => (
          <Card key={q.id} className="p-5 hover:shadow-md transition-shadow">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-full bg-leaf-100 flex items-center justify-center flex-shrink-0">
                <User className="w-5 h-5 text-leaf-700" />
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <span className="font-bold text-leaf-900">{q.author}</span>
                  <Badge variant="default">{q.crop}</Badge>
                  {q.answered && (
                    <span className="flex items-center gap-1 text-xs font-semibold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-full">
                      <CheckCircle2 className="w-3 h-3" /> Answered
                    </span>
                  )}
                </div>
                <p className="text-leaf-800 mb-2">{q.question}</p>
                <div className="flex items-center gap-1 text-xs text-leaf-600 mb-3">
                  <Clock className="w-3 h-3" /> {q.date}
                </div>
                
                {q.answered && q.answer && (
                  <div className="bg-sky-50 border border-sky-200 rounded-xl p-4 mt-2">
                    <p className="text-xs font-bold text-sky-800 mb-1 flex items-center gap-1">
                      👨‍🌾 Expert Reply:
                    </p>
                    <p className="text-sm text-sky-900">{q.answer}</p>
                  </div>
                )}
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
