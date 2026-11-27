import mCarnetizacion from "../models/mCarnetizacion.js";
import { iCarnetizacion } from "../interfaces/iCarnetizacion.js";
import cSolicitud from "./cSolicitud.js";

export default class cCarnetizacion {
  private modelo: mCarnetizacion = new mCarnetizacion();
  private vista: iCarnetizacion;
  private controladorSolicitud: cSolicitud;

  constructor(vista: iCarnetizacion, controladorSolicitud: cSolicitud) {
    this.vista = vista;
    this.controladorSolicitud = controladorSolicitud;

    this.vista.onNuevaSolicitud(() => this.procesarUnaSolicitud());
  }

  private procesarUnaSolicitud(): void {
    this.controladorSolicitud.solicitarSolicitud((solicitud) => {
      if (solicitud !== null) {
        this.modelo.procesarSolicitud(solicitud);

        this.vista.reportarSolicitud({
          nombre: solicitud.nombre,
          cedula: solicitud.cedula,
          monto: solicitud.montoPagar(),
          tiempoEmision: solicitud.tiempoEmision(),
        });

        this.vista.reportarTotales({
          totalRecaudado: this.modelo.totalRecaudado(),
          cantidadReposiciones: this.modelo.cantidadReposiciones(),
          totalTiempoEmision: this.modelo.totalTiempoEmision(),
          promedioTiempoEmision: this.modelo.promedioTiempoEmision(),
        });
      }
    });
  }
}