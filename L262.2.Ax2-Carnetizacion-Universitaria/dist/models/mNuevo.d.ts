import mSolicitud from "./mSolicitud.js";
export default class mNuevo extends mSolicitud {
    private readonly TIEMPO_EXTRA_EXPEDIENTE;
    private readonly UMBRAL_CEDULA;
    constructor({ cedula, nombre }: {
        cedula: string;
        nombre: string;
    });
    montoPagar(): number;
    tiempoEmision(): number;
    esReposicion(): boolean;
}
//# sourceMappingURL=mNuevo.d.ts.map