import { Component, OnInit } from '@angular/core';
import { NgForm } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { NzMessageService } from 'ng-zorro-antd';
import { Subscription } from 'rxjs';
import { AuthService } from 'src/app/auth/auth.service';
import { IUserAccount, UserAccount, UserAccountType } from 'src/app/model/user-account.model';
import { UserService } from '../user.service';
import { UtilisateurService } from '../utilisateur.service';
import * as moment from 'moment';
import { IPoste } from 'src/app/model/poste.model';
import { PosteService } from '../poste/poste.service';

@Component({
  selector: 'app-modifier-utilisateur',
  templateUrl: './modifier-utilisateur.component.html',
  styleUrls: ['./modifier-utilisateur.component.css']
})
export class ModifierUtilisateurComponent implements OnInit {

  reqSub: Subscription;
  userAccount: IUserAccount;
  isSpinning = false;
  iduserAccount;

   postes: IPoste[];
  // cours: ICours[];

  // listOfSelectedValue: any[] = [];
  // matiere: IMatiere;

  constructor(private actRoute: ActivatedRoute,
    private utilisateurService: UtilisateurService,
    private userService: UserService,
    private posteService: PosteService,
    private router: Router,
    private authService: AuthService,
    private ms: NzMessageService) { }

  ngOnInit(): void {
    this.searchUtilisateurId();
    this.loadPoste();
  }


  // Search Utilisateur Id
  searchUtilisateurId() {
    this.iduserAccount = this.actRoute.snapshot.paramMap.get('id');
    this.isSpinning = true;
    this.reqSub = this.utilisateurService.find(this.iduserAccount).finally(() => {
    }).subscribe(res => {
      this.userAccount = res.body;
      this.isSpinning = false;
    }, error => {
      console.log('ERROR HERE =>', error);
    });
  }


   // Switch to List Utilisateur
   onSwitchToListUtilisateur() {
    this.router.navigate(['liste-utilisateur']);
  }



  // Submit Update Utilisateur
  onSubmitUpdateProfesseur(utilisateurpdateForm: NgForm) {
    this.isSpinning = true;
    const tmpUtilisateur: UserAccount = utilisateurpdateForm.value;
    tmpUtilisateur.lastModifiedBy = this.authService.getConnectedUser().sub;
    tmpUtilisateur.lastModifiedDate = moment();
    tmpUtilisateur.createdBy = this.authService.getConnectedUser().sub;
    tmpUtilisateur.createdDate = moment();
    tmpUtilisateur.code = utilisateurpdateForm.value.code;
    tmpUtilisateur.nom = utilisateurpdateForm.value.nom;
    tmpUtilisateur.prenom = utilisateurpdateForm.value.prenom;
    tmpUtilisateur.sexe = utilisateurpdateForm.value.sexe;
    tmpUtilisateur.adresse = utilisateurpdateForm.value.adresse;
    tmpUtilisateur.tlf = utilisateurpdateForm.value.tlf;
    tmpUtilisateur.email = utilisateurpdateForm.value.email;
    tmpUtilisateur.typeCompte = UserAccountType.ADMINISTRATION;
    tmpUtilisateur.user = utilisateurpdateForm.value.user;
    tmpUtilisateur.poste = utilisateurpdateForm.value.poste;
    this.reqSub = this.utilisateurService.update(tmpUtilisateur).finally(() => {
    }).subscribe(res => {
      this.ms.success('Utilisateur Modifié');
      this.onSwitchToListUtilisateur();
      this.isSpinning = false;
    }, error => {
      console.log('ERROR HERE ===>', error);
      this.ms.error('Erreur, Utilisateur Non Modifié');
    });
  }



  loadPoste() {
    this.reqSub = this.posteService.query().finally(() => {
    }).subscribe(res => {
      this.postes = res.body;
      //console.log('COURS', this.matieres);
    }, error => {

    });
  }



  compareWithEntity(param1: any, param2: any): boolean{
    if (param1 && param2){
      return param1.id === param2.id;
    } else {
      return false;
    }
  }


}
