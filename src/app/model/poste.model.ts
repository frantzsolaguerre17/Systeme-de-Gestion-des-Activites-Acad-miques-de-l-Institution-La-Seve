import { Moment } from 'moment';
import {IPermission} from './permission.model';

export interface IPoste {
    id?: number;
    createdBy?: string;
    createdDate?: Moment;
    lastModifiedBy?: string;
    lastModifiedDate?: Moment;
    nom?: string;
    description?: string;
    permission?: IPermission;
}

export class Poste implements IPoste {
    constructor(
        public id?: number,
        public createdBy?: string,
        public createdDate?: Moment,
        public lastModifiedBy?: string,
        public lastModifiedDate?: Moment,
        public nom?: string,
        public description?: string,
        public permission?: IPermission
    ) {}
}
