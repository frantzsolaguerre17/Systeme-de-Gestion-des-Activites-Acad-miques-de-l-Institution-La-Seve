import { Moment } from 'moment';

export interface IDocumentEleve {
    id?: number;
    createdBy?: string;
    createdDate?: Moment;
    lastModifiedBy?: string;
    lastModifiedDate?: Moment;
    copieActeDeNaissanceContentType?: string;
    copieActeDeNaissance?: any;
    carnetScolaireContentType?: string;
    carnetScolaire?: any;
    photoIdentiteeContentType?: string;
    photoIdentitee?: any;
    eleveId?: number;
}

export class DocumentEleve implements IDocumentEleve {
    constructor(
        public id?: number,
        public createdBy?: string,
        public createdDate?: Moment,
        public lastModifiedBy?: string,
        public lastModifiedDate?: Moment,
        public copieActeDeNaissanceContentType?: string,
        public copieActeDeNaissance?: any,
        public carnetScolaireContentType?: string,
        public carnetScolaire?: any,
        public photoIdentiteeContentType?: string,
        public photoIdentitee?: any,
        public eleveId?: number
    ) {}
}
