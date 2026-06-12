import { Moment } from 'moment';
import {IParametrePaiement} from './parametre-paiement.model';
import {IAnneeAcademique} from './annee-academique.model';
import {IClasse} from './classe.model';
import {IEleve} from './eleve.model';
import { PaiementDetails } from './paiement-details.model';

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

export const enum StatutPaiement {
    ACQUITTER = 'ACQUITTER',
    NON_ACQUITTER = 'NON_ACQUITTER',
    EN_COURS = 'EN_COURS',
    CLOS = 'CLOS'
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

export interface IPaiement {
    id?: number;
    createdBy?: string;
    createdDate?: Moment;
    lastModifiedBy?: string;
    lastModifiedDate?: Moment;
    code?: string;
    paiementMoisDebut?: Mois;
    paiementMoisFin?: Mois;
    versement?: number;
    balance?: number;
    montantAVerser?: number;
    versementAnnuel?: number;
    versementEnCours?: number;
    balanceAnnuelle?: number;
    balanceAnterieur?: number;
    statutPaiement?: StatutPaiement;
    quantiteMoisPaye?: number;
    descriptionPaiement?: DescriptionPaiement;
    parametrePaiement?: IParametrePaiement;
    anneeAcademique?: IAnneeAcademique;
    classe?: IClasse;
    eleve?: IEleve;
    toggle?: boolean;
    isLoading?:boolean;
    paiementDetails?: PaiementDetails[];
}

export class Paiement implements IPaiement {
    constructor(
        public id?: number,
        public createdBy?: string,
        public createdDate?: Moment,
        public lastModifiedBy?: string,
        public lastModifiedDate?: Moment,
        public code?: string,
        public paiementMoisDebut?: Mois,
        public paiementMoisFin?: Mois,
        public versement?: number,
        public balance?: number,
        public montantAVerser?: number,
        public versementAnnuel?: number,
        public versementEnCours?: number,
        public balanceAnnuelle?: number,
        public balanceAnterieur?: number,
        public statutPaiement?: StatutPaiement,
        public quantiteMoisPaye?: number,
        public descriptionPaiement?: DescriptionPaiement,
        public parametrePaiement?: IParametrePaiement,
        public anneeAcademique?: IAnneeAcademique,
        public classe?: IClasse,
        public eleve?: IEleve,
        toggle?: boolean,
        isLoading?:boolean,
        paiementDetails?: PaiementDetails[],
    ) {
    }
}
