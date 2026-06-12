import { Moment } from 'moment';
import {IClasse} from './classe.model';
import {IAnneeAcademique} from './annee-academique.model';
import {IPromotion} from './promotion.model';
import {IEleve} from './eleve.model';

export const enum StatutEleve {
    POSTULANT = 'POSTULANT',
    ELEVE = 'ELEVE',
    ELEVE_GRADUE = 'ELEVE_GRADUE'
}

export interface IEleveParAnneeAcademique {
    id?: number;
    createdBy?: string;
    createdDate?: Moment;
    lastModifiedBy?: string;
    lastModifiedDate?: Moment;
    statut?: StatutEleve;
    classe?: IClasse;
    anneeAcademique?: IAnneeAcademique;
    promotion?: IPromotion;
    eleve?: IEleve;
}

export class EleveParAnneeAcademique implements IEleveParAnneeAcademique {
    constructor(
        public id?: number,
        public createdBy?: string,
        public createdDate?: Moment,
        public lastModifiedBy?: string,
        public lastModifiedDate?: Moment,
        public statut?: StatutEleve,
        public classe?: IClasse,
        public anneeAcademique?: IAnneeAcademique,
        public promotion?: IPromotion,
        public eleve?: IEleve
    ) {}
}
