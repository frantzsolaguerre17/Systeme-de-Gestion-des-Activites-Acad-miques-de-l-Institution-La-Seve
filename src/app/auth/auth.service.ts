import { Injectable } from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {API_URL, RIGHTS_KEY, TOKEN_KEY, USER_KEY} from '../constant';
import {Observable} from 'rxjs';
import {JwtHelper} from 'angular2-jwt';
import {IUserAccDTO} from '../model/dto/user-account-dto.model';
import {IPermission} from '../model/permission.model';
import {LocalStorageService, SessionStorageService} from 'ng2-webstorage';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private jwtHelper: JwtHelper = new JwtHelper();
  API_RESSOURCE: string = API_URL;
  END_POINT = 'api/authenticate';
  // helper = new JwtHelperService();


  constructor(private sessionStorage: SessionStorageService,
              private localStorage: LocalStorageService,
              private http: HttpClient) { }

  login(credentials) {
    const data = {
      username : credentials.username,
      password: credentials.password,
      rememberMe: credentials.rememberMe

    };
    return this.http.post(`${this.API_RESSOURCE}${this.END_POINT}`, data, {observe: 'body'});

  }


  getConnectedUser() {
    return this.jwtHelper.decodeToken(this.getToken());
  }

  isTokenExpired(): boolean {
    return this.jwtHelper.isTokenExpired(this.getToken());
  }

  getExpiredTokenDate() {
    return this.jwtHelper.getTokenExpirationDate(this.getToken());
  }

  getToken() {
    return this.sessionStorage.retrieve(TOKEN_KEY);
  }

 /* getToken() {
    return this.localStorage.retrieve('authenticationToken') || this.sessionStorage.retrieve('authenticationToken');
  }*/

  getUserInfo(): IUserAccDTO {
    return this.sessionStorage.retrieve(USER_KEY);
  }

  setToken(secretToken) {
    // this.localStorage.store(TOKEN_KEY, secret_token);
    this.sessionStorage.store(TOKEN_KEY, secretToken);
  }

  /*getUserInfo(): IUserAccountDto {
    return this.sessionStorage.retrieve(USER_KEY);
  }
*/

  getRights(): string[] {
    return atob(this.sessionStorage.retrieve('p2')).split(',');
  }

  /*getRights(): string[] {
    return atob(this.sessionStorage.retrieve('p2')).split(',');
  }*/

  setUserInfo(user: IUserAccDTO) {
    this.sessionStorage.store(USER_KEY, user);
  }

  isSuperAdmin(): boolean {
    if (this.getConnectedUser().auth.search('ROLE_ADMIN') >= 0 ) {
      return true;
    }
    return false;
  }

  isEconome(): boolean {
    if (this.getConnectedUser().auth.search('ROLE_ECONOME') >= 0 ) {
      return true;
    }
    return false;
  }

  isAdmin(): boolean {
    if (this.getConnectedUser().auth.search('ROLE_USER') >= 0 || (this.getUserInfo() && this.getUserInfo().poste.permission.superAdmin)) {
      return true;
    }
    return false;
  }

  clearToken(): Observable<any> {
    return new Observable((observer) => {
      this.sessionStorage.clear(TOKEN_KEY);
      this.sessionStorage.clear(USER_KEY);
      this.sessionStorage.clear(RIGHTS_KEY);
      observer.complete();
    });
  }

  getTokenInfo() {
    return this.jwtHelper.decodeToken(this.getToken());
  }


  setRights(permission: IPermission) {
    let rights = 'acceuil';
    
    if (permission.superAdmin) {
      rights = rights + ',superAdmin';
    }
    if (permission.inscription) {
      rights = rights + ',inscription';
    }
    if (permission.matiere) {
      rights = rights + ',matiere';
    }
    if (permission.poste) {
      rights = rights + ',poste';
    }
    if (permission.professeur) {
      rights = rights + ',professeur';
    }
    if (permission.promotion) {
      rights = rights + ',promotion';
    }
    if (permission.anneeAcademique) {
      rights = rights + ',anneeAcademique';
    }
    if (permission.paiement) {
      rights = rights + ',paiement';
    }
    if (permission.parametre) {
      rights = rights + ',parametre';
    }
    if (permission.note) {
      rights = rights + ',note';
    }
    if (permission.utilisateur) {
      rights = rights + ',utilisateur';
    }
    if (permission.classe) {
      rights = rights + ',classe';
    }
    if (permission.section) {
      rights = rights + ',section';
    }
    if (permission.devoir) {
      rights = rights + ',devoir';
    }
    if (permission.admin) {
      rights = rights + ',admin';
    }
    if (permission.horaire) {
      rights = rights + ',horaire';
    }
    if (permission.cours) {
      rights = rights + ',cours';
    }
    if (permission.permission) {
      rights = rights + ',permission';
    }
    if (permission.bulletin) {
      rights = rights + ',bulletin';
    }
    this.sessionStorage.store('p2', btoa(rights));
  }


  /*setRights(permission: IPermission) {
    const rights: string[] = [];
    rights.push('acceuil');
    if (permission.inscription) {
      rights.push('inscription');
    }
    if (permission.matiere) {
      rights.push('matiere');
     // rights.push('saisieapprovisionnementnouveau');
    }
    if (permission.poste) {
      rights.push('poste');
     // rights.push('cataloguearticlenouveau');
    }
    if (permission.professeur) {
      rights.push('professeur');
     // rights.push('cataloguecategorienouveau');
    }
    if (permission.promotion) {
      rights.push('promotion');
     // rights.push('administrationclientnouveau');
    }
    if (permission.anneeAcademique) {
      rights.push('anneeAcademique');
    }
    if (permission.paiement) {
      rights.push('paiement');
    }
    if (permission.parametre) {
      rights.push('parametre');
    }
    if (permission.note) {
      rights.push('note');
     // rights.push('administrationfournisseurnouveau');
    }
    if (permission.utilisateur) {
      rights.push('utilisateur');
     // rights.push('administrationavance-payrollnouveau');
    }
    if (permission.classe) {
      rights.push('classe');
     // rights.push('administrationpayrollnouveau');
    }
    this.sessionStorage.store('p1', rights);
  }
*/



  getPoste() {
    return atob(this.sessionStorage.retrieve('p1'));
  }

  setPoste( name) {
    this.sessionStorage.store('p1', btoa(name));
  }

  /*getRights(): string[] {
    return atob(this.sessionStorage.retrieve('p2')).split(',');
  }*/

  checkRole(role: string): boolean {
    let a = false ;
    const roles = this.getTokenInfo().role.split(',');
    for (let i = 0; i < roles.length; i++) {
      // console.log(roles[i]);
      a = true;
    }
    return a;
  }


  storeAuthenticationToken(jwt, rememberMe) {
    if (rememberMe) {
      this.localStorage.store('authenticationToken', jwt);
    } else {
      this.sessionStorage.store('authenticationToken', jwt);
    }
  }


  removeAutentticationToken() {
    this.localStorage.clear('authenticationToken');
    this.sessionStorage.clear('authenticationToken');
    this.sessionStorage.clear('p1');
    this.sessionStorage.clear('p2');
    this.localStorage.clear('p1');
    this.localStorage.clear('p2');
    this.localStorage.clear('p3');
    this.localStorage.clear('p3');
  }

}
