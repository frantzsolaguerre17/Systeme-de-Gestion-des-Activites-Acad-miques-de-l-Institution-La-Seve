import { Moment } from 'moment';

export const enum StatutAnneeAcademique {
    COURANT = 'COURANT',
    INACTIF = 'INACTIF'
}

export interface IAnneeAcademique {
    id?: number;
    createdBy?: string;
    createdDate?: Moment;
    lastModifiedBy?: string;
    lastModifiedDate?: Moment;
    description?: string;
    statut?: StatutAnneeAcademique;
}

export class AnneeAcademique implements IAnneeAcademique {
    constructor(
        public id?: number,
        public createdBy?: string,
        public createdDate?: Moment,
        public lastModifiedBy?: string,
        public lastModifiedDate?: Moment,
        public description?: string,
        public statut?: StatutAnneeAcademique
    ) {}
}
