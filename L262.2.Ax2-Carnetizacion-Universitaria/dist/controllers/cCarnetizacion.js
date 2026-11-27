import mCarnetizacion from "../models/mCarnetizacion.js";
export default class cCarnetizacion {
    modelo = new mCarnetizacion();
    vista;
    controladorSolicitud;
    constructor(vista, controladorSolicitud) {
        this.vista = vista;
        this.controladorSolicitud = controladorSolicitud;
        this.vista.onNuevaSolicitud(() => this.procesarUnaSolicitud());
    }
    procesarUnaSolicitud() {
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
//# sourceMappingURL=cCarnetizacion.js.map