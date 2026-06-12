import { Injectable } from '@angular/core';
import {HttpClient, HttpResponse} from '@angular/common/http';
import {IDocumentEleve} from '../../../model/document-eleve.model';
import {API_URL} from '../../../constant';
import {Observable} from 'rxjs';
import {map} from 'rxjs/operators';
import * as moment from 'moment';

type EntityResponseType = HttpResponse<IDocumentEleve>;
type EntityArrayResponseType = HttpResponse<IDocumentEleve[]>;

@Injectable({
  providedIn: 'root'
})
export class DocumentEleveService {

  public resourceUrl = API_URL + 'api/document-eleves';

  constructor(protected http: HttpClient) {}

  create(documentEleve: IDocumentEleve): Observable<EntityResponseType> {
    const copy = this.convertDateFromClient(documentEleve);
    return this.http
      .post<IDocumentEleve>(this.resourceUrl, copy, { observe: 'response' })
      .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
  }



  update(documentEleve: IDocumentEleve): Observable<EntityResponseType> {
    const copy = this.convertDateFromClient(documentEleve);
    return this.http
      .put<IDocumentEleve>(this.resourceUrl, copy, { observe: 'response' })
      .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
  }



  find(id: number): Observable<EntityResponseType> {
    return this.http
      .get<IDocumentEleve>(`${this.resourceUrl}/${id}`, { observe: 'response' })
      .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
  }



  query(req?: any): Observable<EntityArrayResponseType> {
   // const options = createRequestOption(req);
    return this.http
      .get<IDocumentEleve[]>(this.resourceUrl, {observe: 'response' })
      .pipe(map((res: EntityArrayResponseType) => this.convertDateArrayFromServer(res)));
  }



  delete(id: number): Observable<HttpResponse<any>> {
    return this.http.delete<any>(`${this.resourceUrl}/${id}`, { observe: 'response' });
  }



  protected convertDateFromClient(documentEleve: IDocumentEleve): IDocumentEleve {
    const copy: IDocumentEleve = Object.assign({}, documentEleve, {
      createdDate:
        documentEleve.createdDate != null && documentEleve.createdDate.isValid() ? documentEleve.createdDate.toJSON() : null,
      lastModifiedDate:
        documentEleve.lastModifiedDate != null && documentEleve.lastModifiedDate.isValid()
          ? documentEleve.lastModifiedDate.toJSON()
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
      res.body.forEach((documentEleve: IDocumentEleve) => {
        documentEleve.createdDate = documentEleve.createdDate != null ? moment(documentEleve.createdDate) : null;
        documentEleve.lastModifiedDate = documentEleve.lastModifiedDate != null ? moment(documentEleve.lastModifiedDate) : null;
      });
    }
    return res;
  }}
