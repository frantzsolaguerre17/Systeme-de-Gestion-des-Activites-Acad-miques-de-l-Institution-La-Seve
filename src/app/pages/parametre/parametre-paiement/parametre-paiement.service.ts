import { Injectable } from '@angular/core';
import {HttpClient, HttpResponse} from '@angular/common/http';
import {IParametrePaiement} from '../../../model/parametre-paiement.model';
import {API_URL} from '../../../constant';
import {Observable} from 'rxjs';
import {map} from 'rxjs/operators';
import * as moment from 'moment';

type EntityResponseType = HttpResponse<IParametrePaiement>;
type EntityArrayResponseType = HttpResponse<IParametrePaiement[]>;

@Injectable({
  providedIn: 'root'
})
export class ParametrePaiementService {

  public resourceUrl = API_URL + 'api/parametre-paiements';

  constructor(protected http: HttpClient) { }


  create(parametrePaiement: IParametrePaiement): Observable<EntityResponseType> {
    const copy = this.convertDateFromClient(parametrePaiement);
    return this.http
      .post<IParametrePaiement>(this.resourceUrl, copy, { observe: 'response' })
      .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
  }

  update(parametrePaiement: IParametrePaiement): Observable<EntityResponseType> {
    const copy = this.convertDateFromClient(parametrePaiement);
    return this.http
      .put<IParametrePaiement>(this.resourceUrl, copy, { observe: 'response' })
      .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
  }

  find(id: number): Observable<EntityResponseType> {
    return this.http
      .get<IParametrePaiement>(`${this.resourceUrl}/${id}`, { observe: 'response' })
      .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
  }

  query(req?: any): Observable<EntityArrayResponseType> {
    // const options = createRequestOption(req);
    return this.http
      .get<IParametrePaiement[]>(this.resourceUrl, {observe: 'response' })
      .pipe(map((res: EntityArrayResponseType) => this.convertDateArrayFromServer(res)));
  }

  delete(id: number): Observable<HttpResponse<any>> {
    return this.http.delete<any>(`${this.resourceUrl}/${id}`, { observe: 'response' });
  }


  // Count ParametrePaiement
  getParametrePaiementCount(): Observable<HttpResponse<number>>{
    return this.http.get<number>(`${this.resourceUrl}/count`, {observe: 'response'});
  }

  protected convertDateFromClient(parametrePaiement: IParametrePaiement): IParametrePaiement {
    const copy: IParametrePaiement = Object.assign({}, parametrePaiement, {
      createdDate:
        parametrePaiement.createdDate != null && parametrePaiement.createdDate.isValid()
          ? parametrePaiement.createdDate.toJSON()
          : null,
      lastModifiedDate:
        parametrePaiement.lastModifiedDate != null && parametrePaiement.lastModifiedDate.isValid()
          ? parametrePaiement.lastModifiedDate.toJSON()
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
      res.body.forEach((parametrePaiement: IParametrePaiement) => {
        parametrePaiement.createdDate = parametrePaiement.createdDate != null ? moment(parametrePaiement.createdDate) : null;
        parametrePaiement.lastModifiedDate =
          parametrePaiement.lastModifiedDate != null ? moment(parametrePaiement.lastModifiedDate) : null;
      });
    }
    return res;
  }
}
