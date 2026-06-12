import { Component, OnInit } from '@angular/core';
import {UserService} from '../user.service';
import {UtilisateurService} from '../utilisateur.service';
import {AuthService} from '../../../auth/auth.service';
import {PosteService} from '../poste/poste.service';
import {Router} from '@angular/router';
import {Subscription} from 'rxjs';
import {NzMessageService, NzModalService} from 'ng-zorro-antd';
import {IUserAccount, UserAccount} from '../../../model/user-account.model';
import {IUser} from '../../../model/user.model';
import {IPoste} from '../../../model/poste.model';

@Component({
  selector: 'app-liste-utilisateur',
  templateUrl: './liste-utilisateur.component.html',
  styleUrls: ['./liste-utilisateur.component.css']
})
export class ListeUtilisateurComponent implements OnInit {

  disabled = false;

  isVisible = false;
  req: Subscription;
  isSpinning = false;
  countNumber: number;
  isLoading = false;
  visible = false;

  userAccount: IUserAccount[];
  users: IUser[] = [];
  postes: IPoste[];
  validPhone: string;

  constructor(private userService: UserService,
              private service: UtilisateurService,
              private authService: AuthService,
              private posteService: PosteService,
              private router: Router,
              private ms: NzMessageService) {
  }

  ngOnInit(): void {
    this.onLoadData();
  }


  // Switch to List Utilisateur
  onSwitchNewUtilisateur() {
    this.router.navigate(['nouveau-utilisateur']);
  }


  setActive(user, isActivated) {
    this.isSpinning = true;
    user.activated = isActivated;
    this.userService.update(user).subscribe(response => {
      this.onLoadData();
      this.isSpinning = false;
    }, error => {
      this.isSpinning = false;
      console.log('error' + error.error.detail);
    });
  }


  onLoadData() {
    this.isSpinning = true;
    this.userService.query().subscribe(res => {
      this.users = res.body;
      this.isSpinning = false;
      this.service.query().subscribe(resp => {
        this.userAccount = resp.body;
        this.countNumber = this.userAccount.length;
        this.isSpinning = false;
      });
    });
    this.posteService.query().subscribe(resp => {
      this.postes = resp.body;
      this.isSpinning = false;
    });
  }


  onChangeStatutUser(user: IUser) {
    this.isSpinning = true;
    user.lastModifiedBy = this.authService.getConnectedUser().sub;
    user.lastModifiedDate = new Date();
    this.req = this.service.togleActivation(user.login).finally(() => {
      this.isSpinning = false;
    }).subscribe(() => {
      this.ms.success('Status utilisateur modifié');
      this.onLoadData();
      this.isSpinning = false;
    }, err => {
      console.log(err.error);
    });
  }


   // Update Utilisateur
   onUpdateUtilisateur(userAcc: UserAccount) {
    this.router.navigate(['modifier-utilisateur', userAcc.id]);
   // console.log('Professeur', this.professeur);
  }

}
