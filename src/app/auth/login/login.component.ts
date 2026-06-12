import {Component, ElementRef, OnInit} from '@angular/core';
import {AuthService} from '../auth.service';
import {NzMessageService} from 'ng-zorro-antd';
import {Router} from '@angular/router';
import 'rxjs/add/operator/finally';
import {UtilisateurService} from '../../pages/utilisateur/utilisateur.service';
import {NgForm} from '@angular/forms';
import { HttpErrorResponse } from '@angular/common/http';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent implements OnInit {

  passwordVisible = false;
  isLoading = false;
  loginError;

  constructor(private route: Router,
              private authService: AuthService,
              private service: NzMessageService,
              private userAccountService: UtilisateurService,
              private elementRef: ElementRef) {}

  ngOnInit(): void {
    document.querySelector('body').setAttribute('themebg-pattern', 'theme1');
    this.elementRef.nativeElement.ownerDocument.body.style.backgroundColor = '#546E7A';
  }


  onLogin(formData: NgForm) {
    const credential = {
      username: formData.value.username,
      password: formData.value.password,
      rememberMe: formData.value.rememberMe === '' ? false : formData.value.rememberMe
    };
    this.isLoading = true;
    this.authService.login(credential).finally(() => {
      this.isLoading = false;
    }).subscribe(res => {
      this.tokenizen_redirect(res);
      this.setRights(credential.username);
     // this.authenticateSuccess(res, credential);
      this.route.navigate(['acceuil']);
      this.service.success( this.authService.getConnectedUser().sub + ' est connecté avec succès', {});

      this.isLoading = false;
      }, error => {
        if(error.status == '401'){
          this.loginError = 'Bad Credential, Sorry';
          error = this.loginError;
          this.service.error(error);
        }else{
          this.loginError = 'Unknown error, sorry';
          error = this.loginError;
          this.service.error(error);
        }
      console.log('ERROR HERE ===> ', error.status);
    });


   /*// this.spinierLogin = true;
    this.authService.login(credential)
      .subscribe((resp) => {
        this.authenticateSuccess(resp, credential);
        this.setRights(credential.username);
     //   this.spinierLogin = false;
      //  this.ErrorMessage = '';
      }, error => {
       // this.ErrorMessage = '401 (Unauthorized)';
     //   this.spinierLogin = false;
      }, () => {
       // this.spinierLogin = false;
      });*/
  }

  tokenizen_redirect(reqToken: any) {
    this.authService.setToken(reqToken.id_token);
    console.log('TOKEN =====>', (reqToken));
    if (reqToken.user_info.poste && reqToken.user_info.code && reqToken.user_info.nom) {

      this.authService.setUserInfo(reqToken.user_info);
      this.setRights(reqToken.user_info.poste.permission);
      console.log('RIGHTS HERE =====>', this.setRights(reqToken.user_info.poste.permission));
    }

    // this.route.navigate(['acceuil']);
  }


  /*tokenizen_redirect(req_token: any) {
    this.authService.setToken(req_token.id_token);
    if (req_token.user_info.groupe && req_token.user_info.code && req_token.user_info.nom) {
      this.authService.setUserInfo(req_token.user_info);
      this.authService.setRights(req_token.user_info.groupe.permission);
    }
  }*/


  setRights(login) {
    this.userAccountService.findByName(login).subscribe(resp => {
      this.authService.setRights(resp.body.poste.permission);
      console.log('LES DROITS ===>', resp.body.poste.permission);

      this.authService.setPoste(resp.body.poste.nom);
      this.route.navigate(['/acceuil']);
    });
  }


  authenticateSuccess(resp, credential) {
    const bearerToken = resp.headers.get('Authorization');
    if (bearerToken && bearerToken.slice(0, 7) === 'Bearer ') {
      const jwt = bearerToken.slice(7, bearerToken.length);
      this.authService.storeAuthenticationToken(jwt, credential.rememberMe);
      return jwt;
    }
  }

}
