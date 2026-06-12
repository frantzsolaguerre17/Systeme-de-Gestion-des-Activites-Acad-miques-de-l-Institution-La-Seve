export interface IData {
  data?: number[];
  label?: string;
}

export class Data implements IData {
  constructor(
    public data?: number[],
    public label?: string,
  ) {}
}
