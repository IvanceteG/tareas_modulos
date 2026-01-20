import { ReactNode } from 'react';
import Navigation from './Navigation';

interface LayoutProps {
  children: ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Header con Navigation */}
      <header>
        <Navigation />
      </header>

      {/* Contenido principal */}
      <main className="flex-1 bg-gray-50">
        <div className="max-w-7xl mx-auto p-6">
          {children}
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-gray-800 text-white text-center p-4">
        <p className="text-sm">© 2025 Tasques Mòduls - Tots els drets reservats</p>
      </footer>
    </div>
  );
}