import mSolicitud from "./mSolicitud.js";
// "mReposicion" hereda de "mSolicitud": suma $2 y 4 min por cada extravío previo reportado.
export default class mReposicion extends mSolicitud {
    _extraviosPrevios = 0;
    RECARGO_EXTRAVIO = 2;
    TIEMPO_EXTRAVIO = 4;
    constructor({ cedula, nombre, extraviosPrevios, }) {
        super({ cedula, nombre });
        this.extraviosPrevios = extraviosPrevios;
    }
    set extraviosPrevios(valor) {
        const numero = +valor;
        this._extraviosPrevios = numero > 0 ? numero : 0;
    }
    get extraviosPrevios() {
        return this._extraviosPrevios;
    }
    montoPagar() {
        return this.COSTO_BASE + this._extraviosPrevios * this.RECARGO_EXTRAVIO;
    }
    tiempoEmision() {
        const tiempoBase = super.tiempoEmision();
        return tiempoBase + this._extraviosPrevios * this.TIEMPO_EXTRAVIO;
    }
    esReposicion() {
        return true;
    }
}
//# sourceMappingURL=mReposicion.js.map