import type { ReactNode } from 'react';
import Navigation from './Navigation';

// Props del layout: recibe cualquier contenido dentro (children)
interface LayoutProps {
  children: ReactNode;
}

// Componente Layout principal
export default function Layout({ children }: LayoutProps) {
  return (
    // Contenedor principal de la página, columna flexible que ocupa toda la pantalla
    <div className="min-h-screen flex flex-col">

      {/* Header con la navegación */}
      <header>
        <Navigation /> {/* Barra de navegación fija en la parte superior */}
      </header>

      {/* Contenido principal de la página */}
      <main className="flex-1 bg-gray-50">
        {/* Centrado y con padding, contenido dinámico pasado como children */}
        <div className="max-w-7xl mx-auto p-6">
          {children}
        </div>
      </main>

      {/* Footer simple */}
      <footer className="bg-gray-800 text-white text-center p-4">
        <p className="text-sm">
          © 2025 Tasques Mòduls - Tots els drets reservats
        </p>
      </footer>

    </div>
  );
}