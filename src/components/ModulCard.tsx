import React from 'react';
import { BookOpen, Calendar, GraduationCap } from 'lucide-react';
import { type ModulPublic }  from '../types/index';

interface ModulCardProps {
  modul: ModulPublic;
}

export const ModulCard: React.FC<ModulCardProps> = ({ modul }) => {
  return (
    <div className="bg-white border border-gray-200 rounded-lg p-5 hover:shadow-lg transition-shadow duration-200">
      <div className="flex items-start justify-between mb-3">
        <h3 className="text-lg font-semibold text-gray-900 flex-1">{modul.nom}</h3>
        <BookOpen className="w-5 h-5 text-blue-600 flex-shrink-0 ml-2" />
      </div>
      
      <div className="flex items-center gap-4 text-sm text-gray-600">
        <div className="flex items-center gap-1.5">
          <Calendar className="w-4 h-4" />
          <span>{modul.curs === 1 ? '1r Curs' : '2n Curs'}</span>
        </div>
        <div className="flex items-center gap-1.5">
          <GraduationCap className="w-4 h-4" />
          <span>{modul.hores}h</span>
        </div>
      </div>
    </div>
  );
};