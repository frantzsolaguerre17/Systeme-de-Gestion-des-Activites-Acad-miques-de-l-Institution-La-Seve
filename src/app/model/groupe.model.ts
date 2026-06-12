import { Moment } from 'moment';
import {IAnneeAcademique} from './annee-academique.model';
import {IClasse} from './classe.model';

export interface IGroupe {
    id?: number;
    createdBy?: string;
    createdDate?: Moment;
    lastModifiedBy?: string;
    lastModifiedDate?: Moment;
    description?: string;
    anneeAcademique?: IAnneeAcademique;
    classe?: IClasse;
}

export class Groupe implements IGroupe {
    constructor(
        public id?: number,
        public createdBy?: string,
        public createdDate?: Moment,
        public lastModifiedBy?: string,
        public lastModifiedDate?: Moment,
        public description?: string,
        public anneeAcademique?: IAnneeAcademique,
        public classe?: IClasse
    ) {}
}
