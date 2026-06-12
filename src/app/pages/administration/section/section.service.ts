import { Injectable } from '@angular/core';
import {HttpClient, HttpResponse} from '@angular/common/http';
import {ISection} from '../../../model/section.model';
import {API_URL} from '../../../constant';
import {Observable} from 'rxjs';
import {map} from 'rxjs/operators';
import * as moment from 'moment';

type EntityResponseType = HttpResponse<ISection>;
type EntityArrayResponseType = HttpResponse<ISection[]>;

@Injectable({
  providedIn: 'root'
})

export class SectionService {

  public resourceUrl = API_URL + 'api/sections';


  constructor(protected http: HttpClient) { }


  create(section: ISection): Observable<EntityResponseType> {
    const copy = this.convertDateFromClient(section);
    return this.http
      .post<ISection>(this.resourceUrl, copy, { observe: 'response' })
      .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
  }



  update(section: ISection): Observable<EntityResponseType> {
    const copy = this.convertDateFromClient(section);
    return this.http
      .put<ISection>(this.resourceUrl, copy, { observe: 'response' })
      .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
  }



  find(id: number): Observable<EntityResponseType> {
    return this.http
      .get<ISection>(`${this.resourceUrl}/${id}`, { observe: 'response' })
      .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
  }



  query(req?: any): Observable<EntityArrayResponseType> {
   // const options = createRequestOption(req);
    return this.http
      .get<ISection[]>(this.resourceUrl, { observe: 'response' })
      .pipe(map((res: EntityArrayResponseType) => this.convertDateArrayFromServer(res)));
  }



  delete(id: number): Observable<HttpResponse<any>> {
    return this.http.delete<any>(`${this.resourceUrl}/${id}`, { observe: 'response' });
  }



 /* // Count Section
  getSectionCount(): Observable<HttpResponse<number>>{
    return this.http.get<number>(`${this.resourceUrl}/count`, {observe: 'response'});
  }
*/



getAllByParam(nom): Observable<EntityArrayResponseType> {
  return this.http.get<ISection[]>(this.resourceUrl + '/param?nom=' + nom, { observe: 'response' })
                  .pipe(map((res: EntityArrayResponseType) => this.convertDateArrayFromServer(res)));
}


  protected convertDateFromClient(section: ISection): ISection {
    const copy: ISection = Object.assign({}, section, {
      createdDate: section.createdDate != null && section.createdDate.isValid() ? section.createdDate.toJSON() : null,
      lastModifiedDate:
        section.lastModifiedDate != null && section.lastModifiedDate.isValid() ? section.lastModifiedDate.toJSON() : null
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
      res.body.forEach((section: ISection) => {
        section.createdDate = section.createdDate != null ? moment(section.createdDate) : null;
        section.lastModifiedDate = section.lastModifiedDate != null ? moment(section.lastModifiedDate) : null;
      });
    }
    return res;
  }
}
