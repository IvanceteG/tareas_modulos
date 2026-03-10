// Importa React para poder usar componentes de React
import React from 'react';

// Importa el tipo ModulPublic desde la carpeta types
import { type ModulPublic } from '../../../types/index';

// Define las props que recibirá el componente
interface ModulListProps {

  // moduls será un array de módulos públicos
  moduls: ModulPublic[];
}

// Define el componente funcional de React
export const ModulList: React.FC<ModulListProps> = ({ moduls }) => {

  // Filtra los módulos que pertenecen al curso 1
  const modulsCurs1 = moduls.filter(m => m.curs === 1);

  // Filtra los módulos que pertenecen al curso 2
  const modulsCurs2 = moduls.filter(m => m.curs === 2);

  return (

    // Contenedor principal con separación vertical entre bloques
    <div className="space-y-8">

      {/* Sección de módulos de primer curso */}
      {modulsCurs1.length > 0 && (  // solo se muestra si hay módulos

        <div>

          {/* Título de la sección */}
          <h3 className="text-xl font-semibold text-gray-800 mb-4">
            Primer Curs
          </h3>

          {/* Grid para mostrar los módulos */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">

            {/* Recorre los módulos de primer curso */}
            {modulsCurs1.map(modul => (

              <div
                key={modul.id} // clave única para React
                className="bg-white rounded-xl shadow-sm border border-gray-100 p-5"
              >

                {/* Curso del módulo */}
                <span className="text-xs font-semibold text-indigo-400 uppercase tracking-wider">
                  {modul.curs}º curso
                </span>

                {/* Nombre del módulo */}
                <h3 className="text-gray-800 font-semibold text-base mt-2">
                  {modul.nom}
                </h3>

              </div>
            ))}

          </div>
        </div>
      )}

      {/* Sección de módulos de segundo curso */}
      {modulsCurs2.length > 0 && (  // solo se muestra si hay módulos

        <div>

          {/* Título de la sección */}
          <h3 className="text-xl font-semibold text-gray-800 mb-4">
            Segon Curs
          </h3>

          {/* Grid para mostrar módulos */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">

            {/* Recorre los módulos de segundo curso */}
            {modulsCurs2.map(modul => (

              <div
                key={modul.id} // clave única
                className="bg-white rounded-xl shadow-sm border border-gray-100 p-5"
              >

                {/* Curso */}
                <span className="text-xs font-semibold text-indigo-400 uppercase tracking-wider">
                  {modul.curs}º curso
                </span>

                {/* Nombre del módulo */}
                <h3 className="text-gray-800 font-semibold text-base mt-2">
                  {modul.nom}
                </h3>

              </div>
            ))}

          </div>
        </div>
      )}

    </div>
  );
};