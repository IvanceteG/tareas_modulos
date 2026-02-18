import React, { useState, useEffect } from 'react';
import { CicleSelector } from '../../CicleSelector';
import { ModulList } from './ModulList';
import { ModulsORM } from '../../../types/orm'; // Ajusta según dónde pongas el ORM
import { type Cicle, type ModulPublic } from '../../../types/index'; // Ruta corregida

export const ModulsViewer: React.FC = () => {
  const [selectedCicleId, setSelectedCicleId] = useState<string | null>(null);
  const [moduls, setModuls] = useState<ModulPublic[]>([]);
  const [cicles, setCicles] = useState<Cicle[]>([]);

  useEffect(() => {
    const allCicles = ModulsORM.getCicles();
    setCicles(allCicles);
  }, []);

  useEffect(() => {
    if (selectedCicleId) {
      const modulsCicle = ModulsORM.getModulsByCicle(selectedCicleId);
      setModuls(modulsCicle);
    } else {
      setModuls([]);
    }
  }, [selectedCicleId]);

  const selectedCicle = selectedCicleId ? ModulsORM.getCicleById(selectedCicleId) : null;

  return (
    
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50">
      <div className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Ciclos Formativos
          </h1>
          <p className="text-gray-600">
            Explora los módulos de los diferentes ciclos formativos disponibles
          </p>
        </div>

        <CicleSelector
          cicles={cicles}
          selectedCicleId={selectedCicleId}
          onSelect={setSelectedCicleId}
        />

        {selectedCicle && (
          <div className="mb-6 bg-white rounded-lg p-6 shadow-sm border border-gray-200">
            <h2 className="text-2xl font-bold text-gray-900 mb-2">
              {selectedCicle.nom}
            </h2>
            <div className="flex flex-wrap gap-2 text-sm text-gray-600">
              <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full font-medium">
                Grado {selectedCicle.grau}
              </span>
              <span className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full font-medium">
                {selectedCicle.familia}
              </span>
              <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full font-medium">
                {moduls.length} módulos
              </span>
            </div>
          </div>
        )}

        {moduls.length > 0 ? (
          <ModulList moduls={moduls} />
        ) : selectedCicleId ? (
          <div className="text-center py-12 text-gray-500">
            No se han encontrado módulos para este ciclo
          </div>
        ) : (
          <div className="text-center py-12 text-gray-500">
            Selecciona un ciclo formativo para ver sus módulos
          </div>
        )}
      </div>
    </div>
  );
};
