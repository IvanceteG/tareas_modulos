import React from 'react';
import { type Cicle } from '../types/index';


//interficie para definir las props que el componente CicleSelector va a recibir, utilizamos Cicle que importamos de 
// types/index para tipar el array de ciclos, 
// selectedCicleId es un string o null, es decir, si es null significa que no se ha seleccionado ningún ciclo, y onSelect es una función que recibe un string y no devuelve nada (void)
interface CicleSelectorProps {
  cicles: Cicle[];
  selectedCicleId: string | null;
  onSelect: (id: string) => void;
}

// Componente para seleccionar un ciclo formativo, 
// React.FC es una forma de definir componentes funcionales con TypeScript
// Utilizamos la interficie CIcleSelectorProps para tipar las props del componente
export const CicleSelector: React.FC<CicleSelectorProps> = ({ 
  cicles, 
  selectedCicleId, 
  onSelect 
}) => {

  return (
    <div className="mb-8">
      <label className="block text-sm font-medium text-gray-700 mb-3">
        Selecciona un ciclo formativo
      </label>
      <select
        value={selectedCicleId || ''}
        onChange={(e) => onSelect(e.target.value)}
        className="w-full md:w-auto min-w-[300px] px-4 py-2.5 bg-white border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-gray-900"
      >
        <option value="">-- Elige un ciclo --</option>
        {cicles.map(cicle => (
          <option key={cicle.id} value={cicle.id}>
            {cicle.nom} ({cicle.grau})
          </option>
        ))}
      </select>
    </div>
  );
};
