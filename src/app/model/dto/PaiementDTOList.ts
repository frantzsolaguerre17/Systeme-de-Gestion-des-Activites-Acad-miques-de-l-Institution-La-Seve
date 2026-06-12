import { Moment } from 'moment';
import {StatutPaiement} from '../paiement.model';
export interface IPaiementDTOList {
  id?: number;
  createdBy?: string;
  createdDate?: Moment;
  lastModifiedBy?: string;
  lastModifiedDate?: Moment;
  nomEeleve?: string;
  prenomEleve?: string;
  anneeAcademique?: string;
  nomClasse?: string;
  balance?: number;
  balanceTotal?: number;
  aVerser?: number;
  montantAverserAnnuel?: number;
  versement?: number;
  versementTotal?: number;
  versement1?: number;
  montantAVerser?:number;
  versement2?: number;
  versement3?: number;
  versementEnCours?: number;
  statutPaiement?: StatutPaiement;
  parametrePaiement?: string;
  isShow?: boolean;
}

export class PaiementDTOList implements IPaiementDTOList {
  constructor(
    public id?: number,
    public createdBy?: string,
    public createdDate?: Moment,
    public lastModifiedBy?: string,
    public lastModifiedDate?: Moment,
    public nomEleve?: string,
    public prenomEleve?: string,
    public anneeAcademique?: string,
    public nomClasse?: string,
    public balance?: number,
    public balanceTotal?: number,
    public aVerser?: number,
    public montantAverserAnnuel?: number,
    public versement?: number,
    public versementTotal?: number,
    public versement1?: number,
    public versement2?: number,
    public versement3?: number,
    public versementEnCours?: number,
    public statutPaiement?: StatutPaiement,
    public parametrePaiement?: string,
    public isShow?: boolean
  ) {
    isShow = false;
  }
}
