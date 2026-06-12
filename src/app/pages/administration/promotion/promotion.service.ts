import { Injectable } from '@angular/core';
import {HttpClient, HttpResponse} from '@angular/common/http';
import {IPromotion} from '../../../model/promotion.model';
import {API_URL} from '../../../constant';
import {Observable} from 'rxjs';
import {map} from 'rxjs/operators';
import * as moment from 'moment';

type EntityResponseType = HttpResponse<IPromotion>;
type EntityArrayResponseType = HttpResponse<IPromotion[]>;

@Injectable({
  providedIn: 'root'
})
export class PromotionService {

  public resourceUrl = API_URL + 'api/promotions';

  constructor(protected http: HttpClient) {}


  create(promotion: IPromotion): Observable<EntityResponseType> {
    const copy = this.convertDateFromClient(promotion);
    return this.http
      .post<IPromotion>(this.resourceUrl, copy, { observe: 'response' })
      .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
  }


  update(promotion: IPromotion): Observable<EntityResponseType> {
    const copy = this.convertDateFromClient(promotion);
    return this.http
      .put<IPromotion>(this.resourceUrl, copy, { observe: 'response' })
      .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
  }


  find(id: number): Observable<EntityResponseType> {
    return this.http
      .get<IPromotion>(`${this.resourceUrl}/${id}`, { observe: 'response' })
      .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
  }


  query(req?: any): Observable<EntityArrayResponseType> {
    // const options = createRequestOption(req);
    return this.http
      .get<IPromotion[]>(this.resourceUrl, {observe: 'response' })
      .pipe(map((res: EntityArrayResponseType) => this.convertDateArrayFromServer(res)));
  }

  delete(id: number): Observable<HttpResponse<any>> {
    return this.http.delete<any>(`${this.resourceUrl}/${id}`, { observe: 'response' });
  }


  // Count Promotion
  getPromotionCount(): Observable<HttpResponse<number>>{
    return this.http.get<number>(`${this.resourceUrl}/count`, {observe: 'response'});
  }

  protected convertDateFromClient(promotion: IPromotion): IPromotion {
    const copy: IPromotion = Object.assign({}, promotion, {
      createdDate: promotion.createdDate != null && promotion.createdDate.isValid() ? promotion.createdDate.toJSON() : null,
      lastModifiedDate:
        promotion.lastModifiedDate != null && promotion.lastModifiedDate.isValid() ? promotion.lastModifiedDate.toJSON() : null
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
      res.body.forEach((promotion: IPromotion) => {
        promotion.createdDate = promotion.createdDate != null ? moment(promotion.createdDate) : null;
        promotion.lastModifiedDate = promotion.lastModifiedDate != null ? moment(promotion.lastModifiedDate) : null;
      });
    }
    return res;
  }
}
