export const CiclosFormativos = [
    'Desarrollo de Aplicaciones Web',
    'Automatización y Robótica Industrial',
    'Sistemas Microinformáticos',
    'Instalaciones Eléctricas y Automáticas'
];

export const modulosMock = {
  'Desarrollo de Aplicaciones Web': [
    { id: 'daw1-m1', nombre: 'Programación', curso: 1 as const, cicloFormativo: 'DAW' },
    { id: 'daw1-m2', nombre: 'Bases de Datos', curso: 1 as const, cicloFormativo: 'DAW' },
    { id: 'daw2-m1', nombre: 'Desarrollo Web en Entorno Cliente', curso: 2 as const, cicloFormativo: 'DAW' },
    { id: 'daw2-m2', nombre: 'Desarrollo Web en Entorno Servidor', curso: 2 as const, cicloFormativo: 'DAW' },
  ],
  'Desarrollo de Aplicaciones Multiplataforma': [
    { id: 'dam1-m1', nombre: 'Programación Orientada a Objetos', curso: 1 as const, cicloFormativo: 'DAM' },
    { id: 'dam1-m2', nombre: 'Bases de Datos Multiplataforma', curso: 1 as const, cicloFormativo: 'DAM' },
    { id: 'dam2-m1', nombre: 'Desarrollo de Aplicaciones Móviles', curso: 2 as const, cicloFormativo: 'DAM' },
    { id: 'dam2-m2', nombre: 'Interfaces Gráficas de Usuario', curso: 2 as const, cicloFormativo: 'DAM' },
  ],
  'Administración de Sistemas Informáticos en Red': [
    { id: 'asix1-m1', nombre: 'Sistemas Operativos', curso: 1 as const, cicloFormativo: 'ASIX' },
    { id: 'asix1-m2', nombre: 'Redes Locales', curso: 1 as const, cicloFormativo: 'ASIX' },
    { id: 'asix2-m1', nombre: 'Servicios de Red', curso: 2 as const, cicloFormativo: 'ASIX' },
    { id: 'asix2-m2', nombre: 'Seguridad en Sistemas', curso: 2 as const, cicloFormativo: 'ASIX' },
  ],
  'Sistemas Microinformáticos y Redes': [
    { id: 'smr1-m1', nombre: 'Montaje y Mantenimiento de Equipos', curso: 1 as const, cicloFormativo: 'SMR' },
    { id: 'smr1-m2', nombre: 'Redes Locales', curso: 1 as const, cicloFormativo: 'SMR' },
    { id: 'smr2-m1', nombre: 'Servicios en Red', curso: 2 as const, cicloFormativo: 'SMR' },
    { id: 'smr2-m2', nombre: 'Aplicaciones Ofimáticas', curso: 2 as const, cicloFormativo: 'SMR' },
  ],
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
  },

  // ══════════════════════════════════════════════════════════════════════════
  // TAREAS 3–7 POR MÓDULO (5 adicionales × 18 módulos = 90 tareas)
  // ══════════════════════════════════════════════════════════════════════════

  // ── DAW · mod-1: Desarrollo Web en Entorno Cliente ────────────────────────
  {
    id: 'task-mod1-3',
    moduloId: 'mod-1',
    estudianteId: 'PLACEHOLDER',
    titulo: 'Formularios accesibles con validación HTML5',
    descripcion: 'Crear un formulario de registro con validaciones nativas HTML5 y personalizadas con JavaScript. Aplicar atributos ARIA para accesibilidad y estilos de error inline.',
    fechaCreacion: '2026-02-19T08:00:00.000Z',
    fechaVencimiento: '2026-03-05T23:59:00.000Z',
    estado: 'completada',
    nota: 9
  },
  {
    id: 'task-mod1-4',
    moduloId: 'mod-1',
    estudianteId: 'PLACEHOLDER',
    titulo: 'Consumo de API con Fetch y async/await',
    descripcion: 'Crear una SPA que consuma la API de GitHub para buscar usuarios y mostrar sus repositorios. Gestionar estados de carga, error y resultado vacío.',
    fechaCreacion: '2026-02-21T08:00:00.000Z',
    fechaVencimiento: '2026-03-13T23:59:00.000Z',
    estado: 'en-progreso'
  },
  {
    id: 'task-mod1-5',
    moduloId: 'mod-1',
    estudianteId: 'PLACEHOLDER',
    titulo: 'Componentes web con Web Components API',
    descripcion: 'Implementar un componente reutilizable de tarjeta de perfil usando Custom Elements, Shadow DOM y HTML Templates sin ningún framework externo.',
    fechaCreacion: '2026-02-24T08:00:00.000Z',
    fechaVencimiento: '2026-03-18T23:59:00.000Z',
    estado: 'pendiente'
  },
  {
    id: 'task-mod1-6',
    moduloId: 'mod-1',
    estudianteId: 'PLACEHOLDER',
    titulo: 'Animaciones CSS y transiciones',
    descripcion: 'Diseñar e implementar un landing page con animaciones CSS puras: keyframes, transitions y scroll-triggered animations. Sin librerías JavaScript.',
    fechaCreacion: '2026-02-26T08:00:00.000Z',
    fechaVencimiento: '2026-03-22T23:59:00.000Z',
    estado: 'pendiente'
  },
  {
    id: 'task-mod1-7',
    moduloId: 'mod-1',
    estudianteId: 'PLACEHOLDER',
    titulo: 'Testing con Jest y DOM Testing Library',
    descripcion: 'Escribir tests unitarios para las funciones JavaScript del proyecto de to-do list. Cubrir los casos de añadir, eliminar, filtrar y persistir tareas.',
    fechaCreacion: '2026-03-01T08:00:00.000Z',
    fechaVencimiento: '2026-03-28T23:59:00.000Z',
    estado: 'pendiente'
  },

  // ── DAW · mod-2: Desarrollo Web en Entorno Servidor ───────────────────────
  {
    id: 'task-mod2-3',
    moduloId: 'mod-2',
    estudianteId: 'PLACEHOLDER',
    titulo: 'Middleware de logging y manejo de errores',
    descripcion: 'Implementar middleware global en Express para registrar todas las peticiones con morgan y un manejador centralizado de errores que devuelva respuestas JSON consistentes.',
    fechaCreacion: '2026-02-19T08:00:00.000Z',
    fechaVencimiento: '2026-03-07T23:59:00.000Z',
    estado: 'completada',
    nota: 8
  },
  {
    id: 'task-mod2-4',
    moduloId: 'mod-2',
    estudianteId: 'PLACEHOLDER',
    titulo: 'Subida de ficheros con Multer',
    descripcion: 'Añadir a la API un endpoint para subir imágenes de perfil. Validar tipo y tamaño de fichero, almacenar en disco y servir los archivos de forma estática.',
    fechaCreacion: '2026-02-22T08:00:00.000Z',
    fechaVencimiento: '2026-03-14T23:59:00.000Z',
    estado: 'en-progreso'
  },
  {
    id: 'task-mod2-5',
    moduloId: 'mod-2',
    estudianteId: 'PLACEHOLDER',
    titulo: 'Integración con base de datos MongoDB',
    descripcion: 'Conectar la API REST a MongoDB Atlas usando Mongoose. Definir esquemas con validaciones, índices y relaciones entre colecciones de productos y categorías.',
    fechaCreacion: '2026-02-25T08:00:00.000Z',
    fechaVencimiento: '2026-03-19T23:59:00.000Z',
    estado: 'pendiente'
  },
  {
    id: 'task-mod2-6',
    moduloId: 'mod-2',
    estudianteId: 'PLACEHOLDER',
    titulo: 'Tests de integración con Supertest',
    descripcion: 'Escribir tests de integración para todos los endpoints de la API usando Jest y Supertest. Usar una base de datos de test separada y limpiarla entre tests.',
    fechaCreacion: '2026-02-27T08:00:00.000Z',
    fechaVencimiento: '2026-03-24T23:59:00.000Z',
    estado: 'pendiente'
  },
  {
    id: 'task-mod2-7',
    moduloId: 'mod-2',
    estudianteId: 'PLACEHOLDER',
    titulo: 'Documentación de la API con Swagger',
    descripcion: 'Documentar todos los endpoints de la API usando swagger-jsdoc y swagger-ui-express. Incluir ejemplos de request/response y esquemas de validación.',
    fechaCreacion: '2026-03-02T08:00:00.000Z',
    fechaVencimiento: '2026-03-30T23:59:00.000Z',
    estado: 'pendiente'
  },

  // ── DAW · mod-3: Despliegue de Aplicaciones Web ───────────────────────────
  {
    id: 'task-mod3-3',
    moduloId: 'mod-3',
    estudianteId: 'PLACEHOLDER',
    titulo: 'Pipeline CI/CD con GitHub Actions',
    descripcion: 'Crear un workflow de GitHub Actions que ejecute los tests, construya la imagen Docker y la despliegue automáticamente al servidor al hacer push a main.',
    fechaCreacion: '2026-02-20T08:00:00.000Z',
    fechaVencimiento: '2026-03-10T23:59:00.000Z',
    estado: 'completada',
    nota: 8.5
  },
  {
    id: 'task-mod3-4',
    moduloId: 'mod-3',
    estudianteId: 'PLACEHOLDER',
    titulo: 'Monitorización con Prometheus y Grafana',
    descripcion: 'Instrumentar la aplicación Node.js con métricas de Prometheus (latencia, errores, uso de memoria) y crear un dashboard en Grafana para visualizarlas.',
    fechaCreacion: '2026-02-23T08:00:00.000Z',
    fechaVencimiento: '2026-03-16T23:59:00.000Z',
    estado: 'en-progreso'
  },
  {
    id: 'task-mod3-5',
    moduloId: 'mod-3',
    estudianteId: 'PLACEHOLDER',
    titulo: 'Gestión de logs con ELK Stack',
    descripcion: 'Configurar Elasticsearch, Logstash y Kibana para centralizar y analizar los logs de la aplicación. Crear alertas para errores críticos.',
    fechaCreacion: '2026-02-25T08:00:00.000Z',
    fechaVencimiento: '2026-03-21T23:59:00.000Z',
    estado: 'pendiente'
  },
  {
    id: 'task-mod3-6',
    moduloId: 'mod-3',
    estudianteId: 'PLACEHOLDER',
    titulo: 'Escalado horizontal con balanceo de carga',
    descripcion: 'Configurar Nginx como balanceador de carga para distribuir el tráfico entre 3 instancias de la aplicación Node.js. Probar la tolerancia a fallos deteniendo instancias.',
    fechaCreacion: '2026-02-27T08:00:00.000Z',
    fechaVencimiento: '2026-03-26T23:59:00.000Z',
    estado: 'pendiente'
  },
  {
    id: 'task-mod3-7',
    moduloId: 'mod-3',
    estudianteId: 'PLACEHOLDER',
    titulo: 'Configuración de CDN y caché con Cloudflare',
    descripcion: 'Configurar Cloudflare como CDN para los assets estáticos de la aplicación. Definir reglas de caché, activar compresión y analizar el impacto en el rendimiento.',
    fechaCreacion: '2026-03-01T08:00:00.000Z',
    fechaVencimiento: '2026-03-31T23:59:00.000Z',
    estado: 'pendiente'
  },

  // ── DAW · mod-4: Diseño de Interfaces Web ─────────────────────────────────
  {
    id: 'task-mod4-3',
    moduloId: 'mod-4',
    estudianteId: 'PLACEHOLDER',
    titulo: 'Test de usabilidad con usuarios reales',
    descripcion: 'Diseñar y realizar un test de usabilidad con 5 personas externas sobre el prototipo de Figma. Recopilar feedback, identificar puntos de fricción y proponer mejoras.',
    fechaCreacion: '2026-02-19T08:00:00.000Z',
    fechaVencimiento: '2026-03-06T23:59:00.000Z',
    estado: 'completada',
    nota: 10
  },
  {
    id: 'task-mod4-4',
    moduloId: 'mod-4',
    estudianteId: 'PLACEHOLDER',
    titulo: 'Modo oscuro con CSS custom properties',
    descripcion: 'Implementar un modo oscuro completo en el proyecto usando prefers-color-scheme y un toggle manual. Todas las variables de color deben estar centralizadas en :root.',
    fechaCreacion: '2026-02-22T08:00:00.000Z',
    fechaVencimiento: '2026-03-12T23:59:00.000Z',
    estado: 'en-progreso'
  },
  {
    id: 'task-mod4-5',
    moduloId: 'mod-4',
    estudianteId: 'PLACEHOLDER',
    titulo: 'Accesibilidad WCAG 2.1 nivel AA',
    descripcion: 'Auditar el proyecto con Lighthouse y axe DevTools. Corregir todos los problemas de accesibilidad encontrados hasta alcanzar el nivel AA del estándar WCAG 2.1.',
    fechaCreacion: '2026-02-24T08:00:00.000Z',
    fechaVencimiento: '2026-03-17T23:59:00.000Z',
    estado: 'pendiente'
  },
  {
    id: 'task-mod4-6',
    moduloId: 'mod-4',
    estudianteId: 'PLACEHOLDER',
    titulo: 'Microinteracciones y feedback visual',
    descripcion: 'Añadir microinteracciones al diseño: estados hover, focus, active en botones; animaciones de carga en formularios; feedback de éxito/error con transiciones suaves.',
    fechaCreacion: '2026-02-26T08:00:00.000Z',
    fechaVencimiento: '2026-03-22T23:59:00.000Z',
    estado: 'pendiente'
  },
  {
    id: 'task-mod4-7',
    moduloId: 'mod-4',
    estudianteId: 'PLACEHOLDER',
    titulo: 'Optimización de imágenes y rendimiento web',
    descripcion: 'Optimizar todos los recursos del proyecto: convertir imágenes a WebP, implementar lazy loading, aplicar code splitting y conseguir una puntuación de 90+ en Lighthouse.',
    fechaCreacion: '2026-02-28T08:00:00.000Z',
    fechaVencimiento: '2026-03-28T23:59:00.000Z',
    estado: 'pendiente'
  },

  // ── DAW · mod-5: Programació (1r curs) ───────────────────────────────────
  {
    id: 'task-mod5-3',
    moduloId: 'mod-5',
    estudianteId: 'PLACEHOLDER',
    titulo: 'Implementación de árboles binarios de búsqueda',
    descripcion: 'Implementar en Java un árbol binario de búsqueda con operaciones de inserción, eliminación, búsqueda y recorridos (inorden, preorden, postorden). Incluir casos de prueba.',
    fechaCreacion: '2026-02-19T08:00:00.000Z',
    fechaVencimiento: '2026-03-08T23:59:00.000Z',
    estado: 'completada',
    nota: 7.5
  },
  {
    id: 'task-mod5-4',
    moduloId: 'mod-5',
    estudianteId: 'PLACEHOLDER',
    titulo: 'Patrones de diseño: Singleton, Factory y Observer',
    descripcion: 'Implementar tres patrones de diseño clásicos en Java con ejemplos prácticos del mundo real. Documentar cuándo usar cada uno y sus ventajas e inconvenientes.',
    fechaCreacion: '2026-02-22T08:00:00.000Z',
    fechaVencimiento: '2026-03-15T23:59:00.000Z',
    estado: 'en-progreso'
  },
  {
    id: 'task-mod5-5',
    moduloId: 'mod-5',
    estudianteId: 'PLACEHOLDER',
    titulo: 'Manejo de ficheros y serialización',
    descripcion: 'Ampliar el proyecto de gestión de biblioteca para que persista los datos en ficheros binarios usando serialización Java. Implementar exportación e importación en CSV y JSON.',
    fechaCreacion: '2026-02-25T08:00:00.000Z',
    fechaVencimiento: '2026-03-19T23:59:00.000Z',
    estado: 'pendiente'
  },
  {
    id: 'task-mod5-6',
    moduloId: 'mod-5',
    estudianteId: 'PLACEHOLDER',
    titulo: 'Programación funcional con Streams y Lambdas',
    descripcion: 'Refactorizar el proyecto de biblioteca usando la API de Streams de Java 8+. Usar lambdas, method references, filter, map, reduce y collectors para simplificar el código.',
    fechaCreacion: '2026-02-27T08:00:00.000Z',
    fechaVencimiento: '2026-03-24T23:59:00.000Z',
    estado: 'pendiente'
  },
  {
    id: 'task-mod5-7',
    moduloId: 'mod-5',
    estudianteId: 'PLACEHOLDER',
    titulo: 'Tests unitarios con JUnit 5',
    descripcion: 'Escribir una suite de tests unitarios con JUnit 5 y Mockito para el proyecto de biblioteca. Alcanzar un 80% de cobertura de código. Integrar con Maven Surefire.',
    fechaCreacion: '2026-03-01T08:00:00.000Z',
    fechaVencimiento: '2026-03-29T23:59:00.000Z',
    estado: 'pendiente'
  },

  // ── DAW · mod-6: Bases de Dades (1r curs) ────────────────────────────────
  {
    id: 'task-mod6-3',
    moduloId: 'mod-6',
    estudianteId: 'PLACEHOLDER',
    titulo: 'Procedimientos almacenados y triggers',
    descripcion: 'Crear procedimientos almacenados en MySQL para operaciones complejas del e-commerce (calcular totales, aplicar descuentos). Implementar triggers para auditoría de cambios.',
    fechaCreacion: '2026-02-19T08:00:00.000Z',
    fechaVencimiento: '2026-03-09T23:59:00.000Z',
    estado: 'completada',
    nota: 8.5
  },
  {
    id: 'task-mod6-4',
    moduloId: 'mod-6',
    estudianteId: 'PLACEHOLDER',
    titulo: 'Optimización de consultas e índices',
    descripcion: 'Analizar con EXPLAIN las consultas más lentas del proyecto y optimizarlas añadiendo índices apropiados. Documentar el impacto en el rendimiento antes y después.',
    fechaCreacion: '2026-02-22T08:00:00.000Z',
    fechaVencimiento: '2026-03-14T23:59:00.000Z',
    estado: 'en-progreso'
  },
  {
    id: 'task-mod6-5',
    moduloId: 'mod-6',
    estudianteId: 'PLACEHOLDER',
    titulo: 'Transacciones y control de concurrencia',
    descripcion: 'Implementar transacciones en el proceso de compra (descuento de stock + registro de pedido) y demostrar los problemas de concurrencia que resuelven los niveles de aislamiento.',
    fechaCreacion: '2026-02-24T08:00:00.000Z',
    fechaVencimiento: '2026-03-18T23:59:00.000Z',
    estado: 'pendiente'
  },
  {
    id: 'task-mod6-6',
    moduloId: 'mod-6',
    estudianteId: 'PLACEHOLDER',
    titulo: 'Introducción a bases de datos NoSQL con MongoDB',
    descripcion: 'Comparar el modelo relacional con el documental migrando parte del esquema de e-commerce a MongoDB. Analizar casos de uso donde cada modelo es más adecuado.',
    fechaCreacion: '2026-02-26T08:00:00.000Z',
    fechaVencimiento: '2026-03-23T23:59:00.000Z',
    estado: 'pendiente'
  },
  {
    id: 'task-mod6-7',
    moduloId: 'mod-6',
    estudianteId: 'PLACEHOLDER',
    titulo: 'Backup y restauración de bases de datos',
    descripcion: 'Implementar una estrategia de backup completa para MySQL: backups completos con mysqldump, incrementales con binlog y procedimiento de restauración. Automatizar con cron.',
    fechaCreacion: '2026-02-28T08:00:00.000Z',
    fechaVencimiento: '2026-03-28T23:59:00.000Z',
    estado: 'pendiente'
  },

  // ── DAW · mod-7: Llenguatges de Marques (1r curs) ─────────────────────────
  {
    id: 'task-mod7-3',
    moduloId: 'mod-7',
    estudianteId: 'PLACEHOLDER',
    titulo: 'Validación de documentos XML con XSD',
    descripcion: 'Crear un esquema XSD completo para el catálogo de películas del proyecto anterior. Validar el documento XML contra el esquema y documentar las restricciones definidas.',
    fechaCreacion: '2026-02-19T08:00:00.000Z',
    fechaVencimiento: '2026-03-07T23:59:00.000Z',
    estado: 'completada',
    nota: 7
  },
  {
    id: 'task-mod7-4',
    moduloId: 'mod-7',
    estudianteId: 'PLACEHOLDER',
    titulo: 'Scraping y procesamiento de HTML con Python',
    descripcion: 'Usar BeautifulSoup y requests para extraer información de una web pública (p.ej. libros o películas), limpiar los datos y exportarlos a JSON y CSV.',
    fechaCreacion: '2026-02-21T08:00:00.000Z',
    fechaVencimiento: '2026-03-13T23:59:00.000Z',
    estado: 'en-progreso'
  },
  {
    id: 'task-mod7-5',
    moduloId: 'mod-7',
    estudianteId: 'PLACEHOLDER',
    titulo: 'Configuración de aplicaciones con YAML',
    descripcion: 'Crear un sistema de configuración para una aplicación usando ficheros YAML. Implementar múltiples entornos (dev, staging, prod) con valores por defecto y sobreescrituras.',
    fechaCreacion: '2026-02-23T08:00:00.000Z',
    fechaVencimiento: '2026-03-17T23:59:00.000Z',
    estado: 'pendiente'
  },
  {
    id: 'task-mod7-6',
    moduloId: 'mod-7',
    estudianteId: 'PLACEHOLDER',
    titulo: 'Generación de documentos PDF con Python',
    descripcion: 'Crear un script Python que genere informes PDF a partir de datos JSON usando ReportLab o WeasyPrint. El informe debe incluir tablas, gráficos y formato corporativo.',
    fechaCreacion: '2026-02-25T08:00:00.000Z',
    fechaVencimiento: '2026-03-21T23:59:00.000Z',
    estado: 'pendiente'
  },
  {
    id: 'task-mod7-7',
    moduloId: 'mod-7',
    estudianteId: 'PLACEHOLDER',
    titulo: 'Publicación de datos abiertos con JSON-LD',
    descripcion: 'Añadir metadatos estructurados en JSON-LD (Schema.org) a una página web para mejorar el SEO. Validar con Google Rich Results Test y documentar los tipos usados.',
    fechaCreacion: '2026-02-27T08:00:00.000Z',
    fechaVencimiento: '2026-03-26T23:59:00.000Z',
    estado: 'pendiente'
  },

  // ── DAM · mod-8: Programació Multimèdia i Dispositius Mòbils ─────────────
  {
    id: 'task-mod8-3',
    moduloId: 'mod-8',
    estudianteId: 'PLACEHOLDER',
    titulo: 'Notificaciones push en Android',
    descripcion: 'Integrar Firebase Cloud Messaging (FCM) en la aplicación Android para recibir y mostrar notificaciones push. Implementar canales de notificación y gestionar el ciclo de vida.',
    fechaCreacion: '2026-02-19T08:00:00.000Z',
    fechaVencimiento: '2026-03-08T23:59:00.000Z',
    estado: 'completada',
    nota: 8.5
  },
  {
    id: 'task-mod8-4',
    moduloId: 'mod-8',
    estudianteId: 'PLACEHOLDER',
    titulo: 'Persistencia de datos con Room Database',
    descripcion: 'Implementar persistencia local en la app Android usando Room. Crear entidades, DAOs y repositorios siguiendo la arquitectura MVVM. Usar LiveData para observar cambios.',
    fechaCreacion: '2026-02-21T08:00:00.000Z',
    fechaVencimiento: '2026-03-14T23:59:00.000Z',
    estado: 'en-progreso'
  },
  {
    id: 'task-mod8-5',
    moduloId: 'mod-8',
    estudianteId: 'PLACEHOLDER',
    titulo: 'Integración con Google Maps SDK',
    descripcion: 'Añadir un mapa interactivo a la aplicación usando Google Maps SDK para Android. Mostrar la ubicación del usuario, añadir marcadores y trazar rutas.',
    fechaCreacion: '2026-02-23T08:00:00.000Z',
    fechaVencimiento: '2026-03-18T23:59:00.000Z',
    estado: 'pendiente'
  },
  {
    id: 'task-mod8-6',
    moduloId: 'mod-8',
    estudianteId: 'PLACEHOLDER',
    titulo: 'Publicación en Google Play Store',
    descripcion: 'Preparar la aplicación para su publicación: generar APK firmado, crear ficha de Play Store con capturas y descripción, configurar pruebas internas y publicar en track de pruebas.',
    fechaCreacion: '2026-02-25T08:00:00.000Z',
    fechaVencimiento: '2026-03-22T23:59:00.000Z',
    estado: 'pendiente'
  },
  {
    id: 'task-mod8-7',
    moduloId: 'mod-8',
    estudianteId: 'PLACEHOLDER',
    titulo: 'Animaciones con Jetpack Compose',
    descripcion: 'Migrar parte de la UI de la app a Jetpack Compose e implementar animaciones fluidas: transiciones entre pantallas, animaciones de lista y efectos de carga.',
    fechaCreacion: '2026-02-27T08:00:00.000Z',
    fechaVencimiento: '2026-03-28T23:59:00.000Z',
    estado: 'pendiente'
  },

  // ── DAM · mod-9: Programació de Serveis i Processos ───────────────────────
  {
    id: 'task-mod9-3',
    moduloId: 'mod-9',
    estudianteId: 'PLACEHOLDER',
    titulo: 'Implementación de un servidor HTTP desde cero',
    descripcion: 'Construir un servidor HTTP básico en Java usando ServerSocket que soporte peticiones GET y POST, sirva ficheros estáticos y devuelva respuestas con cabeceras correctas.',
    fechaCreacion: '2026-02-19T08:00:00.000Z',
    fechaVencimiento: '2026-03-09T23:59:00.000Z',
    estado: 'completada',
    nota: 9.5
  },
  {
    id: 'task-mod9-4',
    moduloId: 'mod-9',
    estudianteId: 'PLACEHOLDER',
    titulo: 'Comunicación UDP y multicast',
    descripcion: 'Implementar un sistema de chat grupal usando UDP multicast en Java. Varios clientes pueden unirse a un grupo y recibir los mensajes de todos los participantes.',
    fechaCreacion: '2026-02-21T08:00:00.000Z',
    fechaVencimiento: '2026-03-15T23:59:00.000Z',
    estado: 'en-progreso'
  },
  {
    id: 'task-mod9-5',
    moduloId: 'mod-9',
    estudianteId: 'PLACEHOLDER',
    titulo: 'Acceso a servicios web REST con HttpClient',
    descripcion: 'Crear un cliente Java que consuma una API REST externa usando java.net.http.HttpClient. Deserializar las respuestas JSON con Jackson y mostrar los datos al usuario.',
    fechaCreacion: '2026-02-23T08:00:00.000Z',
    fechaVencimiento: '2026-03-18T23:59:00.000Z',
    estado: 'pendiente'
  },
  {
    id: 'task-mod9-6',
    moduloId: 'mod-9',
    estudianteId: 'PLACEHOLDER',
    titulo: 'Programación reactiva con RxJava',
    descripcion: 'Refactorizar el cliente de servicios web usando RxJava para gestionar llamadas asíncronas de forma reactiva. Implementar encadenado de observables y manejo de errores.',
    fechaCreacion: '2026-02-25T08:00:00.000Z',
    fechaVencimiento: '2026-03-22T23:59:00.000Z',
    estado: 'pendiente'
  },
  {
    id: 'task-mod9-7',
    moduloId: 'mod-9',
    estudianteId: 'PLACEHOLDER',
    titulo: 'Comunicación con broker MQTT',
    descripcion: 'Implementar un cliente MQTT en Java que publique y suscriba mensajes en un broker (Mosquitto). Simular un sistema de sensores IoT con múltiples topics.',
    fechaCreacion: '2026-02-27T08:00:00.000Z',
    fechaVencimiento: '2026-03-29T23:59:00.000Z',
    estado: 'pendiente'
  },

  // ── DAM · mod-10: Sistemes de Gestió Empresarial ─────────────────────────
  {
    id: 'task-mod10-3',
    moduloId: 'mod-10',
    estudianteId: 'PLACEHOLDER',
    titulo: 'Gestión de inventario y alertas de stock',
    descripcion: 'Configurar en Odoo reglas de reabastecimiento automático para el inventario. Crear alertas de stock mínimo y órdenes de compra automáticas al proveedor.',
    fechaCreacion: '2026-02-19T08:00:00.000Z',
    fechaVencimiento: '2026-03-08T23:59:00.000Z',
    estado: 'completada',
    nota: 8
  },
  {
    id: 'task-mod10-4',
    moduloId: 'mod-10',
    estudianteId: 'PLACEHOLDER',
    titulo: 'Flujo de ventas completo en Odoo',
    descripcion: 'Configurar y ejecutar el ciclo de ventas completo en Odoo: presupuesto → pedido de venta → albarán → factura → cobro. Documentar cada paso con capturas de pantalla.',
    fechaCreacion: '2026-02-21T08:00:00.000Z',
    fechaVencimiento: '2026-03-14T23:59:00.000Z',
    estado: 'en-progreso'
  },
  {
    id: 'task-mod10-5',
    moduloId: 'mod-10',
    estudianteId: 'PLACEHOLDER',
    titulo: 'Informes y cuadros de mando en Odoo',
    descripcion: 'Crear informes personalizados de ventas, compras y tesorería en Odoo. Diseñar un cuadro de mando con KPIs relevantes para la dirección de la empresa.',
    fechaCreacion: '2026-02-23T08:00:00.000Z',
    fechaVencimiento: '2026-03-18T23:59:00.000Z',
    estado: 'pendiente'
  },
  {
    id: 'task-mod10-6',
    moduloId: 'mod-10',
    estudianteId: 'PLACEHOLDER',
    titulo: 'Integración de tienda online con Odoo',
    descripcion: 'Conectar el módulo de eCommerce de Odoo con la web de la empresa. Sincronizar catálogo de productos, gestión de pedidos online y actualización automática de stock.',
    fechaCreacion: '2026-02-25T08:00:00.000Z',
    fechaVencimiento: '2026-03-23T23:59:00.000Z',
    estado: 'pendiente'
  },
  {
    id: 'task-mod10-7',
    moduloId: 'mod-10',
    estudianteId: 'PLACEHOLDER',
    titulo: 'Migración de datos desde Excel a Odoo',
    descripcion: 'Migrar una base de datos de clientes, productos y pedidos históricos desde ficheros Excel a Odoo usando la función de importación y scripts Python con xmlrpc.',
    fechaCreacion: '2026-02-27T08:00:00.000Z',
    fechaVencimiento: '2026-03-28T23:59:00.000Z',
    estado: 'pendiente'
  },

  // ── DAM · mod-11: Programació (1r curs) ──────────────────────────────────
  {
    id: 'task-mod11-3',
    moduloId: 'mod-11',
    estudianteId: 'PLACEHOLDER',
    titulo: 'Herencia, polimorfismo e interfaces en Java',
    descripcion: 'Diseñar una jerarquía de clases para un sistema de vehículos usando herencia, interfaces y polimorfismo. Implementar el patrón Strategy para distintos comportamientos.',
    fechaCreacion: '2026-02-19T08:00:00.000Z',
    fechaVencimiento: '2026-03-07T23:59:00.000Z',
    estado: 'completada',
    nota: 9
  },
  {
    id: 'task-mod11-4',
    moduloId: 'mod-11',
    estudianteId: 'PLACEHOLDER',
    titulo: 'Excepciones personalizadas y manejo de errores',
    descripcion: 'Ampliar el proyecto de gestión de contactos añadiendo una jerarquía de excepciones personalizadas. Implementar manejo robusto de errores con mensajes descriptivos para el usuario.',
    fechaCreacion: '2026-02-21T08:00:00.000Z',
    fechaVencimiento: '2026-03-13T23:59:00.000Z',
    estado: 'en-progreso'
  },
  {
    id: 'task-mod11-5',
    moduloId: 'mod-11',
    estudianteId: 'PLACEHOLDER',
    titulo: 'Colecciones genéricas y la API Collections',
    descripcion: 'Refactorizar el proyecto de contactos usando las colecciones genéricas de Java: ArrayList, LinkedList, HashMap y TreeSet. Implementar ordenación con Comparator y Comparable.',
    fechaCreacion: '2026-02-23T08:00:00.000Z',
    fechaVencimiento: '2026-03-17T23:59:00.000Z',
    estado: 'pendiente'
  },
  {
    id: 'task-mod11-6',
    moduloId: 'mod-11',
    estudianteId: 'PLACEHOLDER',
    titulo: 'Introducción a la recursividad',
    descripcion: 'Resolver 8 problemas clásicos con recursividad en Java: factorial, Fibonacci, torres de Hanói, búsqueda binaria recursiva, recorrido de árboles, etc. Comparar con versiones iterativas.',
    fechaCreacion: '2026-02-25T08:00:00.000Z',
    fechaVencimiento: '2026-03-20T23:59:00.000Z',
    estado: 'pendiente'
  },
  {
    id: 'task-mod11-7',
    moduloId: 'mod-11',
    estudianteId: 'PLACEHOLDER',
    titulo: 'Interfaz gráfica con JavaFX',
    descripcion: 'Crear una interfaz gráfica para el gestor de contactos usando JavaFX. Implementar vistas de lista, detalle y formulario de edición con bindings entre modelo y vista.',
    fechaCreacion: '2026-02-27T08:00:00.000Z',
    fechaVencimiento: '2026-03-26T23:59:00.000Z',
    estado: 'pendiente'
  },

  // ── DAM · mod-12: Bases de Dades (1r curs) ───────────────────────────────
  {
    id: 'task-mod12-3',
    moduloId: 'mod-12',
    estudianteId: 'PLACEHOLDER',
    titulo: 'Pool de conexiones con HikariCP',
    descripcion: 'Configurar HikariCP como pool de conexiones en el proyecto JDBC. Comparar el rendimiento con y sin pool realizando pruebas de carga con múltiples hilos concurrentes.',
    fechaCreacion: '2026-02-19T08:00:00.000Z',
    fechaVencimiento: '2026-03-09T23:59:00.000Z',
    estado: 'completada',
    nota: 7.5
  },
  {
    id: 'task-mod12-4',
    moduloId: 'mod-12',
    estudianteId: 'PLACEHOLDER',
    titulo: 'Patrón DAO con interfaces genéricas',
    descripcion: 'Refactorizar el acceso a datos usando el patrón DAO con interfaces genéricas. Crear implementaciones para MySQL y una implementación en memoria para los tests.',
    fechaCreacion: '2026-02-21T08:00:00.000Z',
    fechaVencimiento: '2026-03-15T23:59:00.000Z',
    estado: 'en-progreso'
  },
  {
    id: 'task-mod12-5',
    moduloId: 'mod-12',
    estudianteId: 'PLACEHOLDER',
    titulo: 'Gestión de transacciones con Spring @Transactional',
    descripcion: 'Introducir Spring Data JPA en el proyecto. Usar @Transactional para gestionar las transacciones de forma declarativa y comparar con la gestión manual de JDBC.',
    fechaCreacion: '2026-02-23T08:00:00.000Z',
    fechaVencimiento: '2026-03-19T23:59:00.000Z',
    estado: 'pendiente'
  },
  {
    id: 'task-mod12-6',
    moduloId: 'mod-12',
    estudianteId: 'PLACEHOLDER',
    titulo: 'Caché de segundo nivel con Ehcache',
    descripcion: 'Configurar Ehcache como caché de segundo nivel en Hibernate. Medir el impacto en el rendimiento para consultas repetidas y documentar la configuración de TTL y políticas de evicción.',
    fechaCreacion: '2026-02-25T08:00:00.000Z',
    fechaVencimiento: '2026-03-22T23:59:00.000Z',
    estado: 'pendiente'
  },
  {
    id: 'task-mod12-7',
    moduloId: 'mod-12',
    estudianteId: 'PLACEHOLDER',
    titulo: 'Auditoría automática con Spring Data Envers',
    descripcion: 'Implementar auditoría automática de cambios en las entidades usando Hibernate Envers. Guardar historial de modificaciones y crear consultas para recuperar versiones anteriores.',
    fechaCreacion: '2026-02-27T08:00:00.000Z',
    fechaVencimiento: '2026-03-27T23:59:00.000Z',
    estado: 'pendiente'
  },

  // ── ASIX · mod-13: Administració de Sistemes Operatius ───────────────────
  {
    id: 'task-mod13-3',
    moduloId: 'mod-13',
    estudianteId: 'PLACEHOLDER',
    titulo: 'Configuración de RAID por software en Linux',
    descripcion: 'Configurar un array RAID 5 con mdadm en Ubuntu Server usando discos virtuales. Simular el fallo de un disco, verificar la degradación y sustituirlo documentando el proceso.',
    fechaCreacion: '2026-02-19T08:00:00.000Z',
    fechaVencimiento: '2026-03-09T23:59:00.000Z',
    estado: 'completada',
    nota: 8.5
  },
  {
    id: 'task-mod13-4',
    moduloId: 'mod-13',
    estudianteId: 'PLACEHOLDER',
    titulo: 'Gestión de LVM: volúmenes lógicos',
    descripcion: 'Crear y gestionar un grupo de volúmenes LVM en Linux: crear PV, VG y LV; formatear; montar; ampliar el volumen en caliente; crear y restaurar snapshots LVM.',
    fechaCreacion: '2026-02-21T08:00:00.000Z',
    fechaVencimiento: '2026-03-15T23:59:00.000Z',
    estado: 'en-progreso'
  },
  {
    id: 'task-mod13-5',
    moduloId: 'mod-13',
    estudianteId: 'PLACEHOLDER',
    titulo: 'Monitorización con Zabbix',
    descripcion: 'Instalar y configurar Zabbix Server para monitorizar 3 máquinas virtuales. Crear hosts, templates personalizados, triggers y alertas por email para métricas críticas.',
    fechaCreacion: '2026-02-23T08:00:00.000Z',
    fechaVencimiento: '2026-03-19T23:59:00.000Z',
    estado: 'pendiente'
  },
  {
    id: 'task-mod13-6',
    moduloId: 'mod-13',
    estudianteId: 'PLACEHOLDER',
    titulo: 'Gestión centralizada con Ansible',
    descripcion: 'Crear playbooks de Ansible para automatizar la configuración de nuevos servidores: instalación de paquetes, configuración de SSH, hardening básico y despliegue de aplicaciones.',
    fechaCreacion: '2026-02-25T08:00:00.000Z',
    fechaVencimiento: '2026-03-23T23:59:00.000Z',
    estado: 'pendiente'
  },
  {
    id: 'task-mod13-7',
    moduloId: 'mod-13',
    estudianteId: 'PLACEHOLDER',
    titulo: 'Análisis de rendimiento con sar y perf',
    descripcion: 'Usar las herramientas sar, iostat, vmstat y perf para analizar cuellos de botella en un servidor bajo carga simulada. Elaborar un informe con conclusiones y recomendaciones.',
    fechaCreacion: '2026-02-27T08:00:00.000Z',
    fechaVencimiento: '2026-03-28T23:59:00.000Z',
    estado: 'pendiente'
  },

  // ── ASIX · mod-14: Seguretat i Alta Disponibilitat ───────────────────────
  {
    id: 'task-mod14-3',
    moduloId: 'mod-14',
    estudianteId: 'PLACEHOLDER',
    titulo: 'Hardening de servidor Linux con CIS Benchmark',
    descripcion: 'Aplicar las medidas de hardening del CIS Benchmark para Ubuntu Server: deshabilitar servicios innecesarios, configurar PAM, límites de recursos y políticas de contraseñas.',
    fechaCreacion: '2026-02-19T08:00:00.000Z',
    fechaVencimiento: '2026-03-08T23:59:00.000Z',
    estado: 'completada',
    nota: 9
  },
  {
    id: 'task-mod14-4',
    moduloId: 'mod-14',
    estudianteId: 'PLACEHOLDER',
    titulo: 'Implementación de VPN con WireGuard',
    descripcion: 'Configurar una VPN site-to-site con WireGuard entre dos oficinas virtuales. Gestionar la distribución de claves, el enrutamiento y verificar el cifrado del tráfico.',
    fechaCreacion: '2026-02-21T08:00:00.000Z',
    fechaVencimiento: '2026-03-14T23:59:00.000Z',
    estado: 'en-progreso'
  },
  {
    id: 'task-mod14-5',
    moduloId: 'mod-14',
    estudianteId: 'PLACEHOLDER',
    titulo: 'Sistema de detección de intrusiones con Snort',
    descripcion: 'Instalar y configurar Snort como IDS en modo pasivo. Crear reglas personalizadas para detectar ataques comunes (port scan, SQL injection en red) y analizar las alertas generadas.',
    fechaCreacion: '2026-02-23T08:00:00.000Z',
    fechaVencimiento: '2026-03-18T23:59:00.000Z',
    estado: 'pendiente'
  },
  {
    id: 'task-mod14-6',
    moduloId: 'mod-14',
    estudianteId: 'PLACEHOLDER',
    titulo: 'Replicación de base de datos MySQL',
    descripcion: 'Configurar replicación maestro-esclavo en MySQL para alta disponibilidad. Probar el failover manual y automatizado con MHA. Documentar el RPO y RTO obtenidos.',
    fechaCreacion: '2026-02-25T08:00:00.000Z',
    fechaVencimiento: '2026-03-22T23:59:00.000Z',
    estado: 'pendiente'
  },
  {
    id: 'task-mod14-7',
    moduloId: 'mod-14',
    estudianteId: 'PLACEHOLDER',
    titulo: 'Análisis forense de incidentes de seguridad',
    descripcion: 'Analizar una imagen de disco de una máquina comprometida usando Autopsy y Volatility. Identificar el vector de ataque, los artefactos dejados y elaborar un informe forense.',
    fechaCreacion: '2026-02-27T08:00:00.000Z',
    fechaVencimiento: '2026-03-27T23:59:00.000Z',
    estado: 'pendiente'
  },

  // ── ASIX · mod-15: Implantació de Sistemes Operatius ─────────────────────
  {
    id: 'task-mod15-3',
    moduloId: 'mod-15',
    estudianteId: 'PLACEHOLDER',
    titulo: 'Despliegue desatendido con PXE y Kickstart',
    descripcion: 'Configurar un servidor PXE para instalación de Ubuntu Server de forma desatendida usando un fichero Kickstart. Automatizar la configuración post-instalación con scripts.',
    fechaCreacion: '2026-02-19T08:00:00.000Z',
    fechaVencimiento: '2026-03-09T23:59:00.000Z',
    estado: 'completada',
    nota: 7.5
  },
  {
    id: 'task-mod15-4',
    moduloId: 'mod-15',
    estudianteId: 'PLACEHOLDER',
    titulo: 'Gestión de usuarios y cuotas de disco',
    descripcion: 'Crear usuarios y grupos en Linux con cuotas de disco usando quota. Definir cuotas soft y hard para distintos grupos de usuarios y documentar cómo monitorizarlas.',
    fechaCreacion: '2026-02-21T08:00:00.000Z',
    fechaVencimiento: '2026-03-14T23:59:00.000Z',
    estado: 'en-progreso'
  },
  {
    id: 'task-mod15-5',
    moduloId: 'mod-15',
    estudianteId: 'PLACEHOLDER',
    titulo: 'Configuración de servidor Samba',
    descripcion: 'Instalar y configurar Samba para compartir recursos entre Windows y Linux. Crear shares con distintos niveles de acceso, integrar con Active Directory como miembro del dominio.',
    fechaCreacion: '2026-02-23T08:00:00.000Z',
    fechaVencimiento: '2026-03-18T23:59:00.000Z',
    estado: 'pendiente'
  },
  {
    id: 'task-mod15-6',
    moduloId: 'mod-15',
    estudianteId: 'PLACEHOLDER',
    titulo: 'Automatización con scripts de Bash',
    descripcion: 'Crear 5 scripts de administración en Bash: gestión de usuarios en lote, rotación de logs, monitorización de espacio en disco, alertas por email y backup automatizado.',
    fechaCreacion: '2026-02-25T08:00:00.000Z',
    fechaVencimiento: '2026-03-22T23:59:00.000Z',
    estado: 'pendiente'
  },
  {
    id: 'task-mod15-7',
    moduloId: 'mod-15',
    estudianteId: 'PLACEHOLDER',
    titulo: 'Alta disponibilidad con Pacemaker y Corosync',
    descripcion: 'Configurar un clúster de alta disponibilidad con Pacemaker y Corosync en dos nodos. Crear recursos compartidos (IP flotante, servicio Apache) y probar el failover automático.',
    fechaCreacion: '2026-02-27T08:00:00.000Z',
    fechaVencimiento: '2026-03-29T23:59:00.000Z',
    estado: 'pendiente'
  },

  // ── SMR · mod-16: Xarxes Locals (1r curs) ────────────────────────────────
  {
    id: 'task-mod16-3',
    moduloId: 'mod-16',
    estudianteId: 'PLACEHOLDER',
    titulo: 'Configuración de router con NAT y ACLs',
    descripcion: 'En Packet Tracer, configurar un router Cisco con NAT overload para acceso a internet y ACLs para restringir el tráfico entre VLANs según la política de seguridad de la empresa.',
    fechaCreacion: '2026-02-19T08:00:00.000Z',
    fechaVencimiento: '2026-03-08T23:59:00.000Z',
    estado: 'completada',
    nota: 8.5
  },
  {
    id: 'task-mod16-4',
    moduloId: 'mod-16',
    estudianteId: 'PLACEHOLDER',
    titulo: 'Análisis de tráfico con Wireshark',
    descripcion: 'Capturar y analizar tráfico de red con Wireshark: identificar protocolos, analizar el handshake TCP, filtrar tráfico HTTP y detectar posibles anomalías en la red.',
    fechaCreacion: '2026-02-21T08:00:00.000Z',
    fechaVencimiento: '2026-03-14T23:59:00.000Z',
    estado: 'en-progreso'
  },
  {
    id: 'task-mod16-5',
    moduloId: 'mod-16',
    estudianteId: 'PLACEHOLDER',
    titulo: 'Configuración de red inalámbrica empresarial',
    descripcion: 'Configurar una red WiFi empresarial con WPA2-Enterprise usando RADIUS. Implementar múltiples SSIDs para empleados e invitados con VLAN segregadas.',
    fechaCreacion: '2026-02-23T08:00:00.000Z',
    fechaVencimiento: '2026-03-18T23:59:00.000Z',
    estado: 'pendiente'
  },
  {
    id: 'task-mod16-6',
    moduloId: 'mod-16',
    estudianteId: 'PLACEHOLDER',
    titulo: 'Protocolo de enrutamiento dinámico OSPF',
    descripcion: 'Configurar OSPF en una red con 4 routers y 3 áreas en Packet Tracer. Verificar la convergencia, analizar la base de datos de topología y simular el fallo de un enlace.',
    fechaCreacion: '2026-02-25T08:00:00.000Z',
    fechaVencimiento: '2026-03-22T23:59:00.000Z',
    estado: 'pendiente'
  },
  {
    id: 'task-mod16-7',
    moduloId: 'mod-16',
    estudianteId: 'PLACEHOLDER',
    titulo: 'IPv6: planificación y configuración',
    descripcion: 'Planificar y configurar un esquema de direccionamiento IPv6 para la red de la empresa. Configurar routers con RIPng, verificar la conectividad y analizar las diferencias con IPv4.',
    fechaCreacion: '2026-02-27T08:00:00.000Z',
    fechaVencimiento: '2026-03-28T23:59:00.000Z',
    estado: 'pendiente'
  },

  // ── SMR · mod-17: Sistemes Operatius en Xarxa (2n curs) ──────────────────
  {
    id: 'task-mod17-3',
    moduloId: 'mod-17',
    estudianteId: 'PLACEHOLDER',
    titulo: 'Servidor de impresión en red',
    descripcion: 'Configurar un servidor de impresión en Windows Server y Linux (CUPS). Publicar impresoras en el dominio Active Directory y gestionar permisos de acceso por grupos.',
    fechaCreacion: '2026-02-19T08:00:00.000Z',
    fechaVencimiento: '2026-03-08T23:59:00.000Z',
    estado: 'completada',
    nota: 7
  },
  {
    id: 'task-mod17-4',
    moduloId: 'mod-17',
    estudianteId: 'PLACEHOLDER',
    titulo: 'Servidor de correo con Postfix y Dovecot',
    descripcion: 'Instalar y configurar un servidor de correo completo con Postfix (SMTP) y Dovecot (IMAP). Configurar TLS, SPF, DKIM y DMARC para evitar que los correos sean marcados como spam.',
    fechaCreacion: '2026-02-21T08:00:00.000Z',
    fechaVencimiento: '2026-03-14T23:59:00.000Z',
    estado: 'en-progreso'
  },
  {
    id: 'task-mod17-5',
    moduloId: 'mod-17',
    estudianteId: 'PLACEHOLDER',
    titulo: 'Servidor FTP seguro con VSFTPD',
    descripcion: 'Configurar VSFTPD en Ubuntu con soporte FTPS (FTP sobre TLS). Crear usuarios virtuales con chroot, definir cuotas y registrar todos los accesos en logs de auditoría.',
    fechaCreacion: '2026-02-23T08:00:00.000Z',
    fechaVencimiento: '2026-03-18T23:59:00.000Z',
    estado: 'pendiente'
  },
  {
    id: 'task-mod17-6',
    moduloId: 'mod-17',
    estudianteId: 'PLACEHOLDER',
    titulo: 'Servidor proxy y filtrado web con Squid',
    descripcion: 'Instalar Squid como proxy transparente y configurar listas de control de acceso (ACL) para filtrar contenidos por categorías, horarios y grupos de usuarios.',
    fechaCreacion: '2026-02-25T08:00:00.000Z',
    fechaVencimiento: '2026-03-22T23:59:00.000Z',
    estado: 'pendiente'
  },
  {
    id: 'task-mod17-7',
    moduloId: 'mod-17',
    estudianteId: 'PLACEHOLDER',
    titulo: 'Gestión remota con RDP, VNC y SSH tunneling',
    descripcion: 'Configurar y comparar las herramientas de gestión remota: RDP en Windows, VNC en Linux y SSH con port forwarding. Analizar la seguridad y rendimiento de cada solución.',
    fechaCreacion: '2026-02-27T08:00:00.000Z',
    fechaVencimiento: '2026-03-27T23:59:00.000Z',
    estado: 'pendiente'
  },

  // ── SMR · mod-18: Seguretat Informàtica (2n curs) ────────────────────────
  {
    id: 'task-mod18-3',
    moduloId: 'mod-18',
    estudianteId: 'PLACEHOLDER',
    titulo: 'Cifrado de datos con GPG y certificados SSL',
    descripcion: 'Generar un par de claves GPG, cifrar y firmar documentos. Crear una CA propia con OpenSSL, emitir certificados para servicios internos e instalarlos en un servidor web.',
    fechaCreacion: '2026-02-19T08:00:00.000Z',
    fechaVencimiento: '2026-03-09T23:59:00.000Z',
    estado: 'completada',
    nota: 9
  },
  {
    id: 'task-mod18-4',
    moduloId: 'mod-18',
    estudianteId: 'PLACEHOLDER',
    titulo: 'Análisis de vulnerabilidades con OpenVAS',
    descripcion: 'Configurar OpenVAS para escanear un entorno de laboratorio con varias máquinas virtuales. Analizar el informe de vulnerabilidades, priorizar por CVSS y proponer un plan de remediación.',
    fechaCreacion: '2026-02-21T08:00:00.000Z',
    fechaVencimiento: '2026-03-15T23:59:00.000Z',
    estado: 'en-progreso'
  },
  {
    id: 'task-mod18-5',
    moduloId: 'mod-18',
    estudianteId: 'PLACEHOLDER',
    titulo: 'Protección contra malware con ClamAV y Fail2Ban',
    descripcion: 'Instalar ClamAV para análisis antivirus programado y Fail2Ban para bloquear IPs con comportamiento sospechoso (brute force SSH, HTTP). Configurar notificaciones por email.',
    fechaCreacion: '2026-02-23T08:00:00.000Z',
    fechaVencimiento: '2026-03-18T23:59:00.000Z',
    estado: 'pendiente'
  },
  {
    id: 'task-mod18-6',
    moduloId: 'mod-18',
    estudianteId: 'PLACEHOLDER',
    titulo: 'Política de seguridad y cumplimiento normativo',
    descripcion: 'Redactar una política de seguridad de la información para una empresa siguiendo la norma ISO 27001. Incluir política de contraseñas, uso aceptable, clasificación de datos y respuesta a incidentes.',
    fechaCreacion: '2026-02-25T08:00:00.000Z',
    fechaVencimiento: '2026-03-23T23:59:00.000Z',
    estado: 'pendiente'
  },
  {
    id: 'task-mod18-7',
    moduloId: 'mod-18',
    estudianteId: 'PLACEHOLDER',
    titulo: 'Simulación de ataque y defensa (CTF interno)',
    descripcion: 'Participar en un ejercicio de red team / blue team: un equipo ataca una máquina vulnerable (Metasploitable) y el otro monitoriza y defiende. Elaborar informe conjunto del ejercicio.',
    fechaCreacion: '2026-02-27T08:00:00.000Z',
    fechaVencimiento: '2026-03-30T23:59:00.000Z',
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

/**
 * IDs de módulos por ciclo formatiu (coinciden con els IDs del AuthProvider).
 */
const MODULS_PER_CICLE: Record<string, string[]> = {
  DAW:  ['mod-1', 'mod-2', 'mod-3', 'mod-4', 'mod-5', 'mod-6', 'mod-7'],
  DAM:  ['mod-8', 'mod-9', 'mod-10', 'mod-11', 'mod-12'],
  ASIX: ['mod-13', 'mod-14', 'mod-15'],
  SMR:  ['mod-16', 'mod-17', 'mod-18'],
};

/**
 * Crea els registres ModuloEstudiante per a tots els mòduls del cicle de l'estudiant.
 * Només afegeix els que no existeixin ja, evitant duplicats.
 */
export function inicializarModulosEstudiante(estudianteId: string, cicloFormativo: string): void {
  const existents: any[] = JSON.parse(localStorage.getItem('modulosEstudiantes') || '[]');
  const moduloIdsExistents = new Set(
    existents.filter((me: any) => me.estudianteId === estudianteId).map((me: any) => me.moduloId)
  );

  const modulIds = MODULS_PER_CICLE[cicloFormativo] ?? [];
  const nous: any[] = [];

  for (const moduloId of modulIds) {
    if (!moduloIdsExistents.has(moduloId)) {
      nous.push({
        id: `me-${estudianteId}-${moduloId}`,
        moduloId,
        estudianteId,
        estado: 'cursando',
        notas: {},
      });
    }
  }

  if (nous.length > 0) {
    localStorage.setItem('modulosEstudiantes', JSON.stringify([...existents, ...nous]));
  }
}

/**
 * Inyecta las tareas mock en localStorage para el usuario dado.
 * Comprueba tarea a tarea (por id único = taskId + estudianteId) para evitar duplicados.
 * De esta forma, si se añaden nuevas tareas al mock en el futuro, se inyectan igualmente.
 */
export function inicializarTareasMock(estudianteId: string): void {
  const tareasExistentes: any[] = JSON.parse(localStorage.getItem('tareas') || '[]');

  // Set de IDs ya existentes para este estudiante
  const idsExistentes = new Set(
    tareasExistentes
      .filter((t: any) => t.estudianteId === estudianteId)
      .map((t: any) => t.id)
  );

  // Solo añadir las que NO existan todavía
  const nuevasTareas = mockTareas
    .map(t => ({ ...t, id: `${t.id}-${estudianteId}`, estudianteId }))
    .filter(t => !idsExistentes.has(t.id));

  if (nuevasTareas.length === 0) return;

  localStorage.setItem('tareas', JSON.stringify([...tareasExistentes, ...nuevasTareas]));
}

/**
 * Limpia completamente el localStorage y reinicializa todos los datos de demostración.
 * Únicamente para desarrollo / testing. Llama-la des de la consola del navegador:
 *   import { resetLocalStorage } from './data/mockData'; resetLocalStorage();
 */
export function resetLocalStorage(): void {
  localStorage.removeItem('usuarios');
  localStorage.removeItem('modulos');
  localStorage.removeItem('modulosEstudiantes');
  localStorage.removeItem('tareas');
  localStorage.removeItem('sessionUser');
  console.info('[mockData] localStorage netejat. Recarrega la pàgina per reinicialitzar.');
  window.location.reload();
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