import { Moment } from 'moment';
import {IAnneeAcademique} from './annee-academique.model';

export interface IPromotion {
    id?: number;
    createdBy?: string;
    createdDate?: Moment;
    lastModifiedBy?: string;
    lastModifiedDate?: Moment;
    decription?: string;
    anneeAcademiqueDebut?: IAnneeAcademique;
    anneeAcademiqueFin?: IAnneeAcademique;
}

export class Promotion implements IPromotion {
    constructor(
        public id?: number,
        public createdBy?: string,
        public createdDate?: Moment,
        public lastModifiedBy?: string,
        public lastModifiedDate?: Moment,
        public decription?: string,
        public anneeAcademiqueDebut?: IAnneeAcademique,
        public anneeAcademiqueFin?: IAnneeAcademique
    ) {}
}
