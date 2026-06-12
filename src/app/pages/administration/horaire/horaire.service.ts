import { Injectable } from '@angular/core';
import {HttpClient, HttpResponse} from '@angular/common/http';
import {API_URL} from '../../../constant';
import {Observable} from 'rxjs';
import {map} from 'rxjs/operators';
import * as moment from 'moment';
import {IProgrammationCours} from '../../../model/programmation-cours.model';

type EntityResponseType = HttpResponse<IProgrammationCours>;
type EntityArrayResponseType = HttpResponse<IProgrammationCours[]>;

@Injectable({
  providedIn: 'root'
})
export class HoraireService {

  public resourceUrl = API_URL + 'api/programmation-cours';

  constructor(protected http: HttpClient) {}

  create(programmationCours: IProgrammationCours): Observable<EntityResponseType> {
    const copy = this.convertDateFromClient(programmationCours);
    return this.http
      .post<IProgrammationCours>(this.resourceUrl, copy, { observe: 'response' })
      .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
  }

  update(programmationCours: IProgrammationCours): Observable<EntityResponseType> {
    const copy = this.convertDateFromClient(programmationCours);
    return this.http
      .put<IProgrammationCours>(this.resourceUrl, copy, { observe: 'response' })
      .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
  }

  find(id: number): Observable<EntityResponseType> {
    return this.http
      .get<IProgrammationCours>(`${this.resourceUrl}/${id}`, { observe: 'response' })
      .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
  }

  query(req?: any): Observable<EntityArrayResponseType> {
   // const options = createRequestOption(req);
    return this.http
      .get<IProgrammationCours[]>(this.resourceUrl, { observe: 'response' })
      .pipe(map((res: EntityArrayResponseType) => this.convertDateArrayFromServer(res)));
  }

  delete(id: number): Observable<HttpResponse<any>> {
    return this.http.delete<any>(`${this.resourceUrl}/${id}`, { observe: 'response' });
  }


  getAllByGroupeId(id: number): Observable<EntityArrayResponseType> {
    return this.http
      .get<IProgrammationCours[]>(`${this.resourceUrl}/groupe/${id}`, {  observe: 'response' })
      .pipe(map((res: EntityArrayResponseType) => this.convertDateArrayFromServer(res)));
  }

  getAllByAnneeAndClasse(anneeId: number, classeId: number): Observable<EntityArrayResponseType> {
    return this.http
      .get<IProgrammationCours[]>(this.resourceUrl + '/annee_and_classe?annee=' + anneeId + '&classe=' + classeId,
        { observe: 'response' })
      .pipe(map((res: EntityArrayResponseType) => this.convertDateArrayFromServer(res)));
  }


  protected convertDateFromClient(programmationCours: IProgrammationCours): IProgrammationCours {
    const copy: IProgrammationCours = Object.assign({}, programmationCours, {
      createdDate:
        programmationCours.createdDate != null && programmationCours.createdDate.isValid()
          ? programmationCours.createdDate.toJSON()
          : null,
      lastModifiedDate:
        programmationCours.lastModifiedDate != null && programmationCours.lastModifiedDate.isValid()
          ? programmationCours.lastModifiedDate.toJSON()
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
      res.body.forEach((programmationCours: IProgrammationCours) => {
        programmationCours.createdDate = programmationCours.createdDate != null ? moment(programmationCours.createdDate) : null;
        programmationCours.lastModifiedDate =
          programmationCours.lastModifiedDate != null ? moment(programmationCours.lastModifiedDate) : null;
      });
    }
    return res;
  }
}
