export const CiclosFormativos = [
    'Desarrollo de Aplicaciones Web',
    'Automatización y Robótica Industrial',
    'Sistemas Microinformáticos',
    'Instalaciones Eléctricas y Automáticas'
];

export const modulosMock = {
  'Desarrollo de Aplicaciones Web': [
    {
      id: 'daw1-m1',
      nombre: 'Programación',
      curso: '1',
      cicloFormativo: 'DAW'
    },
    {
      id: 'daw1-m2',
      nombre: 'Bases de Datos',
      curso: '1',
      cicloFormativo: 'DAW'
    },
    {
      id: 'daw2-m1',
      nombre: 'Desarrollo Web en Entorno Cliente',
      curso: '2',
      cicloFormativo: 'DAW'
    },
    {
      id: 'daw2-m2',
      nombre: 'Desarrollo Web en Entorno Servidor',
      curso: '2',
      cicloFormativo: 'DAW'
    }
  ],
  'Desarrollo de Aplicaciones Multiplataforma': [
    {
      id: 'dam1-m1',
      nombre: 'Programación Orientada a Objetos',
      curso: '1',
      cicloFormativo: 'DAM'
    },
    {
      id: 'dam1-m2',
      nombre: 'Bases de Datos Multiplataforma',
      curso: '1',
      cicloFormativo: 'DAM'
    },
    {
      id: 'dam2-m1',
      nombre: 'Desarrollo de Aplicaciones Móviles',
      curso: '2',
      cicloFormativo: 'DAM'
    },
    {
      id: 'dam2-m2',
      nombre: 'Interfaces Gráficas de Usuario',
      curso: '2',
      cicloFormativo: 'DAM'
    }
  ],
  'Administración de Sistemas Informáticos en Red': [
    {
      id: 'asix1-m1',
      nombre: 'Sistemas Operativos',
      curso: '1',
      cicloFormativo: 'ASIX'
    },
    {
      id: 'asix1-m2',
      nombre: 'Redes Locales',
      curso: '1',
      cicloFormativo: 'ASIX'
    },
    {
      id: 'asix2-m1',
      nombre: 'Servicios de Red',
      curso: '2',
      cicloFormativo: 'ASIX'
    },
    {
      id: 'asix2-m2',
      nombre: 'Seguridad en Sistemas',
      curso: '2',
      cicloFormativo: 'ASIX'
    }
  ],
  'Sistemas Microinformáticos y Redes': [
    {
      id: 'smr1-m1',
      nombre: 'Montaje y Mantenimiento de Equipos',
      curso: '1',
      cicloFormativo: 'SMR'
    },
    {
      id: 'smr1-m2',
      nombre: 'Redes Locales',
      curso: '1',
      cicloFormativo: 'SMR'
    },
    {
      id: 'smr2-m1',
      nombre: 'Servicios en Red',
      curso: '2',
      cicloFormativo: 'SMR'
    },
    {
      id: 'smr2-m2',
      nombre: 'Aplicaciones Ofimáticas',
      curso: '2',
      cicloFormativo: 'SMR'
    }
  ]
};

export const mockUsuarios = [
  {
    id: 'u1',
    nombre: 'Carlos',
    apellidos: 'Ramírez López',
    email: 'carlos@example.com',
    password: '123456',
    cicloFormativo: 'DAW',
    rol: 'administrador',
    fechaRegistro: '2025-01-10'
  },
  {
    id: 'u2',
    nombre: 'María',
    apellidos: 'Gómez Ruiz',
    email: 'maria@example.com',
    password: '123456',
    cicloFormativo: 'DAW',
    rol: 'estudiante',
    fechaRegistro: '2025-01-11'
  }
];

export const mockTareas = [
  {
    id: 't1',
    moduloId: 'daw2-m1',
    estudianteId: 'u2',
    titulo: 'Maquetación inicial',
    descripcion: 'Crear estructura HTML y CSS',
    fechaCreacion: '2025-02-01',
    fechaVencimiento: '2025-02-10',
    estado: 'pendiente'
  }
];

export const mockModuloEstudiante = [
  {
    id: 'me1',
    moduloId: 'daw2-m1',
    estudianteId: 'u2',
    notas: {
      trimestre1: null,
      trimestre2: null,
      trimestre3: null,
      ordinaria: null,
      extraordinaria: null
    },
    estado: 'cursando'
  }
];

export function inicializarLocalStorage() {
  if (!localStorage.getItem('usuarios')) {
    localStorage.setItem('usuarios', JSON.stringify(mockUsuarios));
  }

  if (!localStorage.getItem('modulos')) {
    const lista = Object.values(modulosMock).flat();
    localStorage.setItem('modulos', JSON.stringify(lista));
  }

  if (!localStorage.getItem('tareas')) {
    localStorage.setItem('tareas', JSON.stringify(mockTareas));
  }

  if (!localStorage.getItem('modulosEstudiantes')) {
    localStorage.setItem('modulosEstudiantes', JSON.stringify(mockModuloEstudiante));
  }
}