import { Component, OnInit } from '@angular/core';
import {Subscription} from 'rxjs';
import {ISection, Section} from '../../../../model/section.model';
import {IPoste, Poste} from '../../../../model/poste.model';
import {NzMessageService, NzModalService} from 'ng-zorro-antd';
import {Router} from '@angular/router';
import {AuthService} from '../../../../auth/auth.service';
import {PosteService} from '../poste.service';
import {NgForm} from '@angular/forms';
import * as moment from 'moment';
import {IPermission, Permission} from '../../../../model/permission.model';
import {PermissionService} from '../../permission.service';

@Component({
  selector: 'app-liste-poste',
  templateUrl: './liste-poste.component.html',
  styleUrls: ['./liste-poste.component.css']
})
export class ListePosteComponent implements OnInit {

  isVisible = false;
  req: Subscription;
  postes: IPoste[];
  isSpinning = false;
  countNumber: number;

  isLoading = false;
  // tplModalButtonLoading = false;

  searchValue = '';
  visible = false;
  ipermission: IPermission;
  selectedRow: number;
  currentPoste: IPoste;


  iSUpdatingSuperAdmin = false;
  iSUpdatingAcceuil = false;
  iSUpdatingPaiement = false;
  iSUpdatingInscription = false;
  iSUpdatingProfesseur = false;
  iSUpdatingUtilisateur = false;
  iSUpdatingAnneeAcademique = false;
  iSUpdatingParametre = false;
  iSUpdatingClasse = false;
  iSUpdatingMatiere = false;
  iSUpdatingNote = false;
  iSUpdatingResultats = false;
  iSUpdatingPoste = false;
  iSUpdatingPermission = false;
  iSUpdatingPromotion = false;
  iSUpdatingCours = false;
  iSUpdatingHoraire = false;

  loginError;

  constructor(private modalService: NzModalService,
              private router: Router,
              private authService: AuthService,
              private permissionService: PermissionService,
              private ms: NzMessageService,
              private posteService: PosteService) {
  }


  ngOnInit(): void {
    this.loadAllPoste();
    this.onLoad();
  }


  // Load All Poste
  loadAllPoste() {
    this.isSpinning = true;
    // if (this.authService.isSuperAdmin()) {
    this.req = this.posteService.query().finally(() => {

    }).subscribe(res => {
      this.postes = res.body;
      this.isSpinning = false;

    }, error => {
      console.log('ERROR HERE', error);
    });
    //  }
  }


  onLoad() {
    this.posteService.query().subscribe(resp => {
      this.postes = resp.body;
      if (this.postes.length > 0 && !this.ipermission) {
        this.ipermission = this.postes[0].permission;
        this.setSelectedRow(this.postes[0]);
        console.log('PERMISSIONS===>', resp.body);
        console.log('PERMISSIONS 2===>', this.ipermission = this.postes[0].permission);

      }
    });
  }


  onChangePermission() {
    this.isSpinning = true;
    this.ipermission.createdBy = this.authService.getConnectedUser().sub;
    this.ipermission.createdDate = moment();
    this.ipermission.lastModifiedBy = this.authService.getConnectedUser().sub;
    this.ipermission.lastModifiedDate = moment();
    this.permissionService.update(this.ipermission).subscribe(resp => {
      this.isSpinning = false;
      this.ipermission = resp.body;
      console.log('UPDATE HEREEEE', this.ipermission);
      console.log('--------------------------');
      console.log('UPDATE HEREEEE', this.ipermission.professeur);

      this.onLoad();
    }, error => {
      this.isSpinning = false;
      /*this.alert  = {
        type: 'danger',
        message: 'Erreur, ' + error.error.detail
      };*/
    });
  }


  setSelectedRow(poste: IPoste) {
    this.currentPoste = poste;
    this.selectedRow = poste.id;
    this.ipermission = poste.permission;
  }


  onSearch(f: NgForm) {
    this.isSpinning = true;
    const data = f.value;
    let nom = data.nom;
    let description = data.description;
    if (nom === undefined || nom === null) {
      nom = '';
    }
    if (description === undefined || description === null) {
      description = '';
    }
    this.posteService.findByParams(nom, description).subscribe(resp => {
      this.postes = resp.body;
      this.isSpinning = false;
      if (this.postes.length > 0) {
        this.ipermission = this.postes[0].permission;
        this.setSelectedRow(this.postes[0]);
      } else {
        this.ipermission = undefined;
      }
    }, error => {
      this.isSpinning = false;
      /* this.alert  = {
         type: 'danger',
         message: 'Erreur, ' + error.error.detail
       };*/
    });
  }


