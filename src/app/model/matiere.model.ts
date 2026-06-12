import { Moment } from 'moment';
import {IProfesseur} from './professeur.model';
import {IClasse} from "./classe.model";

export interface IMatiere {
    id?: number;
    createdBy?: string;
    createdDate?: Moment;
    lastModifiedBy?: string;
    lastModifiedDate?: Moment;
    code?: string;
    nom?: string;
    maximum?: number;
    classe?: IClasse;
    professeurs?: IProfesseur[];
}

export class Matiere implements IMatiere {
    constructor(
        public id?: number,
        public createdBy?: string,
        public createdDate?: Moment,
        public lastModifiedBy?: string,
        public lastModifiedDate?: Moment,
        public code?: string,
        public nom?: string,
        public maximum?: number,
        public classe?: IClasse,
        public professeurs?: IProfesseur[]
    ) {}
}
