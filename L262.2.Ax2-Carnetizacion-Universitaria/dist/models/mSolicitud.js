// Clase base (padre): representa cualquier solicitud de carnet y define lo que todas tienen en común.
export default class mSolicitud {
    _cedula = "";
    _nombre = "";
    // Costo base obligatorio para cualquier trámite ($5).
    COSTO_BASE = 5;
    // Tiempo base de gestión administrativa en minutos (10 min).
    TIEMPO_BASE = 10;
    constructor({ cedula, nombre }) {
        this.cedula = cedula;
        this.nombre = nombre;
    }
    set cedula(valor) {
        this._cedula = valor.trim();
    }
    get cedula() {
        return this._cedula;
    }
    set nombre(valor) {
        this._nombre = valor.trim();
    }
    get nombre() {
        return this._nombre;
    }
    montoPagar() {
        return this.COSTO_BASE;
    }
    // Retorna el tiempo base de emisión en minutos.
    tiempoEmision() {
        return this.TIEMPO_BASE;
    }
    esReposicion() {
        return false;
    }
}
//# sourceMappingURL=mSolicitud.js.map