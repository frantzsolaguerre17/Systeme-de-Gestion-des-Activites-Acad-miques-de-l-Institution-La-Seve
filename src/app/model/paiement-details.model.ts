import { Moment } from 'moment';
import {IAnneeAcademique} from './annee-academique.model';
import {IClasse} from './classe.model';
import {IEleve} from './eleve.model';
import {IPaiement} from './paiement.model';

export const enum Mois {
    JANVIER = 'JANVIER',
    FEVRIER = 'FEVRIER',
    MARS = 'MARS',
    AVRIL = 'AVRIL',
    MAI = 'MAI',
    JUIN = 'JUIN',
    JUILLET = 'JUILLET',
    AOUT = 'AOUT',
    SEPTEMBRE = 'SEPTEMBRE',
    OCTOBRE = 'OCTOBRE',
    NOVEMBRE = 'NOVEMBRE',
    DECEMBRE = 'DECEMBRE'
}

export const enum DescriptionPaiement {
    INSCRIPTION = 'INSCRIPTION',
    VERSEMENT1 = 'VERSEMENT1',
    VERSEMENT2 = 'VERSEMENT2',
    VERSEMENT3 = 'VERSEMENT3',
    MOIS = 'MOIS',
    FRAIS_ADMISSION = 'FRAIS_ADMISSION',
    VERSEMENT = 'VERSEMENT',
    AUTRE = 'AUTRE'
}

export const enum StatutPaiement {
    ACQUITTER = 'ACQUITTER',
    NON_ACQUITTER = 'NON_ACQUITTER',
    EN_COURS = 'EN_COURS',
    CLOS = 'CLOS'
}

export interface IPaiementDetails {
    id?: number;
    createdBy?: string;
    createdDate?: Moment;
    lastModifiedBy?: string;
    lastModifiedDate?: Moment;
    paiementMoisDebut?: Mois;
    paiementMoisFin?: Mois;
    balance?: number;
    montantAVerse?: number;
    versement?: number;
    versementTotal?: number;
    quantiteMoisPaye?: number;
    descriptionPaiement?: DescriptionPaiement;
    statutPaiement?: StatutPaiement;
    anneeAcademique?: IAnneeAcademique;
    classe?: IClasse;
    eleve?: IEleve;
    paiement?: IPaiement;
}

export class PaiementDetails implements IPaiementDetails {
    constructor(
        public id?: number,
        public createdBy?: string,
        public createdDate?: Moment,
        public lastModifiedBy?: string,
        public lastModifiedDate?: Moment,
        public paiementMoisDebut?: Mois,
        public paiementMoisFin?: Mois,
        public balance?: number,
        public montantAVerse?: number,
        public versement?: number,
        public versementTotal?: number,
        public quantiteMoisPaye?: number,
        public descriptionPaiement?: DescriptionPaiement,
        public statutPaiement?: StatutPaiement,
        public anneeAcademique?: IAnneeAcademique,
        public classe?: IClasse,
        public eleve?: IEleve,
        public paiement?: IPaiement
    ) {}
}
