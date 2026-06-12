import { Moment } from 'moment';
import {ICours} from './cours.model';
import {ISection} from './section.model';

export interface IClasse {
    id?: number;
    createdBy?: string;
    createdDate?: Moment;
    lastModifiedBy?: string;
    lastModifiedDate?: Moment;
    code?: string;
    nom?: string;
    section?: ISection;
    cours?: ICours[];
}

export class Classe implements IClasse {
    constructor(
        public id?: number,
        public createdBy?: string,
        public createdDate?: Moment,
        public lastModifiedBy?: string,
        public lastModifiedDate?: Moment,
        public code?: string,
        public nom?: string,
        public section?: ISection,
        public cours?: ICours[]
    ) {}
}


