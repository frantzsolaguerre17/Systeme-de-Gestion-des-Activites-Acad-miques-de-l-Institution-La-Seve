import { Moment } from 'moment';
export interface IPaiementLog {
    id?: number;
    createdBy?: string;
    createdDate?: Moment;
    lastModifiedBy?: string;
    lastModifiedDate?: Moment;
    montant?: number;
    description?: string;
    eleve?: string;
    anneeAcademique?: string;
    classe?: string;
    paiementId?: number;
}

export class PaiementLog implements IPaiementLog {
    constructor(
        public id?: number,
        public createdBy?: string,
        public createdDate?: Moment,
        public lastModifiedBy?: string,
        public lastModifiedDate?: Moment,
        public montant?: number,
        public description?: string,
        public eleve?: string,
        public anneeAcademique?: string,
        public classe?: string,
        public paiementId?: number
    ) {}
}
