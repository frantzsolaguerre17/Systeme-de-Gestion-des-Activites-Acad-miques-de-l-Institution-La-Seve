import { Injectable } from '@angular/core';
import {HttpClient, HttpResponse} from '@angular/common/http';
import {IEleve} from '../../model/eleve.model';
import {API_URL, DATE_FORMAT} from '../../constant';
import {Observable} from 'rxjs';
import {map} from 'rxjs/operators';
import * as moment from 'moment';

type EntityResponseType = HttpResponse<IEleve>;
type EntityArrayResponseType = HttpResponse<IEleve[]>;

@Injectable({
  providedIn: 'root'
})
export class EleveService {

  public resourceUrl = API_URL + 'api/eleves';

  constructor(protected http: HttpClient) {}

  create(eleve: IEleve): Observable<EntityResponseType> {
    const copy = this.convertDateFromClient(eleve);
    return this.http
      .post<IEleve>(this.resourceUrl, copy, { observe: 'response' })
      .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
  }



  update(eleve: IEleve): Observable<EntityResponseType> {
    const copy = this.convertDateFromClient(eleve);
    return this.http
      .put<IEleve>(this.resourceUrl, copy, { observe: 'response' })
      .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
  }



  find(id: number): Observable<EntityResponseType> {
    return this.http
      .get<IEleve>(`${this.resourceUrl}/${id}`, { observe: 'response' })
      .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
  }



  query(req?: any): Observable<EntityArrayResponseType> {
   // const options = createRequestOption(req);
    return this.http
      .get<IEleve[]>(this.resourceUrl, {observe: 'response' })
      .pipe(map((res: EntityArrayResponseType) => this.convertDateArrayFromServer(res)));
  }



  delete(id: number): Observable<HttpResponse<any>> {
    return this.http.delete<any>(`${this.resourceUrl}/${id}`, { observe: 'response' });
  }



  getPhotoIdentiteEleve(id: number): Observable<HttpResponse<any>> {
    return this.http
      .get<any>(API_URL + 'api/document-eleve/photo_identite?eleveid=' + id, { observe: 'response' });
  }




  protected convertDateFromClient(eleve: IEleve): IEleve {
    const copy: IEleve = Object.assign({}, eleve, {
      createdDate: eleve.createdDate != null && eleve.createdDate.isValid() ? eleve.createdDate.toJSON() : null,
      lastModifiedDate: eleve.lastModifiedDate != null && eleve.lastModifiedDate.isValid() ? eleve.lastModifiedDate.toJSON() : null,
      dateNaissance: eleve.dateNaissance != null && eleve.dateNaissance.isValid() ? eleve.dateNaissance.format(DATE_FORMAT) : null
    });
    return copy;
  }




  protected convertDateFromServer(res: EntityResponseType): EntityResponseType {
    if (res.body) {
      res.body.createdDate = res.body.createdDate != null ? moment(res.body.createdDate) : null;
      res.body.lastModifiedDate = res.body.lastModifiedDate != null ? moment(res.body.lastModifiedDate) : null;
      res.body.dateNaissance = res.body.dateNaissance != null ? moment(res.body.dateNaissance) : null;
    }
    return res;
  }




  protected convertDateArrayFromServer(res: EntityArrayResponseType): EntityArrayResponseType {
    if (res.body) {
      res.body.forEach((eleve: IEleve) => {
        eleve.createdDate = eleve.createdDate != null ? moment(eleve.createdDate) : null;
        eleve.lastModifiedDate = eleve.lastModifiedDate != null ? moment(eleve.lastModifiedDate) : null;
        eleve.dateNaissance = eleve.dateNaissance != null ? moment(eleve.dateNaissance) : null;
      });
    }
    return res;
  }}
