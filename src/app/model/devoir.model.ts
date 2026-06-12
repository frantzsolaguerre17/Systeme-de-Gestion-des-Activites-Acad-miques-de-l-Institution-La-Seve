import { Moment } from 'moment';

export interface IDevoir {
    id?: number;
    createdBy?: string;
    createdDate?: Moment;
    lastModifiedBy?: string;
    lastModifiedDate?: Moment;
    nomProfesseur?: string;
    titre?: string;
    dateRemise?: Moment;
    documentContentType?: string;
    document?: any;
    note?: string;
    classe?: IClasse;
    matiere?: IMatiere;
}

export class Devoir implements IDevoir {
    constructor(
        public id?: number,
        public createdBy?: string,
        public createdDate?: Moment,
        public lastModifiedBy?: string,
        public lastModifiedDate?: Moment,
        public nomProfesseur?: string,
        public titre?: string,
        public dateRemise?: Moment,
        public documentContentType?: string,
        public document?: any,
        public note?: string,
        public classe?: IClasse,
        public matiere?: IMatiere
    ) {}
}
