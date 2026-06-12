import { Injectable } from '@angular/core';
import {HttpClient, HttpResponse} from '@angular/common/http';
import {IPaiement} from '../../model/paiement.model';
import {API_URL} from '../../constant';
import {Observable} from 'rxjs';
import * as moment from 'moment';
import {map} from 'rxjs/operators';
import {IPaiementDTOList} from '../../model/dto/PaiementDTOList';

type EntityResponseType = HttpResponse<IPaiement>;
type EntityArrayResponseType = HttpResponse<IPaiement[]>;
type EntityArrayDTOResponseType = HttpResponse<IPaiementDTOList[]>;

@Injectable({
  providedIn: 'root'
})
export class PaiementService {
  public resourceUrl = API_URL + 'api/paiements';
  public resourceUrl1 = API_URL + 'api/paiement-details';

  constructor(protected http: HttpClient) {}


  create(idEleve, montant): Observable<EntityResponseType> {
   // const copy = this.convertDateFromClient(paiement);
    return this.http
      .post<IPaiement>(this.resourceUrl1 + '/savepaiement?idEleve=' + idEleve + '&montant=' +  montant,null, { observe: 'response' });
  }


  update(paiement: IPaiement): Observable<EntityResponseType> {
    const copy = this.convertDateFromClient(paiement);
    return this.http
      .put<IPaiement>(this.resourceUrl, copy, { observe: 'response' })
      .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
  }

  find(id: number): Observable<EntityResponseType> {
    return this.http
      .get<IPaiement>(`${this.resourceUrl}/${id}`, { observe: 'response' })
      .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
  }
 
  query(req?: any): Observable<EntityArrayResponseType> {
   // const options = createRequestOption(req);
    return this.http
      .get<IPaiement[]>(this.resourceUrl, {observe: 'response' })
      .pipe(map((res: EntityArrayResponseType) => this.convertDateArrayFromServer(res)));
  }

  delete(id: number): Observable<HttpResponse<any>> {
    return this.http.delete<any>(`${this.resourceUrl}/${id}`, { observe: 'response' });
  }


  getAllByCodeEleve(code: string): Observable<EntityArrayResponseType> {
    return this.http
      .get<IPaiement[]>(this.resourceUrl + '/non-acquiter-by-code-eleve?code=' + code, {observe: 'response'})
      .pipe(map((res: EntityArrayResponseType) => this.convertDateArrayFromServer(res)));
  }


  getAllByParam(anneeAcademiques, code, classes, modalites, status): Observable<EntityArrayDTOResponseType> {
    return this.http
      .get<IPaiementDTOList[]>(this.resourceUrl + '/params?anneeAcademiques=' + anneeAcademiques
        + '&code=' + code
        + '&classes=' + classes
        + '&modalites=' + modalites
        + '&status=' + status
        , {observe: 'response'})
      .pipe(map((res: EntityArrayDTOResponseType) => this.convertDateArrayFromServerDTO(res)));
  }


  protected convertDateFromClient(paiement: IPaiement): IPaiement {
    const copy: IPaiement = Object.assign({}, paiement, {
      createdDate: paiement.createdDate != null && paiement.createdDate.isValid() ? paiement.createdDate.toJSON() : null,
      lastModifiedDate:
        paiement.lastModifiedDate != null && paiement.lastModifiedDate.isValid() ? paiement.lastModifiedDate.toJSON() : null
    });
    return copy;
  }

  protected convertDateFromServer(res: EntityResponseType): EntityResponseType {
    if (res.body) {
      res.body.createdDate = res.body.createdDate != null ? moment(res.body.createdDate) : null;
      res.body.lastModifiedDate = res.body.lastModifiedDate != null ? moment(res.body.lastModifiedDate) : null;
    }
    return res;
  }

  protected convertDateArrayFromServer(res: EntityArrayResponseType): EntityArrayResponseType {
    if (res.body) {
      res.body.forEach((paiement: IPaiement) => {
        paiement.createdDate = paiement.createdDate != null ? moment(paiement.createdDate) : null;
        paiement.lastModifiedDate = paiement.lastModifiedDate != null ? moment(paiement.lastModifiedDate) : null;
      });
    }
    return res;
  }


  protected convertDateArrayFromServerDTO(res: EntityArrayDTOResponseType): EntityArrayDTOResponseType {
    if (res.body) {
      res.body.forEach((paiement: IPaiementDTOList) => {
        paiement.createdDate = paiement.createdDate != null ? moment(paiement.createdDate) : null;
        paiement.lastModifiedDate = paiement.lastModifiedDate != null ? moment(paiement.lastModifiedDate) : null;
      });
    }
    return res;
  }
}
