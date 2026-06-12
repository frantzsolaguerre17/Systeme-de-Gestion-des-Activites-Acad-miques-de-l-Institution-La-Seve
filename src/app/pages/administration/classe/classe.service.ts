import { Injectable } from '@angular/core';
import {HttpClient, HttpResponse} from '@angular/common/http';
import {IClasse} from '../../../model/classe.model';
import {API_URL} from '../../../constant';
import {Observable} from 'rxjs';
import {map} from 'rxjs/operators';
import * as moment from 'moment';

type EntityResponseType = HttpResponse<IClasse>;
type EntityArrayResponseType = HttpResponse<IClasse[]>;

@Injectable({
  providedIn: 'root'
})
export class ClasseService {
  public resourceUrl = API_URL + 'api/classes';

  constructor(protected http: HttpClient) { }


  create(classe: IClasse): Observable<EntityResponseType> {
    const copy = this.convertDateFromClient(classe);
    return this.http.post<IClasse>(this.resourceUrl, copy, { observe: 'response' })
      .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
  }


  update(classe: IClasse): Observable<EntityResponseType> {
    const copy = this.convertDateFromClient(classe);
    return this.http.put<IClasse>(this.resourceUrl, copy, { observe: 'response' })
      .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
  }



  find(id: number): Observable<EntityResponseType> {
    return this.http
      .get<IClasse>(`${this.resourceUrl}/${id}`, { observe: 'response' })
      .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
  }



  query(): Observable<EntityArrayResponseType> {
    // const options = createRequestOption(req);
    return this.http.get<IClasse[]>(this.resourceUrl, { observe: 'response' })
      .pipe(map((res: EntityArrayResponseType) => this.convertDateArrayFromServer(res)));
  }



  delete(id: number): Observable<HttpResponse<any>> {
    return this.http.delete<any>(`${this.resourceUrl}/${id}`, { observe: 'response' });
  }



  getClasseCount(): Observable<HttpResponse<number>> {
     return this.http.get<number> (`${this.resourceUrl}/count`, {observe: 'response'});

  }



  getAllByParam(code, nom): Observable<EntityArrayResponseType> {
    return this.http
      .get<IClasse[]>(this.resourceUrl + '/param?code=' + code + '&nom=' + nom, { observe: 'response' })
      .pipe(map((res: EntityArrayResponseType) => this.convertDateArrayFromServer(res)));
  }



  protected convertDateFromClient(classe: IClasse): IClasse {
    const copy: IClasse = Object.assign({}, classe, {
      createdDate: classe.createdDate != null && classe.createdDate.isValid() ? classe.createdDate.toJSON() : null,
      lastModifiedDate: classe.lastModifiedDate != null && classe.lastModifiedDate.isValid() ? classe.lastModifiedDate.toJSON() : null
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
      res.body.forEach((classe: IClasse) => {
        classe.createdDate = classe.createdDate != null ? moment(classe.createdDate) : null;
        classe.lastModifiedDate = classe.lastModifiedDate != null ? moment(classe.lastModifiedDate) : null;
      });
    }
    return res;
  }
}
