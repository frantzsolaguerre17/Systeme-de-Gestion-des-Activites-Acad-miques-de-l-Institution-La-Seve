import { Injectable } from '@angular/core';
import {IUserAccount} from '../../model/user-account.model';
import {HttpClient, HttpResponse} from '@angular/common/http';
import {API_URL} from '../../constant';
import {Observable} from 'rxjs';
import {map} from 'rxjs/operators';
import * as moment from 'moment';
import {UserService} from './user.service';
import {ICompteDTO} from '../../model/dto/compte-dto.model';
import {IUser} from '../../model/user.model';

type EntityResponseType = HttpResponse<IUserAccount>;
type EntityArrayResponseType = HttpResponse<IUserAccount[]>;

@Injectable({
  providedIn: 'root'
})

export class UtilisateurService {

  public resourceUrl = API_URL + 'api/user-accounts';

  constructor(protected http: HttpClient,
              private userService: UserService) {}

 /* create(userAccount: IUserAccount): Observable<EntityResponseType> {
    const copy = this.convertDateFromClient(userAccount);
    return this.http
      .post<IUserAccount>(this.resourceUrl, copy, { observe: 'response' })
      .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
  }*/


  create(userAccount: IUserAccount, login): Observable<EntityResponseType> {
    return this.http
      .post<IUserAccount>(this.resourceUrl + '?login=' + login, userAccount, { observe: 'response' })
      .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
  }



  update(userAccount: IUserAccount): Observable<EntityResponseType> {
    const copy = this.convertDateFromClient(userAccount);
    return this.http
      .put<IUserAccount>(this.resourceUrl, copy, { observe: 'response' })
      .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
  }



  find(id: number): Observable<EntityResponseType> {
    return this.http
      .get<IUserAccount>(`${this.resourceUrl}/${id}`, { observe: 'response' })
      .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
  }



  query(req?: any): Observable<EntityArrayResponseType> {
   // const options = createRequestOption(req);
    return this.http
      .get<IUserAccount[]>(this.resourceUrl, {observe: 'response' })
      .pipe(map((res: EntityArrayResponseType) => this.convertDateArrayFromServer(res)));
  }



  delete(id: number): Observable<HttpResponse<any>> {
    return this.http.delete<any>(`${this.resourceUrl}/${id}`, { observe: 'response' });
  }



  findByName(login): Observable<EntityResponseType> {
    return this.http
      .get<IUserAccount>(this.resourceUrl + '/by-login?login=' + login, { observe: 'response' })
      .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
  }


  findAuditByUser(login) {
    return this.http
      .get( API_URL + 'management/audits/user?principal=' + login, { observe: 'response' });
  }


  rechercheCompte(login: string) {
    return this.userService.rechercher(login);
  }





  ajouter(userAccount: IUserAccount): Observable<EntityResponseType> {
    return this.http.post<IUserAccount>(this.resourceUrl, userAccount, {observe: 'response'});
  }

  registration(userAccount: ICompteDTO): Observable<EntityResponseType> {
    return this.http.post<IUserAccount>(`${this.resourceUrl}/registration`, userAccount, {observe: 'response'});
  }

  setActivate(compte: IUser) {
    return this.userService.activation(compte);
  }
  togleActivation(login: string) {
    return this.userService.activated(login);
  }

  modifier(userAccount: IUserAccount): Observable<EntityResponseType> {
    return this.http.put<IUserAccount>(this.resourceUrl, userAccount, {observe: 'response'});
  }

  rechercher(id: number): Observable<EntityResponseType> {
    return this.http.get<IUserAccount>(`${this.resourceUrl}/${id}`, {observe: 'response'});
  }

  lister(): Observable<EntityArrayResponseType> {
    return this.http.get<IUserAccount[]>(this.resourceUrl, {observe: 'response'});
  }





  protected convertDateFromClient(userAccount: IUserAccount): IUserAccount {
    const copy: IUserAccount = Object.assign({}, userAccount, {
      createdDate: userAccount.createdDate != null && userAccount.createdDate.isValid() ? userAccount.createdDate.toJSON() : null,
      lastModifiedDate:
        userAccount.lastModifiedDate != null && userAccount.lastModifiedDate.isValid()
          ? userAccount.lastModifiedDate.toJSON()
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
      res.body.forEach((userAccount: IUserAccount) => {
        userAccount.createdDate = userAccount.createdDate != null ? moment(userAccount.createdDate) : null;
        userAccount.lastModifiedDate = userAccount.lastModifiedDate != null ? moment(userAccount.lastModifiedDate) : null;
      });
    }
    return res;
  }
}
