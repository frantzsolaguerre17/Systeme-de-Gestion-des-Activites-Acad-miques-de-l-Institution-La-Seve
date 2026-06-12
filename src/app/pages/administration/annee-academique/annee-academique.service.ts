import { Injectable } from '@angular/core';
import {IAnneeAcademique} from '../../../model/annee-academique.model';
import {HttpClient, HttpResponse} from '@angular/common/http';
import {API_URL} from '../../../constant';
import {Observable} from 'rxjs';
import {map} from 'rxjs/operators';
import * as moment from 'moment';


type EntityResponseType = HttpResponse<IAnneeAcademique>;
type EntityArrayResponseType = HttpResponse<IAnneeAcademique[]>;

@Injectable({
  providedIn: 'root'
})
export class AnneeAcademiqueService {

  public resourceUrl = API_URL + 'api/annee-academiques';


  constructor(protected http: HttpClient) { }



  create(anneeAcademique: IAnneeAcademique): Observable<EntityResponseType> {
    const copy = this.convertDateFromClient(anneeAcademique);
    return this.http
      .post<IAnneeAcademique>(this.resourceUrl, copy, { observe: 'response' })
      .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
  }



  update(anneeAcademique: IAnneeAcademique): Observable<EntityResponseType> {
  //  const copy = this.convertDateFromClient(anneeAcademique);
    return this.http
      .put<IAnneeAcademique>(this.resourceUrl, anneeAcademique, { observe: 'response' })
      .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
  }



  find(id: number): Observable<EntityResponseType> {
    return this.http
      .get<IAnneeAcademique>(`${this.resourceUrl}/${id}`, { observe: 'response' })
      .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
  }



  query(req?: any): Observable<EntityArrayResponseType> {
    // const options = createRequestOption(req);
    return this.http
      .get<IAnneeAcademique[]>(this.resourceUrl, { observe: 'response' })
      .pipe(map((res: EntityArrayResponseType) => this.convertDateArrayFromServer(res)));
  }



  delete(id: number): Observable<HttpResponse<any>> {
    return this.http.delete<any>(`${this.resourceUrl}/${id}`, { observe: 'response' });
  }



  // Count AnneeAcademique
  getAnneeAcademiqueCount(): Observable<HttpResponse<number>>{
    return this.http.get<number>(`${this.resourceUrl}/count`, {observe: 'response'});
  }



  getAllByParam(description, statut): Observable<EntityArrayResponseType> {

    return this.http
      .get<IAnneeAcademique[]>(this.resourceUrl + '/params?description=' + description + '&statut=' +  statut, { observe: 'response' })
      .pipe(map((res: EntityArrayResponseType) => this.convertDateArrayFromServer(res)));
  }



  protected convertDateFromClient(anneeAcademique: IAnneeAcademique): IAnneeAcademique {
    const copy: IAnneeAcademique = Object.assign({}, anneeAcademique, {
      createdDate:
        anneeAcademique.createdDate != null && anneeAcademique.createdDate.isValid() ? anneeAcademique.createdDate.toJSON() : null,
      lastModifiedDate:
        anneeAcademique.lastModifiedDate != null && anneeAcademique.lastModifiedDate.isValid()
          ? anneeAcademique.lastModifiedDate.toJSON()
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
      res.body.forEach((anneeAcademique: IAnneeAcademique) => {
        anneeAcademique.createdDate = anneeAcademique.createdDate != null ? moment(anneeAcademique.createdDate) : null;
        anneeAcademique.lastModifiedDate =
          anneeAcademique.lastModifiedDate != null ? moment(anneeAcademique.lastModifiedDate) : null;
      });
    }
    return res;
  }
}
