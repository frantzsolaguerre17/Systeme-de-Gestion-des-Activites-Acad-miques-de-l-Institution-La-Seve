import { Injectable } from '@angular/core';
import {HttpClient, HttpResponse} from '@angular/common/http';
import {API_URL} from '../../../../constant';
import {Observable} from 'rxjs';
import {map} from 'rxjs/operators';
import * as moment from 'moment';
import {IGroupe} from '../../../../model/groupe.model';

type EntityResponseType = HttpResponse<IGroupe>;
type EntityArrayResponseType = HttpResponse<IGroupe[]>;

@Injectable({
  providedIn: 'root'
})

export class ProgrammationHoraireService {

  public resourceUrl = API_URL + 'api/groupes';

  constructor(protected http: HttpClient) {}

  create(groupe: IGroupe): Observable<EntityResponseType> {
    const copy = this.convertDateFromClient(groupe);
    return this.http
      .post<IGroupe>(this.resourceUrl, copy, { observe: 'response' })
      .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
  }

  update(groupe: IGroupe): Observable<EntityResponseType> {
    const copy = this.convertDateFromClient(groupe);
    return this.http
      .put<IGroupe>(this.resourceUrl, copy, { observe: 'response' })
      .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
  }

  find(id: number): Observable<EntityResponseType> {
    return this.http
      .get<IGroupe>(`${this.resourceUrl}/${id}`, { observe: 'response' })
      .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
  }

  query(req?: any): Observable<EntityArrayResponseType> {
   // const options = createRequestOption(req);
    return this.http
      .get<IGroupe[]>(this.resourceUrl, {observe: 'response' })
      .pipe(map((res: EntityArrayResponseType) => this.convertDateArrayFromServer(res)));
  }

  delete(id: number): Observable<HttpResponse<any>> {
    return this.http.delete<any>(`${this.resourceUrl}/${id}`, { observe: 'response' });
  }


  getAllByParam(anneeAcademique, classe): Observable<EntityArrayResponseType> {
    return this.http
      .get<IGroupe[]>(this.resourceUrl + '/params?anneeAcademiques=' + anneeAcademique
        + '&classes=' + classe, { observe: 'response' })
      .pipe(map((res: EntityArrayResponseType) => this.convertDateArrayFromServer(res)));
  }

  protected convertDateFromClient(groupe: IGroupe): IGroupe {
    const copy: IGroupe = Object.assign({}, groupe, {
      createdDate: groupe.createdDate != null && groupe.createdDate.isValid() ? groupe.createdDate.toJSON() : null,
      lastModifiedDate: groupe.lastModifiedDate != null && groupe.lastModifiedDate.isValid() ? groupe.lastModifiedDate.toJSON() : null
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
      res.body.forEach((groupe: IGroupe) => {
        groupe.createdDate = groupe.createdDate != null ? moment(groupe.createdDate) : null;
        groupe.lastModifiedDate = groupe.lastModifiedDate != null ? moment(groupe.lastModifiedDate) : null;
      });
    }
    return res;
  }
}
