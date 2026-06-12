import { Injectable } from '@angular/core';
import {HttpClient, HttpResponse} from '@angular/common/http';
import {IPermission} from '../../model/permission.model';
import {API_URL} from '../../constant';
import {Observable} from 'rxjs';
import {map} from 'rxjs/operators';
import * as moment from 'moment';

type EntityResponseType = HttpResponse<IPermission>;
type EntityArrayResponseType = HttpResponse<IPermission[]>;

@Injectable({
  providedIn: 'root'
})
export class PermissionService {

  public resourceUrl = API_URL + 'api/permissions';


  constructor(protected http: HttpClient) {}

  create(permission: IPermission): Observable<EntityResponseType> {
    const copy = this.convertDateFromClient(permission);
    return this.http
      .post<IPermission>(this.resourceUrl, copy, { observe: 'response' })
      .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
  }



  update(permission: IPermission): Observable<EntityResponseType> {
    const copy = this.convertDateFromClient(permission);
    return this.http
      .put<IPermission>(this.resourceUrl, copy, { observe: 'response' })
      .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
  }



  find(id: number): Observable<EntityResponseType> {
    return this.http
      .get<IPermission>(`${this.resourceUrl}/${id}`, { observe: 'response' })
      .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
  }



  query(req?: any): Observable<EntityArrayResponseType> {
    // const options = createRequestOption(req);
    return this.http
      .get<IPermission[]>(this.resourceUrl, {observe: 'response' })
      .pipe(map((res: EntityArrayResponseType) => this.convertDateArrayFromServer(res)));
  }



  delete(id: number): Observable<HttpResponse<any>> {
    return this.http.delete<any>(`${this.resourceUrl}/${id}`, { observe: 'response' });
  }



  protected convertDateFromClient(permission: IPermission): IPermission {
    const copy: IPermission = Object.assign({}, permission, {
      createdDate: permission.createdDate != null && permission.createdDate.isValid() ? permission.createdDate.toJSON() : null,
      lastModifiedDate:
        permission.lastModifiedDate != null && permission.lastModifiedDate.isValid() ? permission.lastModifiedDate.toJSON() : null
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
      res.body.forEach((permission: IPermission) => {
        permission.createdDate = permission.createdDate != null ? moment(permission.createdDate) : null;
        permission.lastModifiedDate = permission.lastModifiedDate != null ? moment(permission.lastModifiedDate) : null;
      });
    }
    return res;
  }

}
