// Importa StrictMode de React para detectar problemas potenciales en desarrollo
import { StrictMode } from 'react'

// Importa createRoot, el método moderno de React 18 para montar la app en el DOM
import { createRoot } from 'react-dom/client'

// Importa los estilos globales de la aplicación
import './index.css'

// Importa el componente raíz que contiene toda la app
import App from './App.tsx'

// Selecciona el elemento HTML con id="root" del index.html y crea la raíz de React.
// El ! indica a TypeScript que estamos seguros de que el elemento existe (non-null assertion)
createRoot(document.getElementById('root')!).render(
  // StrictMode envuelve la app para mostrar advertencias adicionales en desarrollo.
  // No afecta al build de producción
  <StrictMode>
    <App />
  </StrictMode>,
)
