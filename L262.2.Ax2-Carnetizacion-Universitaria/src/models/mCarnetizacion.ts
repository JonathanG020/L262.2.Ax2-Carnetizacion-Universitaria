import mSolicitud from "./mSolicitud.js";

// Clase mayor: acumula montos, reposiciones, tiempo de emisión y cantidad de solicitudes.
export default class mCarnetizacion {
  private acumRecaudado: number = 0;
  private contReposiciones: number = 0;
  private acumTiempoEmision: number = 0;
  private contSolicitudes: number = 0;

  procesarSolicitud(solicitud: mSolicitud): void {
    this.acumRecaudado += solicitud.montoPagar();
    this.acumTiempoEmision += solicitud.tiempoEmision();
    this.contSolicitudes++;

    if (solicitud.esReposicion()) {
      this.contReposiciones++;
    }
  }

  totalRecaudado(): number {
    return this.acumRecaudado;
  }

  cantidadReposiciones(): number {
    return this.contReposiciones;
  }

  totalTiempoEmision(): number {
    return this.acumTiempoEmision;
  }

  promedioTiempoEmision(): number {
    if (this.contSolicitudes === 0) {
      return 0;
    }
    return this.acumTiempoEmision / this.contSolicitudes;
  }
}