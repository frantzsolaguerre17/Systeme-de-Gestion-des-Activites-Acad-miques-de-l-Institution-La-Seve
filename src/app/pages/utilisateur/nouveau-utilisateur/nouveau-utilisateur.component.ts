import {Component, OnInit} from '@angular/core';
import {IUserAccount, UserAccount, UserAccountType} from '../../../model/user-account.model';
import {IUser} from '../../../model/user.model';
import {IPoste} from '../../../model/poste.model';
import {UserService} from '../user.service';
import {UtilisateurService} from '../utilisateur.service';
import {PosteService} from '../poste/poste.service';
import {AuthService} from '../../../auth/auth.service';
import {Router} from '@angular/router';
import {NgForm} from '@angular/forms';
import * as moment from 'moment';
import {CompteDTO, ICompteDTO} from '../../../model/dto/compte-dto.model';
import {NzMessageService} from 'ng-zorro-antd';

@Component({
  selector: 'app-nouveau-utilisateur',
  templateUrl: './nouveau-utilisateur.component.html',
  styleUrls: ['./nouveau-utilisateur.component.css']
})
export class NouveauUtilisateurComponent implements OnInit {

  isSpinning = false;
  userAccount: IUserAccount[];
  users: IUser[];
  validPhone: string;


  listPostes: IPoste[] = [];
  userAccSave: IUserAccount;
  userAcc: IUserAccount = {};

  passwordVisible = false;



  constructor(private userService: UserService,
              private service: UtilisateurService,
              private auth: AuthService,
              private posteService: PosteService,
              private ms: NzMessageService,
              private router: Router) {
  }

  ngOnInit(): void {
    this.onLoadData();
  }


  onLoadData() {
    this.userService.query().subscribe(res => {
      this.users = res.body;
      this.service.query().subscribe(resp => {
        this.userAccount = resp.body;
      });
    });
    this.posteService.query().subscribe(resp => {
      this.listPostes = resp.body;
    });
  }




  formAction(utilisateurFormGroup: NgForm) {
    const rand = Math.floor(Math.random() * 99) + 1;
    const userAcc = new UserAccount();
    userAcc.nom = utilisateurFormGroup.value.nom;
    userAcc.prenom = utilisateurFormGroup.value.prenom;
    userAcc.adresse = utilisateurFormGroup.value.adresse;
    userAcc.email = utilisateurFormGroup.value.email || utilisateurFormGroup.value.login + '_' + rand + '@ilsschool.com';
    userAcc.createdBy = this.auth.getConnectedUser().sub;
    userAcc.createdDate = moment();
    userAcc.lastModifiedBy = this.auth.getConnectedUser().sub;
    userAcc.lastModifiedDate = moment();
    userAcc.code = this.genarateCode(utilisateurFormGroup.value.nom, utilisateurFormGroup.value.prenom,
    utilisateurFormGroup.value.poste.nom);
    userAcc.sexe = utilisateurFormGroup.value.sexe;
    userAcc.createdBy = this.auth.getConnectedUser().sub;
    userAcc.createdDate = moment();
    userAcc.tlf = utilisateurFormGroup.value.tlf;
    userAcc.poste = utilisateurFormGroup.value.poste;
    userAcc.typeCompte = UserAccountType.ADMINISTRATION;

    const compt = new CompteDTO();
    compt.info = utilisateurFormGroup.value.login;
    compt.data = utilisateurFormGroup.value.password;
    compt.userAccount = userAcc;
    this.saveUserAccount(compt);
  }


  saveUserAccount(useracct: ICompteDTO) {
    this.isSpinning = true;
    this.service.registration(useracct).finally(() => {
      this.isSpinning = false;
    }).subscribe(() => {
      this.ms.success('Utilisateur enregistré');
      this.onSwitchListUtilisateur();
      this.isSpinning = false;
    }, err => {
      this.ms.error('Désolé, Utilisateur n\'est pas enregistré');
      console.log(err.error.detail);
    });
  }


  genarateCode(nom: string, prenom: string, posteNom: string): string {
    const rand = Math.floor(Math.random() * 99) + 1;
    return prenom.substr(0, 3) + nom.substr(0, 3) + posteNom.substr(0, 3) + ' - ' + rand;
  }




  validePhone(f: string) {
    if (f) {
      if (f.length < 8 || f.length > 8 ) {
        this.validPhone = '8 caracteres required';
      }
    }
  }



  // Switch to List Utilisateur
  onSwitchListUtilisateur() {
    this.router.navigate(['liste-utilisateur']);
  }

}
