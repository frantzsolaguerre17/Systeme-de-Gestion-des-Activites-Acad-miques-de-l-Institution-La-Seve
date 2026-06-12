import {IUserAccount} from '../user-account.model';

export interface ICompteDTO {
  info?: string;
  data?: string;
  userAccount?: IUserAccount;
}

export class CompteDTO implements ICompteDTO {
  constructor(
    public info?: string,
    public data?: string,
    public userAccount?: IUserAccount) {}
}
