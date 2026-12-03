'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, Leaf, Calculator, Stethoscope, GraduationCap } from 'lucide-react';
import { cn } from '@/lib/utils';

const items = [
  { href: '/', label: 'Home', icon: Home },
  { href: '/crops', label: 'Crops', icon: Leaf },
  { href: '/schemes', label: 'Schemes', icon: Calculator },
  { href: '/doctors', label: 'Doctors', icon: Stethoscope },
  { href: '/academy', label: 'Academy', icon: GraduationCap },
];

export function MobileNav() {
  const pathname = usePathname();
  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-leaf-100 shadow-card">
      <div className="grid grid-cols-5">
        {items.map((item) => {
          const Icon = item.icon;
          const active = pathname === item.href || (item.href !== '/' && pathname.startsWith(item.href));
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                'flex flex-col items-center justify-center py-3 px-1 gap-1 min-h-[60px]',
                active ? 'text-leaf-700' : 'text-leaf-500',
              )}
            >
              <Icon className={cn('w-5 h-5', active && 'scale-110 transition-transform')} />
              <span className="text-[10px] font-medium">{item.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}