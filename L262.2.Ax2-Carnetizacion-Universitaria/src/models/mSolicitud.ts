// Clase base (padre): representa cualquier solicitud de carnet y define lo que todas tienen en común.
export default class mSolicitud {
  protected _cedula: string = "";
  protected _nombre: string = "";
  // Costo base obligatorio para cualquier trámite ($5).
  protected readonly COSTO_BASE: number = 5;
  // Tiempo base de gestión administrativa en minutos (10 min).
  protected readonly TIEMPO_BASE: number = 10;

  constructor({ cedula, nombre }: { cedula: string; nombre: string }) {
    this.cedula = cedula;
    this.nombre = nombre;
  }

  set cedula(valor: string) {
    this._cedula = valor.trim();
  }

  get cedula(): string {
    return this._cedula;
  }

  set nombre(valor: string) {
    this._nombre = valor.trim();
  }

  get nombre(): string {
    return this._nombre;
  }

  montoPagar(): number {
    return this.COSTO_BASE;
  }

  // Retorna el tiempo base de emisión en minutos.
  tiempoEmision(): number {
    return this.TIEMPO_BASE;
  }

  esReposicion(): boolean {
    return false;
  }
}