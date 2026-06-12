import { Moment } from 'moment';
import {IUser} from './user.model';
import {IPoste} from './poste.model';

export const enum Sexe {
    MASCULIN = 'MASCULIN',
    FEMININ = 'FEMININ'
}

export const enum UserAccountType {
    ADMINISTRATION = 'ADMINISTRATION',
    SECRETAIRE = 'SECRETAIRE',
    ECONOME = 'ECONOME',
    ELEVE = 'ELEVE',
    PROFESSEUR = 'PROFESSEUR'
}

export interface IUserAccount {
    id?: number;
    createdBy?: string;
    createdDate?: Moment;
    lastModifiedBy?: string;
    lastModifiedDate?: Moment;
    code?: string;
    nom?: string;
    prenom?: string;
    sexe?: Sexe;
    tlf?: string;
    email?: string;
    adresse?: string;
    typeCompte?: UserAccountType;
    user?: IUser;
    poste?: IPoste;
}

export class UserAccount implements IUserAccount {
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
        public tlf?: string,
        public email?: string,
        public adresse?: string,
        public typeCompte?: UserAccountType,
        public user?: IUser,
        public poste?: IPoste
    ) {}
}
