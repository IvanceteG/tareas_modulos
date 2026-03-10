// Importa los tipos Cicle y ModulPublic desde el archivo index del mismo directorio
import { type Cicle, type ModulPublic } from './index';

// Define la clase ModulsORM que actúa como una base de datos simulada en memoria
export class ModulsORM {

  // Arreglo estático privado de ciclos formativos. Al ser estático,
  // pertenece a la clase y no a instancias individuales.
  // Al ser privado, solo es accesible desde dentro de la clase
  private static cicles: Cicle[] = [
    {
      id: 'daw',                                        // Identificador único del ciclo
      nom: "Desenvolupament d'Aplicacions Web",         // Nombre del ciclo
      grau: 'Superior',                                 // Grado: Superior o Mitjà
      familia: 'Informàtica i Comunicacions'            // Familia profesional
    },
    {
      id: 'ari',
      nom: 'Automatització i Robòtica Industrial',
      grau: 'Superior',
      familia: 'Electricitat i Electrònica'
    },
    {
      id: 'smx',
      nom: 'Sistemes Microinformàtics i Xarxes',
      grau: 'Mitjà',
      familia: 'Informàtica i Comunicacions'
    },
    {
      id: 'iea',
      nom: "Instal·lacions Elèctriques i Automàtiques",
      grau: 'Mitjà',
      familia: 'Electricitat i Electrònica'
    }
  ];

  // Arreglo estático privado de módulos. Cada módulo pertenece
  // a un ciclo mediante el campo cicleId (clave foránea)
  private static moduls: ModulPublic[] = [

    // ── Módulos del ciclo DAW ──────────────────────────────────────
    { id: 'm1-daw', nom: 'Sistemes Informàtics', curs: 1, hores: 165, cicleId: 'daw' },       // id único, nombre, curso, horas y ciclo al que pertenece
    { id: 'm2-daw', nom: 'Bases de Dades', curs: 1, hores: 198, cicleId: 'daw' },
    { id: 'm3-daw', nom: 'Programació', curs: 1, hores: 231, cicleId: 'daw' },
    { id: 'm4-daw', nom: 'Llenguatges de Marques i Sistemes de Gestió d\'Informació', curs: 1, hores: 132, cicleId: 'daw' }, // La barra \ escapa la comilla simple dentro del string
    { id: 'm5-daw', nom: 'Entorns de Desenvolupament', curs: 1, hores: 99, cicleId: 'daw' },
    { id: 'm6-daw', nom: 'Desenvolupament Web en Entorn Client', curs: 2, hores: 140, cicleId: 'daw' },  // curs: 2 indica segundo curso
    { id: 'm7-daw', nom: 'Desenvolupament Web en Entorn Servidor', curs: 2, hores: 180, cicleId: 'daw' },
    { id: 'm8-daw', nom: 'Desplegament d\'Aplicacions Web', curs: 2, hores: 99, cicleId: 'daw' },
    { id: 'm9-daw', nom: 'Disseny d\'Interfícies Web', curs: 2, hores: 120, cicleId: 'daw' },

    // ── Módulos del ciclo ARI ──────────────────────────────────────
    { id: 'm1-ari', nom: 'Sistemes Elèctrics i Automàtics', curs: 1, hores: 198, cicleId: 'ari' },
    { id: 'm2-ari', nom: 'Sistemes Seqüencials Programables', curs: 1, hores: 231, cicleId: 'ari' },
    { id: 'm3-ari', nom: 'Sistemes de Mesura i Regulació', curs: 1, hores: 165, cicleId: 'ari' },
    { id: 'm4-ari', nom: 'Informàtica Industrial', curs: 1, hores: 132, cicleId: 'ari' },
    { id: 'm5-ari', nom: 'Comunicacions Industrials', curs: 2, hores: 99, cicleId: 'ari' },
    { id: 'm6-ari', nom: 'Sistemes Robotitzats', curs: 2, hores: 165, cicleId: 'ari' },
    { id: 'm7-ari', nom: 'Integració de Sistemes', curs: 2, hores: 140, cicleId: 'ari' },

    // ── Módulos del ciclo SMX ──────────────────────────────────────
    { id: 'm1-smx', nom: 'Muntatge i Manteniment d\'Equips', curs: 1, hores: 231, cicleId: 'smx' },
    { id: 'm2-smx', nom: 'Sistemes Operatius Monolloc', curs: 1, hores: 165, cicleId: 'smx' },
    { id: 'm3-smx', nom: 'Aplicacions Ofimàtiques', curs: 1, hores: 198, cicleId: 'smx' },
    { id: 'm4-smx', nom: 'Sistemes Operatius en Xarxa', curs: 1, hores: 165, cicleId: 'smx' },
    { id: 'm5-smx', nom: 'Xarxes Locals', curs: 2, hores: 198, cicleId: 'smx' },
    { id: 'm6-smx', nom: 'Seguretat Informàtica', curs: 2, hores: 99, cicleId: 'smx' },
    { id: 'm7-smx', nom: 'Serveis de Xarxa', curs: 2, hores: 132, cicleId: 'smx' },

    // ── Módulos del ciclo IEA ──────────────────────────────────────
    { id: 'm1-iea', nom: 'Electrotècnia', curs: 1, hores: 198, cicleId: 'iea' },
    { id: 'm2-iea', nom: 'Instal·lacions Elèctriques Interiors', curs: 1, hores: 231, cicleId: 'iea' },
    { id: 'm3-iea', nom: 'Instal·lacions de Distribució', curs: 1, hores: 165, cicleId: 'iea' },
    { id: 'm4-iea', nom: 'Infraestructures Comunes de Telecomunicació', curs: 1, hores: 132, cicleId: 'iea' },
    { id: 'm5-iea', nom: 'Instal·lacions Domòtiques', curs: 2, hores: 140, cicleId: 'iea' },
    { id: 'm6-iea', nom: 'Instal·lacions Solars Fotovoltaiques', curs: 2, hores: 99, cicleId: 'iea' },
    { id: 'm7-iea', nom: 'Màquines Elèctriques', curs: 2, hores: 132, cicleId: 'iea' }
  ];

  // Método estático público que devuelve todos los ciclos formativos.
  // Al ser estático se llama como ModulsORM.getCicles() sin crear instancia
  static getCicles(): Cicle[] {
    return this.cicles; // Retorna el arreglo completo de ciclos
  }

  // Método estático que filtra y devuelve solo los módulos
  // que pertenecen al ciclo cuyo id coincide con el parámetro recibido
  static getModulsByCicle(cicleId: string): ModulPublic[] {
    return this.moduls.filter(modul => modul.cicleId === cicleId); // filter recorre el arreglo y retorna solo los que cumplen la condición
  }

  // Método estático que busca y devuelve un ciclo por su id.
  // Retorna undefined si no encuentra ninguno que coincida
  static getCicleById(cicleId: string): Cicle | undefined {
    return this.cicles.find(cicle => cicle.id === cicleId); // find retorna el primer elemento que cumple la condición, o undefined
  }
}