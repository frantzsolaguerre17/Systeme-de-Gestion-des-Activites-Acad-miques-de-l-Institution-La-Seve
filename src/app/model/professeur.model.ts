import { Moment } from 'moment';
import {ICours} from './cours.model';
import {IMatiere} from './matiere.model';

export const enum Sexe {
    MASCULIN = 'MASCULIN',
    FEMININ = 'FEMININ'
}

export const enum NiveauProfesseur {
    LICENCE = 'LICENCE',
    MAITRISE = 'MAITRISE',
    DOCTORAT = 'DOCTORAT'
}

export interface IProfesseur {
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
    tlf?: string;
    email?: string;
    niveau?: NiveauProfesseur;
    courEnseigners?: ICours[];
    matiereEnseignees?: IMatiere[];
}

export class Professeur implements IProfesseur {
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
        public tlf?: string,
        public email?: string,
        public niveau?: NiveauProfesseur,
        public courEnseigners?: ICours[],
        public matiereEnseignees?: IMatiere[]
    ) {}
}
