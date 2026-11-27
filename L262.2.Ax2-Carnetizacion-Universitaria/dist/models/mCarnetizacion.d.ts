import mSolicitud from "./mSolicitud.js";
export default class mCarnetizacion {
    private acumRecaudado;
    private contReposiciones;
    private acumTiempoEmision;
    private contSolicitudes;
    procesarSolicitud(solicitud: mSolicitud): void;
    totalRecaudado(): number;
    cantidadReposiciones(): number;
    totalTiempoEmision(): number;
    promedioTiempoEmision(): number;
}
//# sourceMappingURL=mCarnetizacion.d.ts.map