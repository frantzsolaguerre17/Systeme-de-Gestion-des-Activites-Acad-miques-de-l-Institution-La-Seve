import { Injectable } from '@angular/core';
import {HttpClient, HttpResponse} from '@angular/common/http';
import {IMatiere} from '../../../model/matiere.model';
import {API_URL} from '../../../constant';
import {Observable} from 'rxjs';
import {map} from 'rxjs/operators';
import * as moment from 'moment';
import {IProfesseur} from "../../../model/professeur.model";

type EntityResponseType = HttpResponse<IMatiere>;
type EntityArrayResponseType = HttpResponse<IMatiere[]>;

@Injectable({
  providedIn: 'root'
})
export class MatiereService {
  public resourceUrl = API_URL + 'api/matieres';

  constructor(private http: HttpClient) { }

  // Add Matiere
  create(matiere: IMatiere): Observable<EntityResponseType> {
    const copy = this.convertDateFromClient(matiere);
    return this.http.post<IMatiere>(this.resourceUrl, copy, { observe: 'response' });
  }


  // Update Matiere
  update(matiere: IMatiere): Observable<EntityResponseType> {
    const copy = this.convertDateFromClient(matiere);
    return this.http.put<IMatiere>(this.resourceUrl, copy, { observe: 'response' })
      .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
  }


  // Find Matiere by Id
  find(id: number): Observable<EntityResponseType> {
    return this.http.get<IMatiere>(`${this.resourceUrl}/${id}`, { observe: 'response' })
      .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
  }


  // get Matiere
  query(): Observable<EntityArrayResponseType> {
    // const options = createRequestOption(req);
    return this.http.get<IMatiere[]>(this.resourceUrl,   {observe: 'response' })
      .pipe(map((res: EntityArrayResponseType) => this.convertDateArrayFromServer(res)));
  }


  // Delete Matiere by Id
  delete(id: number): Observable<HttpResponse<any>> {
    return this.http.delete<any>(`${this.resourceUrl}/${id}`, { observe: 'response' });
  }


  // Count Matiere
  getMatiereCount(): Observable<HttpResponse<number>>{
     return this.http.get<number>(`${this.resourceUrl}/count`, {observe: 'response'});
  }


  getAllByParam(nom, code, maximum): Observable<EntityArrayResponseType> {
    return this.http
      .get<IMatiere[]>(this.resourceUrl + '/param?nom=' + nom + '&code=' + code
        + '&maximum=' + maximum, { observe: 'response' })
      .pipe(map((res: EntityArrayResponseType) => this.convertDateArrayFromServer(res)));
  }

  protected convertDateFromClient(matiere: IMatiere): IMatiere {
    const copy: IMatiere = Object.assign({}, matiere, {
      createdDate: matiere.createdDate != null && matiere.createdDate.isValid() ? matiere.createdDate.toJSON() : null,
      lastModifiedDate:
        matiere.lastModifiedDate != null && matiere.lastModifiedDate.isValid() ? matiere.lastModifiedDate.toJSON() : null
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
      res.body.forEach((matiere: IMatiere) => {
        matiere.createdDate = matiere.createdDate != null ? moment(matiere.createdDate) : null;
        matiere.lastModifiedDate = matiere.lastModifiedDate != null ? moment(matiere.lastModifiedDate) : null;
      });
    }
    return res;
  }
}
