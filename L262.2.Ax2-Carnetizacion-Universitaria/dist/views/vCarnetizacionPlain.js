export default class vCarnetizacionPlain {
    btNueva;
    salidaSolicitud;
    lblTotalRecaudado;
    lblCantidadReposiciones;
    lblTotalTiempoEmision;
    lblPromedioTiempoEmision;
    constructor() {
        this.btNueva = document.getElementById("body_btNuevaSolicitud");
        this.salidaSolicitud = document.getElementById("body_salidaSolicitud");
        this.lblTotalRecaudado = document.getElementById("body_lblTotalRecaudado");
        this.lblCantidadReposiciones = document.getElementById("body_lblCantidadReposiciones");
        this.lblTotalTiempoEmision = document.getElementById("body_lblTotalTiempoEmision");
        this.lblPromedioTiempoEmision = document.getElementById("body_lblPromedioTiempoEmision");
    }
    onNuevaSolicitud(callback) {
        this.btNueva.onclick = callback;
    }
    reportarSolicitud({ nombre, cedula, monto, tiempoEmision, }) {
        this.salidaSolicitud.innerHTML += `${nombre} (${cedula}) -> Monto: $${monto} | Tiempo de emisión: ${tiempoEmision} min<br>`;
    }
    reportarTotales({ totalRecaudado, cantidadReposiciones, totalTiempoEmision, promedioTiempoEmision, }) {
        this.lblTotalRecaudado.innerHTML = `$${totalRecaudado}`;
        this.lblCantidadReposiciones.innerHTML = `${cantidadReposiciones}`;
        this.lblTotalTiempoEmision.innerHTML = `${totalTiempoEmision} min`;
        this.lblPromedioTiempoEmision.innerHTML = `${promedioTiempoEmision} min`;
    }
}
//# sourceMappingURL=vCarnetizacionPlain.js.map