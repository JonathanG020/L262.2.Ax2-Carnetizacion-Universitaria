import mSolicitud from "./mSolicitud.js";
// "mNuevo" hereda de "mSolicitud": paga el costo base ($5) y suma 5 min si la cédula > 30000000.
export default class mNuevo extends mSolicitud {
    TIEMPO_EXTRA_EXPEDIENTE = 5;
    UMBRAL_CEDULA = 30000000;
    constructor({ cedula, nombre }) {
        super({ cedula, nombre });
    }
    montoPagar() {
        return this.COSTO_BASE;
    }
    tiempoEmision() {
        const tiempoBase = super.tiempoEmision();
        return +this._cedula > this.UMBRAL_CEDULA
            ? tiempoBase + this.TIEMPO_EXTRA_EXPEDIENTE
            : tiempoBase;
    }
    esReposicion() {
        return false;
    }
}
//# sourceMappingURL=mNuevo.js.map