// Componente para mostrar un spinner de carga
export function Loading() {
  return (
    <div className="flex items-center justify-center min-h-screen">
      {/* Contenedor del spinner */}
      <div className="text-center">
        {/* Spinner animado */}
        <div className="inline-block">
          <div className="w-12 h-12 border-4 border-indigo-200 border-t-indigo-600 rounded-full animate-spin"></div>
        </div>
        
        {/* Texto de carga */}
        <p className="mt-4 text-gray-600 font-medium">Cargando...</p>
      </div>
    </div>
  );
}