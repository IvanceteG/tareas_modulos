// Importa React y los hooks useState y useEffect
import React, { useState, useEffect } from 'react';

// Importa el componente selector de ciclos formativos
import { CicleSelector } from '../../CicleSelector';

// Importa el componente que muestra la lista de módulos
import { ModulList } from './ModulList';

// Importa el ORM que contiene funciones para obtener ciclos y módulos
import { ModulsORM } from '../../../types/orm'; 

// Importa los tipos Cicle y ModulPublic
import { type Cicle, type ModulPublic } from '../../../types/index';

// Componente principal que permite visualizar ciclos y módulos
export const ModulsViewer: React.FC = () => {

  // Estado que guarda el id del ciclo seleccionado
  const [selectedCicleId, setSelectedCicleId] = useState<string | null>(null);

  // Estado que guarda los módulos del ciclo seleccionado
  const [moduls, setModuls] = useState<ModulPublic[]>([]);

  // Estado que guarda todos los ciclos disponibles
  const [cicles, setCicles] = useState<Cicle[]>([]);

  // useEffect que se ejecuta al cargar el componente
  useEffect(() => {

    // obtiene todos los ciclos del ORM
    const allCicles = ModulsORM.getCicles();

    // guarda los ciclos en el estado
    setCicles(allCicles);

  }, []); // se ejecuta solo una vez al iniciar

  // useEffect que se ejecuta cuando cambia el ciclo seleccionado
  useEffect(() => {

    // si hay un ciclo seleccionado
    if (selectedCicleId) {

      // obtiene los módulos de ese ciclo
      const modulsCicle = ModulsORM.getModulsByCicle(selectedCicleId);

      // guarda los módulos en el estado
      setModuls(modulsCicle);

    } else {

      // si no hay ciclo seleccionado limpia los módulos
      setModuls([]);
    }

  }, [selectedCicleId]);

  // obtiene el objeto ciclo seleccionado usando su id
  const selectedCicle = selectedCicleId
    ? ModulsORM.getCicleById(selectedCicleId)
    : null;

  return (

    // contenedor principal con fondo degradado
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50">

      <div className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8">

        {/* título de la página */}
        <div className="mb-8">

          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Ciclos Formativos
          </h1>

          <p className="text-gray-600">
            Explora los módulos de los diferentes ciclos formativos disponibles
          </p>

        </div>

        {/* selector de ciclos */}
        <CicleSelector
          cicles={cicles} // lista de ciclos
          selectedCicleId={selectedCicleId} // ciclo seleccionado
          onSelect={setSelectedCicleId} // función para cambiar ciclo
        />

        {/* información del ciclo seleccionado */}
        {selectedCicle && (

          <div className="mb-6 bg-white rounded-lg p-6 shadow-sm border border-gray-200">

            {/* nombre del ciclo */}
            <h2 className="text-2xl font-bold text-gray-900 mb-2">
              {selectedCicle.nom}
            </h2>

            {/* etiquetas con información */}
            <div className="flex flex-wrap gap-2 text-sm text-gray-600">

              {/* grado del ciclo */}
              <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full font-medium">
                Grado {selectedCicle.grau}
              </span>

              {/* familia profesional */}
              <span className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full font-medium">
                {selectedCicle.familia}
              </span>

              {/* número de módulos */}
              <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full font-medium">
                {moduls.length} módulos
              </span>

            </div>
          </div>
        )}

        {/* mostrar módulos o mensajes */}
        {moduls.length > 0 ? (

          // si hay módulos se muestra la lista
          <ModulList moduls={moduls} />

        ) : selectedCicleId ? (

          // si hay ciclo seleccionado pero no módulos
          <div className="text-center py-12 text-gray-500">
            No se han encontrado módulos para este ciclo
          </div>

        ) : (

          // si no se ha seleccionado ciclo todavía
          <div className="text-center py-12 text-gray-500">
            Selecciona un ciclo formativo para ver sus módulos
          </div>

        )}

      </div>
    </div>
  );
};