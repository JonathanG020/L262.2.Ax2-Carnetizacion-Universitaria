import { iCarnetizacion } from "../interfaces/iCarnetizacion.js";

export default class vCarnetizacionPlain implements iCarnetizacion {
  private btNueva: HTMLButtonElement;
  private salidaSolicitud: HTMLElement;
  private lblTotalRecaudado: HTMLElement;
  private lblCantidadReposiciones: HTMLElement;
  private lblTotalTiempoEmision: HTMLElement;
  private lblPromedioTiempoEmision: HTMLElement;

  constructor() {
    this.btNueva = document.getElementById("body_btNuevaSolicitud") as HTMLButtonElement;
    this.salidaSolicitud = document.getElementById("body_salidaSolicitud") as HTMLElement;
    this.lblTotalRecaudado = document.getElementById("body_lblTotalRecaudado") as HTMLElement;
    this.lblCantidadReposiciones = document.getElementById(
      "body_lblCantidadReposiciones"
    ) as HTMLElement;
    this.lblTotalTiempoEmision = document.getElementById(
      "body_lblTotalTiempoEmision"
    ) as HTMLElement;
    this.lblPromedioTiempoEmision = document.getElementById(
      "body_lblPromedioTiempoEmision"
    ) as HTMLElement;
  }

  onNuevaSolicitud(callback: () => void): void {
    this.btNueva.onclick = callback;
  }

  reportarSolicitud({
    nombre,
    cedula,
    monto,
    tiempoEmision,
  }: {
    nombre: string;
    cedula: string;
    monto: number;
    tiempoEmision: number;
  }): void {
    this.salidaSolicitud.innerHTML += `${nombre} (${cedula}) -> Monto: $${monto} | Tiempo de emisión: ${tiempoEmision} min<br>`;
  }

  reportarTotales({
    totalRecaudado,
    cantidadReposiciones,
    totalTiempoEmision,
    promedioTiempoEmision,
  }: {
    totalRecaudado: number;
    cantidadReposiciones: number;
    totalTiempoEmision: number;
    promedioTiempoEmision: number;
  }): void {
    this.lblTotalRecaudado.innerHTML = `$${totalRecaudado}`;
    this.lblCantidadReposiciones.innerHTML = `${cantidadReposiciones}`;
    this.lblTotalTiempoEmision.innerHTML = `${totalTiempoEmision} min`;
    this.lblPromedioTiempoEmision.innerHTML = `${promedioTiempoEmision} min`;
  }
}