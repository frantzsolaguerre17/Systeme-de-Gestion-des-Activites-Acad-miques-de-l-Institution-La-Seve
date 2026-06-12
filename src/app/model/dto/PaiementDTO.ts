import {IPaiement} from '../paiement.model';
import {IPaiementDetails} from '../paiement-details.model';

export interface IPaiementDTO {
  paiement?: IPaiement;
  paiementDetail?: IPaiementDetails;
}

export class PaiementDTO implements IPaiementDTO {
  constructor(
    public paiement?: IPaiement,
    public paiementDetail?: IPaiementDetails
  ) {}
}
