import { Injectable } from '@angular/core';
import {HttpClient, HttpResponse} from '@angular/common/http';
import {IPoste} from '../../../model/poste.model';
import {API_URL} from '../../../constant';
import {Observable} from 'rxjs';
import * as moment from 'moment';
import {map} from 'rxjs/operators';

type EntityResponseType = HttpResponse<IPoste>;
type EntityArrayResponseType = HttpResponse<IPoste[]>;
@Injectable({
  providedIn: 'root'
})
export class PosteService {

  public resourceUrl = API_URL + 'api/postes';

  constructor(protected http: HttpClient) {}


  create(poste: IPoste): Observable<EntityResponseType> {
    const copy = this.convertDateFromClient(poste);
    return this.http
      .post<IPoste>(this.resourceUrl, copy, { observe: 'response' })
      .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
  }



  update(poste: IPoste): Observable<EntityResponseType> {
    const copy = this.convertDateFromClient(poste);
    return this.http
      .put<IPoste>(this.resourceUrl, copy, { observe: 'response' })
      .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
  }



  find(id): Observable<EntityResponseType> {
    return this.http
      .get<IPoste>(`${this.resourceUrl}/${id}`, { observe: 'response' })
      .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
  }



  query(): Observable<EntityArrayResponseType> {
    return this.http
      .get<IPoste[]>(this.resourceUrl, {observe: 'response' })
      .pipe(map((res: EntityArrayResponseType) => this.convertDateArrayFromServer(res)));
  }



  findByParams(nom, description): Observable<EntityArrayResponseType> {
    return this.http
      .get<IPoste[]>(this.resourceUrl + '/params?' +
        'nom=' + nom +
        '&description=' + description, {  observe: 'response' })
      .pipe(map((res: EntityArrayResponseType) => this.convertDateArrayFromServer(res)));
  }



  delete(id: number): Observable<HttpResponse<any>> {
    return this.http.delete<any>(`${this.resourceUrl}/${id}`, { observe: 'response' });
  }





  protected convertDateFromClient(poste: IPoste): IPoste {
    const copy: IPoste = Object.assign({}, poste, {
      createdDate: poste.createdDate != null && poste.createdDate.isValid() ? poste.createdDate.toJSON() : null,
      lastModifiedDate: poste.lastModifiedDate != null && poste.lastModifiedDate.isValid() ? poste.lastModifiedDate.toJSON() : null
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
      res.body.forEach((poste: IPoste) => {
        poste.createdDate = poste.createdDate != null ? moment(poste.createdDate) : null;
        poste.lastModifiedDate = poste.lastModifiedDate != null ? moment(poste.lastModifiedDate) : null;
      });
    }
    return res;
  }
}
