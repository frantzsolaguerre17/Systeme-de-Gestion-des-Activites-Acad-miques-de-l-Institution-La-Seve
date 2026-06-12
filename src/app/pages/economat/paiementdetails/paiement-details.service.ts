import { Injectable } from '@angular/core';
import {HttpClient, HttpResponse} from '@angular/common/http';
import {IPaiementDetails} from '../../../model/paiement-details.model';
import {API_URL} from '../../../constant';
import {Observable} from 'rxjs';
import {map} from 'rxjs/operators';
import * as moment from 'moment';

type EntityResponseType = HttpResponse<IPaiementDetails>;
type EntityArrayResponseType = HttpResponse<IPaiementDetails[]>;

@Injectable({
  providedIn: 'root'
})

export class PaiementDetailsService {

  public resourceUrl = API_URL + 'api/paiement-details';

  constructor(protected http: HttpClient) {}

  create(paiementDetails: IPaiementDetails): Observable<EntityResponseType> {
    const copy = this.convertDateFromClient(paiementDetails);
    return this.http
      .post<IPaiementDetails>(this.resourceUrl + '/savePaiement', copy, { observe: 'response' })
      .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
  }

  update(paiementDetails: IPaiementDetails): Observable<EntityResponseType> {
    const copy = this.convertDateFromClient(paiementDetails);
    return this.http
      .put<IPaiementDetails>(this.resourceUrl, copy, { observe: 'response' })
      .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
  }

  find(id: number): Observable<EntityResponseType> {
    return this.http
      .get<IPaiementDetails>(`${this.resourceUrl}/${id}`, { observe: 'response' })
      .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
  }

  query(req?: any): Observable<EntityArrayResponseType> {
   // const options = createRequestOption(req);
    return this.http
      .get<IPaiementDetails[]>(this.resourceUrl, { observe: 'response' })
      .pipe(map((res: EntityArrayResponseType) => this.convertDateArrayFromServer(res)));
  }

  delete(id: number): Observable<HttpResponse<any>> {
    return this.http.delete<any>(`${this.resourceUrl}/${id}`, { observe: 'response' });
  }


  getAllByPaiement(id): Observable<EntityArrayResponseType> {
    return this.http
      .get<IPaiementDetails[]>(this.resourceUrl
        + '/retrieve-by-paiement?id=' + id, { observe: 'response' })
      .pipe(map((res: EntityArrayResponseType) => this.convertDateArrayFromServer(res)));
  }


  protected convertDateFromClient(paiementDetails: IPaiementDetails): IPaiementDetails {
    const copy: IPaiementDetails = Object.assign({}, paiementDetails, {
      createdDate:
        paiementDetails.createdDate != null && paiementDetails.createdDate.isValid() ? paiementDetails.createdDate.toJSON() : null,
      lastModifiedDate:
        paiementDetails.lastModifiedDate != null && paiementDetails.lastModifiedDate.isValid()
          ? paiementDetails.lastModifiedDate.toJSON()
          : null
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
      res.body.forEach((paiementDetails: IPaiementDetails) => {
        paiementDetails.createdDate = paiementDetails.createdDate != null ? moment(paiementDetails.createdDate) : null;
        paiementDetails.lastModifiedDate =
          paiementDetails.lastModifiedDate != null ? moment(paiementDetails.lastModifiedDate) : null;
      });
    }
    return res;
  }
}
