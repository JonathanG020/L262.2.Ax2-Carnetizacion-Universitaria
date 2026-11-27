import mSolicitud from "./mSolicitud.js";

// "mReposicion" hereda de "mSolicitud": suma $2 y 4 min por cada extravío previo reportado.
export default class mReposicion extends mSolicitud {
  private _extraviosPrevios: number = 0;
  private readonly RECARGO_EXTRAVIO: number = 2;
  private readonly TIEMPO_EXTRAVIO: number = 4;

  constructor({
    cedula,
    nombre,
    extraviosPrevios,
  }: {
    cedula: string;
    nombre: string;
    extraviosPrevios: number;
  }) {
    super({ cedula, nombre });
    this.extraviosPrevios = extraviosPrevios;
  }

  set extraviosPrevios(valor: number) {
    const numero = +valor;
    this._extraviosPrevios = numero > 0 ? numero : 0;
  }

  get extraviosPrevios(): number {
    return this._extraviosPrevios;
  }

  override montoPagar(): number {
    return this.COSTO_BASE + this._extraviosPrevios * this.RECARGO_EXTRAVIO;
  }

  override tiempoEmision(): number {
    const tiempoBase = super.tiempoEmision();
    return tiempoBase + this._extraviosPrevios * this.TIEMPO_EXTRAVIO;
  }

  override esReposicion(): boolean {
    return true;
  }
}