import { Moment } from 'moment';
import {IGroupe} from "./groupe.model";
import {ICours} from "./cours.model";
import {IProfesseur} from "./professeur.model";
import {IMatiere} from "./matiere.model";
import {IClasse} from "./classe.model";

export const enum Jour {
    LUNDI = 'LUNDI',
    MARDI = 'MARDI',
    MERCREDI = 'MERCREDI',
    JEUDI = 'JEUDI',
    VENDREDI = 'VENDREDI',
    SAMEDI = 'SAMEDI',
    DIMANCHE = 'DIMANCHE'
}

export interface IProgrammationCours {
    id?: number;
    createdBy?: string;
    createdDate?: Moment;
    lastModifiedBy?: string;
    lastModifiedDate?: Moment;
    heureDebut?: string;
    heureFin?: string;
    intervalTemps?: number;
    coefficient?: number;
    noteBase?: number;
    jour?: Jour;
    groupe?: IGroupe;
    cours?: ICours;
    professeur?: IProfesseur;
    classe?: IClasse;
    matiere?: IMatiere;
}

export class ProgrammationCours implements IProgrammationCours {
    constructor(
        public id?: number,
        public createdBy?: string,
        public createdDate?: Moment,
        public lastModifiedBy?: string,
        public lastModifiedDate?: Moment,
        public heureDebut?: string,
        public heureFin?: string,
        public intervalTemps?: number,
        public coefficient?: number,
        public noteBase?: number,
        public jour?: Jour,
        public groupe?: IGroupe,
        public cours?: ICours,
        public professeur?: IProfesseur,
        public classe?: IClasse,
        public matiere?: IMatiere
    ) {}
}
