'use client';
import { useState } from 'react';
import type { Article } from '@/data/academy-data';
import { Card, CardContent } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Modal } from '@/components/ui/Modal';
import { Clock, BookOpen, ChevronDown, Play, HelpCircle, Image as ImageIcon, MonitorPlay } from 'lucide-react';

export function ArticleCard({ article }: { article: Article }) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Card
        className="cursor-pointer hover:shadow-card hover:-translate-y-1 transition-all"
        onClick={() => setOpen(true)}
      >
        <div className="p-5">
          <div className="flex items-start gap-3 mb-3">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-leaf-100 to-leaf-200 flex items-center justify-center text-3xl flex-shrink-0">
              {article.emoji}
            </div>
            <div className="flex-1">
              <h3 className="font-display font-bold text-lg text-leaf-800 leading-tight mb-1">
                {article.title}
              </h3>
              <div className="flex items-center gap-2 text-xs text-leaf-600">
                <Badge>{article.category}</Badge>
                <span className="flex items-center gap-1">
                  <Clock className="w-3 h-3" /> {article.readTime}
                </span>
              </div>
            </div>
          </div>
          <p className="text-sm text-leaf-700 line-clamp-2 mb-3">{article.summary}</p>
          <div className="flex items-center justify-between text-sm font-semibold text-leaf-600">
            <span className="flex items-center gap-1">
              <BookOpen className="w-4 h-4" /> Read & Watch
            </span>
            <ChevronDown className="w-4 h-4" />
          </div>
        </div>
      </Card>

      <Modal open={open} onClose={() => setOpen(false)} title={article.title} className="sm:max-w-3xl">
        <div className="p-5 space-y-6">
          {/* Header Badges */}
          <div className="flex flex-wrap items-center gap-2">
            <Badge>{article.category}</Badge>
            <Badge variant={article.level === 'Beginner' ? 'success' : 'warning'}>
              {article.level}
            </Badge>
            <span className="text-xs text-leaf-600 flex items-center gap-1">
              <Clock className="w-3 h-3" /> {article.readTime}
            </span>
          </div>

          <p className="text-leaf-800 font-medium text-lg">{article.summary}</p>

          {/* YouTube Video Embed */}
          {article.youtubeId && (
            <div className="rounded-2xl overflow-hidden border border-leaf-200 shadow-soft bg-black">
              <div className="relative pb-[56.25%] h-0">
                <iframe
                  className="absolute top-0 left-0 w-full h-full"
                  src={`https://www.youtube.com/embed/${article.youtubeId}`}
                  title={article.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
              <div className="bg-leaf-800 text-white px-4 py-2 flex items-center gap-2 text-sm font-semibold">
                <MonitorPlay className="w-4 h-4" /> Video Tutorial
              </div>
            </div>
          )}

          {/* Visual Patterns Section */}
          {article.visualPatterns && article.visualPatterns.length > 0 && (
            <div>
              <h4 className="font-bold text-leaf-800 mb-3 flex items-center gap-2 text-lg">
                <ImageIcon className="w-5 h-5 text-leaf-600" /> Visual Guide & Patterns
              </h4>
              <div className="space-y-4">
                {article.visualPatterns.map((pattern, i) => (
                  <div key={i} className="bg-soil-50 border border-soil-200 rounded-xl p-5">
                    <h5 className="font-bold text-soil-900 mb-2">{pattern.title}</h5>
                    <p className="text-sm text-soil-800 mb-3">{pattern.description}</p>
                    <div className="bg-white border border-soil-200 rounded-lg p-4 font-mono text-sm text-leaf-800 whitespace-pre-line shadow-inner">
                      {pattern.asciiArt}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Text Content */}
          <div>
            <h4 className="font-bold text-leaf-800 mb-3 flex items-center gap-2 text-lg">
              <BookOpen className="w-5 h-5 text-leaf-600" /> Detailed Guide
            </h4>
            <div className="space-y-3">
              {article.content.map((para, i) => (
                <p key={i} className="text-leaf-700 leading-relaxed">{para}</p>
              ))}
            </div>
          </div>

          {/* FAQ Section */}
          {article.faq && article.faq.length > 0 && (
            <div>
              <h4 className="font-bold text-leaf-800 mb-3 flex items-center gap-2 text-lg">
                <HelpCircle className="w-5 h-5 text-leaf-600" /> Frequently Asked Questions
              </h4>
              <div className="space-y-3">
                {article.faq.map((item, i) => (
                  <div key={i} className="bg-leaf-50 rounded-xl p-4 border border-leaf-100">
                    <p className="font-semibold text-leaf-800 mb-1">Q: {item.q}</p>
                    <p className="text-sm text-leaf-700">A: {item.a}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </Modal>
    </>
  );
}