import { Moment } from 'moment';
import {IMatiere} from './matiere.model';
import {IMoyenne} from './moyenne.model';
import {IProgrammationCours} from './programmation-cours.model';
import {IAnneeAcademique} from './annee-academique.model';
import {IEleveParAnneeAcademique} from './eleve-par-annee-academique.model';
import {IEleve} from './eleve.model';
import {IClasse} from './classe.model';

export const enum Trimestre {
    PREMIER_TRIMESTRE = 'PREMIER_TRIMESTRE',
    DEUXIEME_TRIMESTRE = 'DEUXIEME_TRIMESTRE',
    TROISIEME_TRIMESTRE = 'TROISIEME_TRIMESTRE'
}

export const enum Mention {
    EXCELLENT = 'EXCELLENT',
    BIEN = 'BIEN',
    PASSABLE = 'PASSABLE',
    MAUVAIS = 'MAUVAIS'
}

export interface INote {
    id?: number;
    createdBy?: string;
    createdDate?: Moment;
    lastModifiedBy?: string;
    lastModifiedDate?: Moment;
    note?: number;
    examenTrimestre?: Trimestre;
    total?: number;
    statutNote?: Mention;
    coefficient?: number;
    totalMaximum?: number;
    classe?: IClasse;
    eleve?: IEleve;
    eleveParAnneeAcademique?: IEleveParAnneeAcademique;
    anneeAcademique?: IAnneeAcademique;
    programmationCours?: IProgrammationCours;
    moyenne?: IMoyenne;
    matiere?: IMatiere;
}

export class Note implements INote {
    constructor(
        public id?: number,
        public createdBy?: string,
        public createdDate?: Moment,
        public lastModifiedBy?: string,
        public lastModifiedDate?: Moment,
        public note?: number,
        public examenTrimestre?: Trimestre,
        public total?: number,
        public statutNote?: Mention,
        public coefficient?: number,
        totalMaximum?: number,
        public classe?: IClasse,
        public eleve?: IEleve,
        public eleveParAnneeAcademique?: IEleveParAnneeAcademique,
        public anneeAcademique?: IAnneeAcademique,
        public programmationCours?: IProgrammationCours,
        public moyenne?: IMoyenne,
        public matiere?: IMatiere
    ) {}
}
