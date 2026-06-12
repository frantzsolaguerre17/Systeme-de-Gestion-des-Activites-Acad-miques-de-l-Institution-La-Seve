import { Injectable } from '@angular/core';
import {HttpClient, HttpResponse} from '@angular/common/http';
import {IProfesseur} from '../../model/professeur.model';
import {API_URL} from '../../constant';
import {Observable} from 'rxjs';
import {map} from 'rxjs/operators';
import * as moment from 'moment';

type EntityResponseType = HttpResponse<IProfesseur>;
type EntityArrayResponseType = HttpResponse<IProfesseur[]>;

@Injectable({
  providedIn: 'root'
})
export class ProfesseurService {

  public resourceUrl = API_URL + 'api/professeurs';


  constructor(protected http: HttpClient) { }


  create(professeur: IProfesseur): Observable<EntityResponseType> {
    const copy = this.convertDateFromClient(professeur);
    return this.http
      .post<IProfesseur>(this.resourceUrl, copy, { observe: 'response' })
      .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
  }



  update(professeur: IProfesseur): Observable<EntityResponseType> {
    const copy = this.convertDateFromClient(professeur);
    return this.http
      .put<IProfesseur>(this.resourceUrl, copy, { observe: 'response' })
      .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
  }



  find(id: number): Observable<EntityResponseType> {
    return this.http
      .get<IProfesseur>(`${this.resourceUrl}/${id}`, { observe: 'response' })
      .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
  }



  query(req?: any): Observable<EntityArrayResponseType> {
   // const options = createRequestOption(req);
    return this.http
      .get<IProfesseur[]>(this.resourceUrl, { observe: 'response' })
      .pipe(map((res: EntityArrayResponseType) => this.convertDateArrayFromServer(res)));
  }



  delete(id: number): Observable<HttpResponse<any>> {
    return this.http.delete<any>(`${this.resourceUrl}/${id}`, { observe: 'response' });
  }


  getAllByParam(code, nom, prenom, tlf, niveaus): Observable<EntityArrayResponseType> {
    return this.http
      .get<IProfesseur[]>(this.resourceUrl + '/param?code=' + code + '&nom=' + nom + '&prenom=' + prenom
        + '&tlf=' + tlf + '&niveaus=' + niveaus, { observe: 'response' })
      .pipe(map((res: EntityArrayResponseType) => this.convertDateArrayFromServer(res)));
  }


  getAllByCours(coursId: number): Observable<EntityArrayResponseType> {
    return this.http
      .get<IProfesseur[]>(this.resourceUrl + '/get-by-cours?coursId=' + coursId, { observe: 'response' })
      .pipe(map((res: EntityArrayResponseType) => this.convertDateArrayFromServer(res)));
  }


  // Count Professeur
  getProfesseurCount(): Observable<HttpResponse<number>>{
    return this.http.get<number>(`${this.resourceUrl}/count`, {observe: 'response'});
  }


  protected convertDateFromClient(professeur: IProfesseur): IProfesseur {
    const copy: IProfesseur = Object.assign({}, professeur, {
      createdDate: professeur.createdDate != null && professeur.createdDate.isValid() ? professeur.createdDate.toJSON() : null,
      lastModifiedDate:
        professeur.lastModifiedDate != null && professeur.lastModifiedDate.isValid() ? professeur.lastModifiedDate.toJSON() : null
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
      res.body.forEach((professeur: IProfesseur) => {
        professeur.createdDate = professeur.createdDate != null ? moment(professeur.createdDate) : null;
        professeur.lastModifiedDate = professeur.lastModifiedDate != null ? moment(professeur.lastModifiedDate) : null;
      });
    }
    return res;
  }
}
