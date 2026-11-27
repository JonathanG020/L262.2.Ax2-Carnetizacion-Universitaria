import mSolicitud from "./mSolicitud.js";

// "mNuevo" hereda de "mSolicitud": paga el costo base ($5) y suma 5 min si la cédula > 30000000.
export default class mNuevo extends mSolicitud {
  private readonly TIEMPO_EXTRA_EXPEDIENTE: number = 5;
  private readonly UMBRAL_CEDULA: number = 30000000;

  constructor({ cedula, nombre }: { cedula: string; nombre: string }) {
    super({ cedula, nombre });
  }

  override montoPagar(): number {
    return this.COSTO_BASE;
  }

  override tiempoEmision(): number {
    const tiempoBase = super.tiempoEmision();
    return +this._cedula > this.UMBRAL_CEDULA
      ? tiempoBase + this.TIEMPO_EXTRA_EXPEDIENTE
      : tiempoBase;
  }

  override esReposicion(): boolean {
    return false;
  }
}