import { HttpClient, HttpResponse } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { API_URL } from 'src/app/constant';
import { IPaiementLog } from 'src/app/model/paiement-log.model';
import * as moment from 'moment';
import {map} from 'rxjs/operators';


type EntityResponseType = HttpResponse<IPaiementLog>;
type EntityArrayResponseType = HttpResponse<IPaiementLog[]>;

@Injectable({
  providedIn: 'root'
})
export class PaiementlogService {
  public resourceUrl = API_URL + 'api/paiement-logs';

    constructor(protected http: HttpClient) {}

    create(paiementLog: IPaiementLog): Observable<EntityResponseType> {
        return this.http.post<IPaiementLog>(this.resourceUrl, paiementLog, { observe: 'response' });
    }

    update(paiementLog: IPaiementLog): Observable<EntityResponseType> {
        return this.http.put<IPaiementLog>(this.resourceUrl, paiementLog, { observe: 'response' });
    }

    find(id: number): Observable<EntityResponseType> {
        return this.http.get<IPaiementLog>(`${this.resourceUrl}/${id}`, { observe: 'response' });
    }

    query(req?: any): Observable<EntityArrayResponseType> {
       // const options = createRequestOption(req);
        return this.http.get<IPaiementLog[]>(this.resourceUrl, {observe: 'response' });
    }

    delete(id: number): Observable<HttpResponse<any>> {
        return this.http.delete<any>(`${this.resourceUrl}/${id}`, { observe: 'response' });
    }

    getAllByPaiementId(paiementId: string): Observable<EntityArrayResponseType> {
      return this.http
        .get<IPaiementLog[]>(this.resourceUrl + '/by-paiement-id?paiementId=' + paiementId, {observe: 'response'})
        .pipe(map((res: EntityArrayResponseType) => this.convertDateArrayFromServer(res)));
    }


    protected convertDateFromClient(paiement: IPaiementLog): IPaiementLog {
      const copy: IPaiementLog = Object.assign({}, paiement, {
        creationDate: paiement.createdDate != null && paiement.createdDate.isValid() ? paiement.createdDate.toJSON() : null,
        updateDate: paiement.lastModifiedDate != null && paiement.lastModifiedDate.isValid() ? paiement.lastModifiedDate.toJSON() : null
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
        res.body.forEach((paiement: IPaiementLog) => {
          paiement.createdDate = paiement.createdDate != null ? moment(paiement.createdDate) : null;
          paiement.lastModifiedDate = paiement.lastModifiedDate != null ? moment(paiement.lastModifiedDate) : null;
        });
      }
      return res;
    }
}
