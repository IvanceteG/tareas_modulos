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
  // ── DAW ──────────────────────────────────────────────────────────────────
  // mod-1: Desarrollo Web en Entorno Cliente
  {
    id: 'task-mod1-1',
    moduloId: 'mod-1',
    estudianteId: 'PLACEHOLDER',
    titulo: 'Maquetación responsive con CSS Grid',
    descripcion: 'Crear una página web que se adapte a diferentes tamaños de pantalla usando CSS Grid y Flexbox. Debe incluir header, main con 3 columnas y footer.',
    fechaCreacion: '2026-02-18T08:00:00.000Z',
    fechaVencimiento: '2026-03-04T23:59:00.000Z',
    estado: 'completada',
    nota: 8.5
  },
  {
    id: 'task-mod1-2',
    moduloId: 'mod-1',
    estudianteId: 'PLACEHOLDER',
    titulo: 'Aplicación de tareas con JavaScript puro',
    descripcion: 'Desarrollar una to-do list utilizando solo JavaScript vanilla. Debe permitir añadir, eliminar y marcar tareas como completadas, persistiendo los datos en localStorage.',
    fechaCreacion: '2026-02-18T08:00:00.000Z',
    fechaVencimiento: '2026-03-11T23:59:00.000Z',
    estado: 'en-progreso'
  },
  // mod-2: Desarrollo Web en Entorno Servidor
  {
    id: 'task-mod2-1',
    moduloId: 'mod-2',
    estudianteId: 'PLACEHOLDER',
    titulo: 'API REST con Node.js y Express',
    descripcion: 'Implementar una API RESTful para gestionar un catálogo de productos. Debe incluir endpoints GET, POST, PUT y DELETE con validación de datos.',
    fechaCreacion: '2026-02-18T08:00:00.000Z',
    fechaVencimiento: '2026-03-06T23:59:00.000Z',
    estado: 'completada',
    nota: 9
  },
  {
    id: 'task-mod2-2',
    moduloId: 'mod-2',
    estudianteId: 'PLACEHOLDER',
    titulo: 'Autenticación con JWT',
    descripcion: 'Añadir sistema de registro e inicio de sesión a la API anterior usando JSON Web Tokens. Proteger rutas privadas y gestionar la expiración del token.',
    fechaCreacion: '2026-02-19T08:00:00.000Z',
    fechaVencimiento: '2026-03-18T23:59:00.000Z',
    estado: 'pendiente'
  },
  // mod-3: Despliegue de Aplicaciones Web
  {
    id: 'task-mod3-1',
    moduloId: 'mod-3',
    estudianteId: 'PLACEHOLDER',
    titulo: 'Despliegue en servidor Linux con Nginx',
    descripcion: 'Configurar un servidor VPS con Ubuntu, instalar Nginx y desplegar una aplicación web estática. Configurar el dominio y habilitar HTTPS con Let\'s Encrypt.',
    fechaCreacion: '2026-02-19T08:00:00.000Z',
    fechaVencimiento: '2026-03-09T23:59:00.000Z',
    estado: 'completada',
    nota: 7.5
  },
  {
    id: 'task-mod3-2',
    moduloId: 'mod-3',
    estudianteId: 'PLACEHOLDER',
    titulo: 'Contenerización con Docker',
    descripcion: 'Crear un Dockerfile y un docker-compose.yml para una aplicación web full-stack (frontend + backend + base de datos). Documentar el proceso de build y ejecución.',
    fechaCreacion: '2026-02-20T08:00:00.000Z',
    fechaVencimiento: '2026-03-20T23:59:00.000Z',
    estado: 'en-progreso'
  },
  // mod-4: Diseño de Interfaces Web
  {
    id: 'task-mod4-1',
    moduloId: 'mod-4',
    estudianteId: 'PLACEHOLDER',
    titulo: 'Prototipo UI con Figma',
    descripcion: 'Diseñar el prototipo de alta fidelidad de una tienda online en Figma. Debe incluir al menos 5 pantallas, sistema de colores, tipografías y componentes reutilizables.',
    fechaCreacion: '2026-02-18T08:00:00.000Z',
    fechaVencimiento: '2026-03-05T23:59:00.000Z',
    estado: 'completada',
    nota: 9.5
  },
  {
    id: 'task-mod4-2',
    moduloId: 'mod-4',
    estudianteId: 'PLACEHOLDER',
    titulo: 'Implementación de design system con CSS custom properties',
    descripcion: 'Trasladar el prototipo de Figma a código HTML/CSS usando variables CSS para el sistema de diseño. Documentar cada componente creado.',
    fechaCreacion: '2026-02-20T08:00:00.000Z',
    fechaVencimiento: '2026-03-13T23:59:00.000Z',
    estado: 'pendiente'
  },
  // mod-5: Programación (DAW 1r curs)
  {
    id: 'task-mod5-1',
    moduloId: 'mod-5',
    estudianteId: 'PLACEHOLDER',
    titulo: 'Algoritmos de ordenación en Java',
    descripcion: 'Implementar y comparar los algoritmos BubbleSort, SelectionSort y MergeSort. Medir el tiempo de ejecución con arrays de 100, 1000 y 10000 elementos y presentar conclusiones.',
    fechaCreacion: '2026-02-18T08:00:00.000Z',
    fechaVencimiento: '2026-03-07T23:59:00.000Z',
    estado: 'completada',
    nota: 7
  },
  {
    id: 'task-mod5-2',
    moduloId: 'mod-5',
    estudianteId: 'PLACEHOLDER',
    titulo: 'Proyecto gestión de biblioteca (POO)',
    descripcion: 'Desarrollar una aplicación de consola en Java con Programación Orientada a Objetos para gestionar el préstamo de libros. Clases: Libro, Usuario, Préstamo y Biblioteca.',
    fechaCreacion: '2026-02-21T08:00:00.000Z',
    fechaVencimiento: '2026-03-25T23:59:00.000Z',
    estado: 'en-progreso'
  },
  // mod-6: Bases de Datos (DAW 1r curs)
  {
    id: 'task-mod6-1',
    moduloId: 'mod-6',
    estudianteId: 'PLACEHOLDER',
    titulo: 'Diseño entidad-relación de una tienda online',
    descripcion: 'Crear el diagrama E-R completo para una base de datos de e-commerce. Incluir entidades, atributos, relaciones y cardinalidades. Pasar al modelo relacional y normalizar hasta 3FN.',
    fechaCreacion: '2026-02-18T08:00:00.000Z',
    fechaVencimiento: '2026-03-10T23:59:00.000Z',
    estado: 'completada',
    nota: 8
  },
  {
    id: 'task-mod6-2',
    moduloId: 'mod-6',
    estudianteId: 'PLACEHOLDER',
    titulo: 'Consultas avanzadas SQL con JOINs',
    descripcion: 'A partir de la base de datos diseñada, escribir 15 consultas SQL que usen INNER JOIN, LEFT JOIN, subconsultas, GROUP BY y funciones de agregación. Entregar script SQL comentado.',
    fechaCreacion: '2026-02-22T08:00:00.000Z',
    fechaVencimiento: '2026-03-22T23:59:00.000Z',
    estado: 'pendiente'
  },
  // mod-7: Lenguajes de Marcas (DAW 1r curs)
  {
    id: 'task-mod7-1',
    moduloId: 'mod-7',
    estudianteId: 'PLACEHOLDER',
    titulo: 'Transformación XML con XSLT',
    descripcion: 'Crear un fichero XML con un catálogo de películas y una hoja de estilos XSLT que lo transforme en una página HTML con tabla filtrable por género.',
    fechaCreacion: '2026-02-18T08:00:00.000Z',
    fechaVencimiento: '2026-03-08T23:59:00.000Z',
    estado: 'completada',
    nota: 6.5
  },
  {
    id: 'task-mod7-2',
    moduloId: 'mod-7',
    estudianteId: 'PLACEHOLDER',
    titulo: 'Integración y consumo de API JSON',
    descripcion: 'Crear una página web que consuma una API pública (p.ej. OpenWeatherMap) y muestre los datos en formato JSON procesados y maquetados con HTML y CSS.',
    fechaCreacion: '2026-02-23T08:00:00.000Z',
    fechaVencimiento: '2026-03-16T23:59:00.000Z',
    estado: 'en-progreso'
  },

  // ── DAM ──────────────────────────────────────────────────────────────────
  // mod-8: Programación Multimedia y Dispositivos Móviles
  {
    id: 'task-mod8-1',
    moduloId: 'mod-8',
    estudianteId: 'PLACEHOLDER',
    titulo: 'App Android: Reproductor de música',
    descripcion: 'Desarrollar una aplicación Android en Kotlin que permita reproducir archivos de audio del dispositivo. Implementar controles de play/pause/siguiente y una lista de reproducción.',
    fechaCreacion: '2026-02-18T08:00:00.000Z',
    fechaVencimiento: '2026-03-11T23:59:00.000Z',
    estado: 'completada',
    nota: 8
  },
  {
    id: 'task-mod8-2',
    moduloId: 'mod-8',
    estudianteId: 'PLACEHOLDER',
    titulo: 'Captura y procesamiento de imágenes con la cámara',
    descripcion: 'Crear una app Android que acceda a la cámara del dispositivo, capture fotos y permita aplicar filtros de imagen básicos (escala de grises, brillo, contraste). Guardar en galería.',
    fechaCreacion: '2026-02-24T08:00:00.000Z',
    fechaVencimiento: '2026-03-27T23:59:00.000Z',
    estado: 'pendiente'
  },
  // mod-9: Programación de Servicios y Procesos
  {
    id: 'task-mod9-1',
    moduloId: 'mod-9',
    estudianteId: 'PLACEHOLDER',
    titulo: 'Comunicación entre procesos con sockets TCP',
    descripcion: 'Implementar un sistema cliente-servidor en Java usando sockets TCP. El servidor debe atender múltiples clientes concurrentemente usando hilos y permitir el envío de mensajes.',
    fechaCreacion: '2026-02-18T08:00:00.000Z',
    fechaVencimiento: '2026-03-12T23:59:00.000Z',
    estado: 'completada',
    nota: 9
  },
  {
    id: 'task-mod9-2',
    moduloId: 'mod-9',
    estudianteId: 'PLACEHOLDER',
    titulo: 'Procesamiento paralelo con ExecutorService',
    descripcion: 'Desarrollar una aplicación que procese grandes volúmenes de datos usando el framework de concurrencia de Java (ExecutorService, Future, Callable). Comparar rendimiento vs ejecución secuencial.',
    fechaCreacion: '2026-02-25T08:00:00.000Z',
    fechaVencimiento: '2026-03-19T23:59:00.000Z',
    estado: 'en-progreso'
  },
  // mod-10: Sistemas de Gestión Empresarial
  {
    id: 'task-mod10-1',
    moduloId: 'mod-10',
    estudianteId: 'PLACEHOLDER',
    titulo: 'Configuración de empresa en Odoo',
    descripcion: 'Instalar Odoo en una máquina virtual y configurar una empresa ficticia: módulos de ventas, compras, inventario y contabilidad. Crear al menos 10 productos y 5 clientes de prueba.',
    fechaCreacion: '2026-02-18T08:00:00.000Z',
    fechaVencimiento: '2026-03-06T23:59:00.000Z',
    estado: 'completada',
    nota: 7.5
  },
  {
    id: 'task-mod10-2',
    moduloId: 'mod-10',
    estudianteId: 'PLACEHOLDER',
    titulo: 'Módulo personalizado en Odoo con Python',
    descripcion: 'Desarrollar un módulo personalizado en Odoo que añada una nueva funcionalidad al ERP (p.ej. gestión de proyectos internos). Usar el framework ORM de Odoo y crear vistas en XML.',
    fechaCreacion: '2026-02-26T08:00:00.000Z',
    fechaVencimiento: '2026-03-28T23:59:00.000Z',
    estado: 'pendiente'
  },
  // mod-11: Programación (DAM 1r curs)
  {
    id: 'task-mod11-1',
    moduloId: 'mod-11',
    estudianteId: 'PLACEHOLDER',
    titulo: 'Estructuras de datos: pilas, colas y listas enlazadas',
    descripcion: 'Implementar desde cero en Java las estructuras de datos Pila (Stack), Cola (Queue) y Lista Enlazada Simple. Incluir métodos de inserción, eliminación, búsqueda y visualización.',
    fechaCreacion: '2026-02-18T08:00:00.000Z',
    fechaVencimiento: '2026-03-09T23:59:00.000Z',
    estado: 'completada',
    nota: 8.5
  },
  {
    id: 'task-mod11-2',
    moduloId: 'mod-11',
    estudianteId: 'PLACEHOLDER',
    titulo: 'Proyecto: aplicación de gestión de contactos',
    descripcion: 'Desarrollar una agenda de contactos en Java con interfaz de consola. Permite añadir, editar, eliminar y buscar contactos. Los datos deben persistir en un fichero CSV.',
    fechaCreacion: '2026-02-27T08:00:00.000Z',
    fechaVencimiento: '2026-03-23T23:59:00.000Z',
    estado: 'en-progreso'
  },
  // mod-12: Bases de Datos (DAM 1r curs)
  {
    id: 'task-mod12-1',
    moduloId: 'mod-12',
    estudianteId: 'PLACEHOLDER',
    titulo: 'Acceso a BBDD con JDBC',
    descripcion: 'Crear una aplicación Java que se conecte a una base de datos MySQL usando JDBC. Implementar operaciones CRUD completas sobre una tabla de empleados con manejo de excepciones.',
    fechaCreacion: '2026-02-18T08:00:00.000Z',
    fechaVencimiento: '2026-03-14T23:59:00.000Z',
    estado: 'completada',
    nota: 7
  },
  {
    id: 'task-mod12-2',
    moduloId: 'mod-12',
    estudianteId: 'PLACEHOLDER',
    titulo: 'ORM con Hibernate y JPA',
    descripcion: 'Migrar el proyecto JDBC anterior a Hibernate/JPA. Configurar las entidades con anotaciones, definir las relaciones y usar HQL para las consultas más complejas.',
    fechaCreacion: '2026-02-28T08:00:00.000Z',
    fechaVencimiento: '2026-03-30T23:59:00.000Z',
    estado: 'pendiente'
  },

  // ── ASIX ─────────────────────────────────────────────────────────────────
  // mod-13: Administración de Sistemas Operativos
  {
    id: 'task-mod13-1',
    moduloId: 'mod-13',
    estudianteId: 'PLACEHOLDER',
    titulo: 'Administración avanzada de Active Directory',
    descripcion: 'Configurar un dominio Windows Server con Active Directory. Crear UOs, grupos, políticas GPO, y gestionar permisos de carpetas compartidas para diferentes departamentos de una empresa.',
    fechaCreacion: '2026-02-18T08:00:00.000Z',
    fechaVencimiento: '2026-03-07T23:59:00.000Z',
    estado: 'completada',
    nota: 8
  },
  {
    id: 'task-mod13-2',
    moduloId: 'mod-13',
    estudianteId: 'PLACEHOLDER',
    titulo: 'Scripting de administración con PowerShell y Bash',
    descripcion: 'Desarrollar 5 scripts de automatización: 3 en PowerShell (gestión de usuarios AD, backup de logs, monitorización de servicios) y 2 en Bash (gestión de procesos y cron jobs en Linux).',
    fechaCreacion: '2026-02-21T08:00:00.000Z',
    fechaVencimiento: '2026-03-17T23:59:00.000Z',
    estado: 'en-progreso'
  },
  // mod-14: Seguridad y Alta Disponibilidad
  {
    id: 'task-mod14-1',
    moduloId: 'mod-14',
    estudianteId: 'PLACEHOLDER',
    titulo: 'Auditoría de seguridad con Nmap y Metasploit',
    descripcion: 'Realizar una auditoría de seguridad en un entorno de laboratorio controlado. Usar Nmap para escanear la red, identificar vulnerabilidades y documentar un informe de hallazgos con propuestas de mitigación.',
    fechaCreacion: '2026-02-18T08:00:00.000Z',
    fechaVencimiento: '2026-03-10T23:59:00.000Z',
    estado: 'completada',
    nota: 9.5
  },
  {
    id: 'task-mod14-2',
    moduloId: 'mod-14',
    estudianteId: 'PLACEHOLDER',
    titulo: 'Cluster de alta disponibilidad con HAProxy y Keepalived',
    descripcion: 'Montar en máquinas virtuales un cluster activo-pasivo con HAProxy como balanceador de carga y Keepalived para la conmutación por error. Probar el failover y documentar el proceso.',
    fechaCreacion: '2026-02-23T08:00:00.000Z',
    fechaVencimiento: '2026-03-26T23:59:00.000Z',
    estado: 'pendiente'
  },
  // mod-15: Implantación de Sistemas Operativos
  {
    id: 'task-mod15-1',
    moduloId: 'mod-15',
    estudianteId: 'PLACEHOLDER',
    titulo: 'Instalación y configuración de servidor LAMP',
    descripcion: 'Instalar y configurar desde cero un servidor LAMP (Linux, Apache, MySQL, PHP) en Ubuntu Server. Configurar virtual hosts, PHP-FPM y permisos de seguridad. Desplegar una aplicación PHP de prueba.',
    fechaCreacion: '2026-02-18T08:00:00.000Z',
    fechaVencimiento: '2026-03-08T23:59:00.000Z',
    estado: 'completada',
    nota: 7
  },
  {
    id: 'task-mod15-2',
    moduloId: 'mod-15',
    estudianteId: 'PLACEHOLDER',
    titulo: 'Virtualización con VirtualBox y gestión de snapshots',
    descripcion: 'Crear un entorno virtualizado con VirtualBox con 3 VMs (un servidor y dos clientes). Configurar redes NAT y host-only, practicar la gestión de snapshots y clonación de máquinas.',
    fechaCreacion: '2026-02-22T08:00:00.000Z',
    fechaVencimiento: '2026-03-21T23:59:00.000Z',
    estado: 'en-progreso'
  },

  // ── SMR ──────────────────────────────────────────────────────────────────
  // mod-16: Redes Locales (SMR 1r curs)
  {
    id: 'task-mod16-1',
    moduloId: 'mod-16',
    estudianteId: 'PLACEHOLDER',
    titulo: 'Diseño y cableado de red de área local',
    descripcion: 'Diseñar la infraestructura de red para una oficina de 20 puestos. Crear el esquema de direccionamiento IP (subnetting), elegir el equipamiento (switch, router, AP) y elaborar el presupuesto.',
    fechaCreacion: '2026-02-18T08:00:00.000Z',
    fechaVencimiento: '2026-03-05T23:59:00.000Z',
    estado: 'completada',
    nota: 8
  },
  {
    id: 'task-mod16-2',
    moduloId: 'mod-16',
    estudianteId: 'PLACEHOLDER',
    titulo: 'Configuración de switch con VLANs y STP',
    descripcion: 'En el simulador Packet Tracer, configurar un switch Cisco con 3 VLANs (administración, ventas y producción), routing inter-VLAN y verificar que el protocolo STP evita bucles de red.',
    fechaCreacion: '2026-02-24T08:00:00.000Z',
    fechaVencimiento: '2026-03-16T23:59:00.000Z',
    estado: 'en-progreso'
  },
  // mod-17: Sistemas Operativos en Red (SMR 2n curs)
  {
    id: 'task-mod17-1',
    moduloId: 'mod-17',
    estudianteId: 'PLACEHOLDER',
    titulo: 'Instalación y administración de Windows Server',
    descripcion: 'Instalar Windows Server en una VM, configurar el rol de servidor de ficheros con cuotas de disco, implementar DFS para compartir carpetas de forma distribuida y hacer capturas de todo el proceso.',
    fechaCreacion: '2026-02-18T08:00:00.000Z',
    fechaVencimiento: '2026-03-11T23:59:00.000Z',
    estado: 'completada',
    nota: 6.5
  },
  {
    id: 'task-mod17-2',
    moduloId: 'mod-17',
    estudianteId: 'PLACEHOLDER',
    titulo: 'Configuración de servidor DHCP y DNS en Linux',
    descripcion: 'Instalar y configurar ISC DHCP Server y BIND9 en Ubuntu Server para proporcionar servicio de direccionamiento automático y resolución de nombres a una red local de prueba.',
    fechaCreacion: '2026-02-25T08:00:00.000Z',
    fechaVencimiento: '2026-03-25T23:59:00.000Z',
    estado: 'pendiente'
  },
  // mod-18: Seguridad Informática (SMR 2n curs)
  {
    id: 'task-mod18-1',
    moduloId: 'mod-18',
    estudianteId: 'PLACEHOLDER',
    titulo: 'Configuración de firewall con iptables',
    descripcion: 'Configurar un firewall en Linux usando iptables para una red con zona DMZ. Definir políticas para tráfico entrante, saliente y de reenvío. Documentar todas las reglas y su justificación.',
    fechaCreacion: '2026-02-18T08:00:00.000Z',
    fechaVencimiento: '2026-03-13T23:59:00.000Z',
    estado: 'completada',
    nota: 8.5
  },
  {
    id: 'task-mod18-2',
    moduloId: 'mod-18',
    estudianteId: 'PLACEHOLDER',
    titulo: 'Plan de backup y recuperación ante desastres',
    descripcion: 'Diseñar e implementar una política de copias de seguridad para una empresa usando rsync y cron. Incluir backup incremental, rotación de copias y procedimiento de restauración documentado.',
    fechaCreacion: '2026-02-26T08:00:00.000Z',
    fechaVencimiento: '2026-03-28T23:59:00.000Z',
    estado: 'en-progreso'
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

/**
 * Inyecta las tareas mock en localStorage para el usuario dado.
 * Reemplaza el PLACEHOLDER por el estudianteId real.
 * Solo añade tareas que no existan ya (por id) para evitar duplicados.
 */
export function inicializarTareasMock(estudianteId: string): void {
  const tareasExistentes: any[] = JSON.parse(localStorage.getItem('tareas') || '[]');
  const idsExistentes = new Set(tareasExistentes.map((t: any) => t.id));

  const nuevasTareas = mockTareas
    .filter(t => !idsExistentes.has(t.id))
    .map(t => ({ ...t, estudianteId }));

  if (nuevasTareas.length > 0) {
    localStorage.setItem('tareas', JSON.stringify([...tareasExistentes, ...nuevasTareas]));
  }
}

export function inicializarLocalStorage() {
  if (!localStorage.getItem('usuarios')) {
    localStorage.setItem('usuarios', JSON.stringify(mockUsuarios));
  }

  if (!localStorage.getItem('modulos')) {
    const lista = Object.values(modulosMock).flat();
    localStorage.setItem('modulos', JSON.stringify(lista));
  }

  if (!localStorage.getItem('modulosEstudiantes')) {
    localStorage.setItem('modulosEstudiantes', JSON.stringify(mockModuloEstudiante));
  }
}