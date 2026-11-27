// Clase mayor: acumula montos, reposiciones, tiempo de emisión y cantidad de solicitudes.
export default class mCarnetizacion {
    acumRecaudado = 0;
    contReposiciones = 0;
    acumTiempoEmision = 0;
    contSolicitudes = 0;
    procesarSolicitud(solicitud) {
        this.acumRecaudado += solicitud.montoPagar();
        this.acumTiempoEmision += solicitud.tiempoEmision();
        this.contSolicitudes++;
        if (solicitud.esReposicion()) {
            this.contReposiciones++;
        }
    }
    totalRecaudado() {
        return this.acumRecaudado;
    }
    cantidadReposiciones() {
        return this.contReposiciones;
    }
    totalTiempoEmision() {
        return this.acumTiempoEmision;
    }
    promedioTiempoEmision() {
        if (this.contSolicitudes === 0) {
            return 0;
        }
        return this.acumTiempoEmision / this.contSolicitudes;
    }
}
//# sourceMappingURL=mCarnetizacion.js.map