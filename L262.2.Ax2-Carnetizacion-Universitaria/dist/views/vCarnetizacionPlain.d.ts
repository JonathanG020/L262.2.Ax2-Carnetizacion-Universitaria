import { iCarnetizacion } from "../interfaces/iCarnetizacion.js";
export default class vCarnetizacionPlain implements iCarnetizacion {
    private btNueva;
    private salidaSolicitud;
    private lblTotalRecaudado;
    private lblCantidadReposiciones;
    private lblTotalTiempoEmision;
    private lblPromedioTiempoEmision;
    constructor();
    onNuevaSolicitud(callback: () => void): void;
    reportarSolicitud({ nombre, cedula, monto, tiempoEmision, }: {
        nombre: string;
        cedula: string;
        monto: number;
        tiempoEmision: number;
    }): void;
    reportarTotales({ totalRecaudado, cantidadReposiciones, totalTiempoEmision, promedioTiempoEmision, }: {
        totalRecaudado: number;
        cantidadReposiciones: number;
        totalTiempoEmision: number;
        promedioTiempoEmision: number;
    }): void;
}
//# sourceMappingURL=vCarnetizacionPlain.d.ts.map