import { Sprout, Heart } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-leaf-800 text-leaf-100 mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <Sprout className="w-6 h-6" />
              <span className="font-display font-bold text-xl">KrishiGuru</span>
            </div>
            <p className="text-sm text-leaf-200">
              Empowering new farmers with knowledge, tools, and technology for sustainable agriculture.
            </p>
          </div>
          <div>
            <h4 className="font-semibold mb-3">Quick Links</h4>
            <ul className="space-y-2 text-sm text-leaf-200">
              <li><a href="/crops" className="hover:text-white">Crop Encyclopedia</a></li>
              <li><a href="/doctor" className="hover:text-white">Plant Doctor</a></li>
              <li><a href="/planner" className="hover:text-white">Farm Planner</a></li>
              <li><a href="/academy" className="hover:text-white">Beginner's Academy</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-3">Disclaimer</h4>
            <p className="text-xs text-leaf-300">
              This app provides general guidance. Always consult local agricultural experts and follow label instructions for pesticides.
            </p>
          </div>
        </div>
        <div className="mt-8 pt-6 border-t border-leaf-700 text-center text-sm text-leaf-300">
          Made with <Heart className="w-4 h-4 inline text-red-400 fill-red-400" /> for farmers everywhere · © 2026 KrishiGuru
        </div>
      </div>
    </footer>
  );
}