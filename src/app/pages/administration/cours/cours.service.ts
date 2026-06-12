import { Injectable } from '@angular/core';
import {HttpClient, HttpResponse} from '@angular/common/http';
import {ICours} from '../../../model/cours.model';
import {API_URL} from '../../../constant';
import {Observable} from 'rxjs';
import {map} from 'rxjs/operators';
import * as moment from 'moment';
type EntityResponseType = HttpResponse<ICours>;
type EntityArrayResponseType = HttpResponse<ICours[]>;

@Injectable({
  providedIn: 'root'
})
export class CoursService {

  public resourceUrl = API_URL + 'api/cours';


  constructor(protected http: HttpClient) {}


  create(cours: ICours): Observable<EntityResponseType> {
    console.log('COURS A', cours);
    const copy = this.convertDateFromClient(cours);
    return this.http
      .post<ICours>(this.resourceUrl, copy, { observe: 'response' })
      .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
  }


  update(cours: ICours): Observable<EntityResponseType> {
    const copy = this.convertDateFromClient(cours);
    return this.http
      .put<ICours>(this.resourceUrl, copy, { observe: 'response' })
      .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
  }



  find(id): Observable<EntityResponseType> {
    return this.http
      .get<ICours>(`${this.resourceUrl}/${id}`, { observe: 'response' })
      .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
  }



  query(req?: any): Observable<EntityArrayResponseType> {
   // const options = createRequestOption(req);
    return this.http
      .get<ICours[]>(this.resourceUrl, {observe: 'response' })
      .pipe(map((res: EntityArrayResponseType) => this.convertDateArrayFromServer(res)));
  }



  getAllByParams(code, description): Observable<EntityArrayResponseType> {
    return this.http
      .get<ICours[]>(this.resourceUrl + '/params/?code=' + code
        + '&description=' + description, { observe: 'response' })
      .pipe(map((res: EntityArrayResponseType) => this.convertDateArrayFromServer(res)));
  }



  getAllByClasse(classeId: number): Observable<EntityArrayResponseType> {
    return this.http
      .get<ICours[]>(this.resourceUrl + '/by-classe?classeId=' + classeId, { observe: 'response' })
      .pipe(map((res: EntityArrayResponseType) => this.convertDateArrayFromServer(res)));
  }




  delete(id: number): Observable<HttpResponse<any>> {
    return this.http.delete<any>(`${this.resourceUrl}/${id}`, { observe: 'response' });
  }



  protected convertDateFromClient(cours: ICours): ICours {
    const copy: ICours = Object.assign({}, cours, {
      createdDate: cours.createdDate != null && cours.createdDate.isValid() ? cours.createdDate.toJSON() : null,
      lastModifiedDate: cours.lastModifiedDate != null && cours.lastModifiedDate.isValid() ? cours.lastModifiedDate.toJSON() : null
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
      res.body.forEach((cours: ICours) => {
        cours.createdDate = cours.createdDate != null ? moment(cours.createdDate) : null;
        cours.lastModifiedDate = cours.lastModifiedDate != null ? moment(cours.lastModifiedDate) : null;
      });
    }
    return res;
  }

}
