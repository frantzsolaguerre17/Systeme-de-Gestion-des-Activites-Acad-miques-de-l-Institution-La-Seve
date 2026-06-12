import { Moment } from 'moment';
import {IClasse} from './classe.model';
import {IProfesseur} from './professeur.model';


export interface ICours {
    id?: number;
    createdBy?: string;
    createdDate?: Moment;
    lastModifiedBy?: string;
    lastModifiedDate?: Moment;
    code?: string;
    description?: string;
    classes?: IClasse[];
    professeurs?: IProfesseur[];
}

export class Cours implements ICours {
    constructor(
        public id?: number,
        public createdBy?: string,
        public createdDate?: Moment,
        public lastModifiedBy?: string,
        public lastModifiedDate?: Moment,
        public code?: string,
        public description?: string,
        public classes?: IClasse[],
        public professeurs?: IProfesseur[]
    ) {}
}