  onSave(f: NgForm) {
    this.isSpinning = true;
    const poste: IPoste = f.value;
    poste.createdBy = this.authService.getConnectedUser().sub;
    poste.createdDate = moment();
    poste.lastModifiedBy = this.authService.getConnectedUser().sub;
    poste.lastModifiedDate = moment();
    poste.permission = new Permission();
    poste.permission.createdBy = this.authService.getConnectedUser().sub;
    poste.permission.createdDate = moment();
    poste.permission.lastModifiedDate = this.authService.getConnectedUser().sub;
    poste.permission.lastModifiedDate = moment();
    poste.permission.acceuil = f.value.acceuil;
    poste.permission.superAdmin = f.value.superAdmin;
    poste.permission.inscription = f.value.inscription;
    poste.permission.matiere = f.value.matiere;
    poste.permission.poste = f.value.poste;
    poste.permission.professeur = f.value.professeur;
    poste.permission.anneeAcademique = f.value.anneeAcademique;
    poste.permission.paiement = f.value.paiement;
    poste.permission.parametre = f.value.parametre;
    poste.permission.note = f.value.note;
    poste.permission.utilisateur = f.value.utilisateur;
    poste.permission.classe = f.value.classe;
    poste.permission.admin = f.value.admin;
    poste.permission.section = f.value.section;
    poste.permission.devoir = f.value.devoir;


    this.posteService.create(poste).subscribe(resp => {
      this.isSpinning = false;
      // this.alert = null;
      this.onLoad();
      // this.onHideFormEditor();
    }, error => {
      if(error.status == '500'){
        this.loginError = 'Désolé, Ce Poste Existe Déjà';
        error = this.loginError;
        this.ms.error(error);
      }else{
        this.loginError = 'Désolé, Ce Poste N\'est pas enregistré';
        error = this.loginError;
        this.ms.error(error);
      }
      this.isSpinning = false;
      /* this.alert = {
         type: 'danger',
         message: 'Erreur, ' + error.error.detail
       };*/
    });
  }


 
  onDelete(id) {
      this.isSpinning = true;
      this.posteService.delete(id)
        .subscribe(res => {
          this.isSpinning = false;
          this.postes = [];
          this.ipermission = {};
          this.onLoad();
        }, error => {
          if(error.status == '500'){
            this.loginError = 'Désolé, Ce Poste ne peut pas supprimé';
            error = this.loginError;
            this.ms.error(error);
          }else{
            this.loginError = 'Désolé, Ce Poste N\'est pas supprimé';
            error = this.loginError;
            this.ms.error(error);
          }
          
          this.isSpinning = false;
          /* this.alert = {
             type: 'danger',
             message: 'Erreur, ' + err.error.detail
           };*/
        });
    
  }


  onSubmitFormPoste(fPoste: NgForm) {
    this.isLoading = true;
    const formPoste: IPoste = fPoste.value;
    formPoste.createdBy = this.authService.getConnectedUser().sub;
    formPoste.createdDate = moment();
    formPoste.lastModifiedBy = this.authService.getConnectedUser().sub;
    formPoste.lastModifiedDate = moment();
    formPoste.nom = fPoste.value.nom;
    formPoste.description = fPoste.value.description;

    this.posteService.create(formPoste).finally(() => {
    }).subscribe(res => {
      this.isLoading = false;
      this.ms.success('Poste enregistré avec succès');
      this.onLoad();
      // this.sectionCount();

      console.log('ERROR HERE', formPoste);
    }, error => {
      this.ms.error('Désolé, Poste N\'est pas enregistré');
      console.log('ERROR HERE', error);
    });
  }


  onUpdatePoste(pst: Poste) {
    this.router.navigate(['modifier-poste', pst.id]);
  }


  handleOk(): void {
    this.modalService.closeAll();
    this.onLoad();
  }

  handleCancel(): void {
    this.isVisible = false;
  }

  showModal(): void {
    this.isVisible = true;
  }


  open(): void {
    this.visible = true;
  }

  close(): void {
    this.visible = false;
  }


  reset(): void {
    this.searchValue = '';
    // this.search();
    this.onLoad();
  }


  onDetailToggle(event) {
  }


  /*search(): void {
    this.visible = false;
    this.poste = this.poste.filter((item: IPoste) => item.nom.indexOf(this.searchValue) !== -1);
  }*/




  onClickAcceuil(row: IPoste) {
    const perms: IPermission = row.permission;
    perms.professeur = !perms.professeur;
    this.iSUpdatingProfesseur = true;
    row.permission = perms;
    this.posteService.update(row).finally(() => {
      this.iSUpdatingProfesseur = false;
    }).subscribe(res => {
     // this.toggleExpandRow(res.body);
    }, err => {
      console.log(err);
    });
  }

}
