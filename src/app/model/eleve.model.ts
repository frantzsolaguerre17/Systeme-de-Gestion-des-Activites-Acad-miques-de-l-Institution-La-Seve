import { Moment } from 'moment';
import {IParametrePaiement} from './parametre-paiement.model';

export const enum Sexe {
    MASCULIN = 'MASCULIN',
    FEMININ = 'FEMININ'
}

export const enum StatutEleve {
    POSTULANT = 'POSTULANT',
    ELEVE = 'ELEVE',
    ELEVE_GRADUE = 'ELEVE_GRADUE'
}

export interface IEleve {
    id?: number;
    createdBy?: string;
    createdDate?: Moment;
    lastModifiedBy?: string;
    lastModifiedDate?: Moment;
    code?: string;
    nom?: string;
    prenom?: string;
    sexe?: Sexe;
    adresse?: string;
    numerotlf?: string;
    dateNaissance?: Moment;
    lieuNaissance?: string;
    personneResponsable?: string;
    tlfPersonneResp?: string;
    etablissementPrecedent?: string;
    fraisInscription?: number;
    statut?: StatutEleve;
    parametrePaiement?: IParametrePaiement;
}

export class Eleve implements IEleve {
    constructor(
        public id?: number,
        public createdBy?: string,
        public createdDate?: Moment,
        public lastModifiedBy?: string,
        public lastModifiedDate?: Moment,
        public code?: string,
        public nom?: string,
        public prenom?: string,
        public sexe?: Sexe,
        public adresse?: string,
        public numerotlf?: string,
        public dateNaissance?: Moment,
        public lieuNaissance?: string,
        public personneResponsable?: string,
        public tlfPersonneResp?: string,
        public etablissementPrecedent?: string,
        public fraisInscription?: number,
        public statut?: StatutEleve,
        public parametrePaiement?: IParametrePaiement,
    ) {}
}
