import { Moment } from 'moment';
import {IAnneeAcademique} from "./annee-academique.model";
import {IClasse} from "./classe.model";

export const enum ModaliteDescription {
    REGULIER = 'REGULIER',
    DEMI_BOURSE = 'DEMI_BOURSE',
    BOURSE = 'BOURSE'
}

export const enum Statut {
    ACTIF = 'ACTIF',
    INACTIF = 'INACTIF'
}

export interface IParametrePaiement {
    id?: number;
    createdBy?: string;
    createdDate?: Moment;
    lastModifiedBy?: string;
    lastModifiedDate?: Moment;
    aVerser?: number;
    versement1?: number;
    versement2?: number;
    versement3?: number;
    description?: ModaliteDescription;
    fraisInscription?: number;
    fraisAdmission?: number;
    statutParametrePaiement?: Statut;
    anneeacademique?: IAnneeAcademique;
    classe?: IClasse;
}

export class ParametrePaiement implements IParametrePaiement {
    constructor(
        public id?: number,
        public createdBy?: string,
        public createdDate?: Moment,
        public lastModifiedBy?: string,
        public lastModifiedDate?: Moment,
        public aVerser?: number,
        public versement1?: number,
        public versement2?: number,
        public versement3?: number,
        public description?: ModaliteDescription,
        public fraisInscription?: number,
        public fraisAdmission?: number,
        public statutParametrePaiement?: Statut,
        public anneeacademique?: IAnneeAcademique,
        public classe?: IClasse
    ) {}
}
