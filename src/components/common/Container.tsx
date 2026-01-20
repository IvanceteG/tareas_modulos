// Definimos la estructura de props que recibe el componente Container
interface ContainerProps {
  // children = el contenido que va dentro del contenedor
  children: React.ReactNode;
  // className = clases CSS adicionales opcionales para personalizar
  className?: string;
}

// Componente reutilizable que actúa como envoltorio con estilos consistentes
export function Container({ children, className = "" }: ContainerProps) {
  return (
    // Div con clases Tailwind para mantener consistencia en toda la app
    <div className={`max-w-6xl mx-auto px-4 py-8 ${className}`}>
      {/* Renderizamos el contenido que se pasa al componente */}
      {children}
    </div>
  );
}