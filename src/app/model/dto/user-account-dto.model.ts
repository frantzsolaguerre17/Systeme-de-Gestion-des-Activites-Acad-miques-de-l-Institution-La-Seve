import {IPoste} from '../poste.model';

export interface IUserAccDTO {
  code?: string;
  nom?: string;
  prenom?: string;
  poste?: IPoste;
}

export class UserAccountDTO implements IUserAccDTO {
  constructor(
    public code?: string,
    public nom?: string,
    public prenom?: string,
    public poste?: IPoste
  ) {}
}
