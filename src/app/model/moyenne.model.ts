import { Moment } from 'moment';
import {IClasse} from './classe.model';
import {AnneeAcademique, IAnneeAcademique} from './annee-academique.model';
import {IEleve} from './eleve.model';
import {IEleveParAnneeAcademique} from './eleve-par-annee-academique.model';

export const enum StatutMoyenne {
    REUSSI = 'REUSSI',
    ECHOUE = 'ECHOUE'
}

export const enum DecisionFinal {
    ADMIS = 'ADMIS',
    A_REFAIRE_LA_CLASSE = 'A_REFAIRE_LA_CLASSE'
}

export interface IMoyenne {
    id?: number;
    createdBy?: string;
    createdDate?: Moment;
    lastModifiedBy?: string;
    lastModifiedDate?: Moment;
    moyennePremierTrimestre?: number;
    moyenneDeuxiemeTrimestre?: number;
    moyenneTroisiemeTrimestre?: number;
    moyenneGenerale?: number;
    statut?: StatutMoyenne;
    decision?: DecisionFinal;
    description?: string;
    moyenneDepassage?: number;
    coefficientPremierTrimstre?: number;
    coefficientDeuxiemeTrimstre?: number;
    coefficientTroisiemeTrimstre?: number;
    classe?: IClasse;
    anneeAcademique?: IAnneeAcademique;
    eleve?: IEleve;
    eleveParAnneeAcademique?: IEleveParAnneeAcademique;
}

export class Moyenne implements IMoyenne {
    constructor(
        public id?: number,
        public createdBy?: string,
        public createdDate?: Moment,
        public lastModifiedBy?: string,
        public lastModifiedDate?: Moment,
        public moyennePremierTrimestre?: number,
        public moyenneDeuxiemeTrimestre?: number,
        public moyenneTroisiemeTrimestre?: number,
        public moyenneGenerale?: number,
        public statut?: StatutMoyenne,
        public decision?: DecisionFinal,
        public description?: string,
        public moyenneDepassage?: number,
        public coefficientPremierTrimstre?: number,
        public coefficientDeuxiemeTrimstre?: number,
        public coefficientTroisiemeTrimstre?: number,
        public classe?: IClasse,
        public anneeAcademique?: IAnneeAcademique,
        public eleve?: IEleve,
        public eleveParAnneeAcademique?: IEleveParAnneeAcademique
    ) {}
}
