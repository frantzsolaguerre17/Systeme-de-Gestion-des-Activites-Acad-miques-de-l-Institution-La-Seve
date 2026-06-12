import { Moment } from 'moment';

export interface IPermission {
    id?: number;
    createdBy?: string;
    createdDate?: Moment;
    lastModifiedBy?: string;
    lastModifiedDate?: Moment;
    superAdmin?: boolean;
    acceuil?: boolean;
    paiement?: boolean;
    inscription?: boolean;
    professeur?: boolean;
    utilisateur?: boolean;
    anneeAcademique?: boolean;
    parametre?: boolean;
    classe?: boolean;
    matiere?: boolean;
    note?: boolean;
    bulletin?: boolean;
    poste?: boolean;
    permission?: boolean;
    promotion?: boolean;
    cours?: boolean;
    horaire?: boolean;
    admin?: boolean;
    section?: boolean;
    devoir?: boolean;
}

export class Permission implements IPermission {
    constructor(
        public id?: number,
        public createdBy?: string,
        public createdDate?: Moment,
        public lastModifiedBy?: string,
        public lastModifiedDate?: Moment,
        public superAdmin?: boolean,
        public acceuil?: boolean,
        public paiement?: boolean,
        public inscription?: boolean,
        public professeur?: boolean,
        public utilisateur?: boolean,
        public anneeAcademique?: boolean,
        public parametre?: boolean,
        public classe?: boolean,
        public matiere?: boolean,
        public note?: boolean,
        public bulletin?: boolean,
        public poste?: boolean,
        public permission?: boolean,
        public promotion?: boolean,
        public cours?: boolean,
        public horaire?: boolean,
        public admin?: boolean,
        public section?: boolean,
        public devoir?: boolean
    ) {
        this.superAdmin = this.superAdmin || false;
        this.acceuil = this.acceuil || false;
        this.paiement = this.paiement || false;
        this.inscription = this.inscription || false;
        this.professeur = this.professeur || false;
        this.utilisateur = this.utilisateur || false;
        this.anneeAcademique = this.anneeAcademique || false;
        this.parametre = this.parametre || false;
        this.classe = this.classe || false;
        this.matiere = this.matiere || false;
        this.note = this.note || false;
        this.bulletin = this.bulletin || false;
        this.poste = this.poste || false;
        this.permission = this.permission || false;
        this.promotion = this.promotion || false;
        this.cours = this.cours || false;
        this.horaire = this.horaire || false;
        this.admin = this.admin || false;
        this.section = this.section || false;
        this.devoir = this.devoir || false;
    }
}
