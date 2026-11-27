export interface iCarnetizacion {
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
//# sourceMappingURL=iCarnetizacion.d.ts.map