export interface IDataDTO {
  anneeAcademique?: string;
  qunatiteFille?: number;
  quantiteGarcon?: number;
  quantiteTotal?: number;
}

export class DataDTO implements IDataDTO {
  constructor(
    public anneeAcademique?: string,
    public qunatiteFille?: number,
    public quantiteGarcon?: number,
    public quantiteTotal?: number
  ) {}
}

