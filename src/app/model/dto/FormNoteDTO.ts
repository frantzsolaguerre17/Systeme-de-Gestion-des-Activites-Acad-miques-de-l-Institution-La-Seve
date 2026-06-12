import {IProgrammationCours} from '../programmation-cours.model';
import {IEleveParAnneeAcademique} from '../eleve-par-annee-academique.model';

export interface IFormNoteDTO {
  eleveParAnneeAcademique?: IEleveParAnneeAcademique;
  programmationCours?: IProgrammationCours[];
}

export class FormNoteDTO implements IFormNoteDTO {
  constructor(
    public eleveParAnneeAcademique?: IEleveParAnneeAcademique,
    public programmationCours?: IProgrammationCours[]
  ) {}
}
