import { Injectable } from '@angular/core';
import {HttpClient, HttpResponse} from '@angular/common/http';
import {Observable} from 'rxjs';
import {API_URL} from '../../constant';
import {IUser} from '../../model/user.model';

@Injectable({
  providedIn: 'root'
})
export class UserService {
  public resourceUrl = API_URL + 'api/users';
  public resourceUrl2 = API_URL + 'api/register_user';

  constructor(private http: HttpClient) {}

  create(user: IUser): Observable<HttpResponse<IUser>> {
    return this.http.post<IUser>(this.resourceUrl, user, { observe: 'response' });
  }

  update(user: IUser): Observable<HttpResponse<IUser>> {
    return this.http.put<IUser>(this.resourceUrl, user, { observe: 'response' });
  }

  find(login: string): Observable<HttpResponse<IUser>> {
    return this.http.get<IUser>(`${this.resourceUrl}/${login}`, { observe: 'response' });
  }

  query(req?: any): Observable<HttpResponse<IUser[]>> {
    // const options = createRequestOption(req);
    return this.http.get<IUser[]>(this.resourceUrl, {observe: 'response' });
  }

  delete(login: string): Observable<HttpResponse<any>> {
    return this.http.delete(`${this.resourceUrl}/${login}`, { observe: 'response' });
  }

  authorities(): Observable<string[]> {
    return this.http.get<string[]>(API_URL + 'api/users/authorities');
  }





  register(user: IUser): Observable<HttpResponse<IUser>> {
    return this.http.post<any>(this.resourceUrl2, user, {observe: 'response'});
  }


  activation(user: IUser): Observable<HttpResponse<IUser>> {
    return this.http.put<IUser>(`${this.resourceUrl}/activation`, user, {observe: 'response'});
  }

  activated(login: string): Observable<HttpResponse<IUser>> {
    return this.http.put<IUser>(`${this.resourceUrl}/activate`, login, {observe: 'response'});
  }


  rechercher(login: string): Observable<HttpResponse<IUser>> {
    return this.http.get<IUser>(`${this.resourceUrl}/${login}`, {observe: 'response'});
  }


  lister(): Observable<HttpResponse<IUser[]>> {
    return this.http.get<IUser[]>(this.resourceUrl, {observe: 'response'});
  }

}
