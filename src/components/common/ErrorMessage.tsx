interface ErrorMessageProps {
  message: string;
  onClose?: () => void;
}

// Componente para mostrar mensajes de error
export function ErrorMessage({ message, onClose }: ErrorMessageProps) {
  return (
    <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-4">
      {/* Contenedor con flex para alinear el mensaje y el botón */}
      <div className="flex justify-between items-center">
        {/* Icono de error y mensaje */}
        <div className="flex items-center gap-3">
          <span className="text-red-600 text-xl">✕</span>
          <p className="text-red-700 font-medium">{message}</p>
        </div>
        
        {/* Botón para cerrar si se proporciona la función */}
        {onClose && (
          <button
            onClick={onClose}
            className="text-red-600 hover:text-red-700 font-bold"
          >
            ✕
          </button>
        )}
      </div>
    </div>
  );
}