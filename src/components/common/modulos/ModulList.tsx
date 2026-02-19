import React from 'react';
import { type ModulPublic } from '../../../types/index';

interface ModulListProps {
  moduls: ModulPublic[];
}

export const ModulList: React.FC<ModulListProps> = ({ moduls }) => {
  const modulsCurs1 = moduls.filter(m => m.curs === 1);
  const modulsCurs2 = moduls.filter(m => m.curs === 2);

  return (
    <div className="space-y-8">
      {modulsCurs1.length > 0 && (
        <div>
          <h3 className="text-xl font-semibold text-gray-800 mb-4">Primer Curs</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {modulsCurs1.map(modul => (
              <div key={modul.id} className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
                <span className="text-xs font-semibold text-indigo-400 uppercase tracking-wider">
                  {modul.curs}º curso
                </span>
                <h3 className="text-gray-800 font-semibold text-base mt-2">{modul.nom}</h3>
              </div>
            ))}
          </div>
        </div>
      )}

      {modulsCurs2.length > 0 && (
        <div>
          <h3 className="text-xl font-semibold text-gray-800 mb-4">Segon Curs</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {modulsCurs2.map(modul => (
              <div key={modul.id} className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
                <span className="text-xs font-semibold text-indigo-400 uppercase tracking-wider">
                  {modul.curs}º curso
                </span>
                <h3 className="text-gray-800 font-semibold text-base mt-2">{modul.nom}</h3>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};