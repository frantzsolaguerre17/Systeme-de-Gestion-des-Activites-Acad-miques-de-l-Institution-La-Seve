import { Component, OnInit } from '@angular/core';
import {Subscription} from 'rxjs';
import {IMatiere, Matiere} from '../../../../model/matiere.model';
import {ActivatedRoute, Router} from '@angular/router';
import {MatiereService} from '../matiere.service';
import {AuthService} from '../../../../auth/auth.service';
import {NzMessageService} from 'ng-zorro-antd';
import {NgForm} from '@angular/forms';
import * as moment from 'moment';
import {IClasse} from '../../../../model/classe.model';
import {ClasseService} from '../../classe/classe.service';


@Component({
  selector: 'app-modifier-matiere',
  templateUrl: './modifier-matiere.component.html',
  styleUrls: ['./modifier-matiere.component.css']
})
export class ModifierMatiereComponent implements OnInit {

  reqSub: Subscription;
  matiere: IMatiere;
  isSpinning = false;
  idMatiere;

  classes: IClasse[];


  constructor(private actRoute: ActivatedRoute,
              private matiereService: MatiereService,
              private router: Router,
              private classeService: ClasseService,
              private authService: AuthService,
              private ms: NzMessageService) {
  }

  ngOnInit(): void {
    this.searchMatiereId();
    this.loadClasse();
  }


  // Search Matiere Id
  searchMatiereId() {
    this.idMatiere = this.actRoute.snapshot.paramMap.get('id');

    this.isSpinning = true;
    this.reqSub = this.matiereService.find(this.idMatiere).finally(() => {
    }).subscribe(res => {
      this.matiere = res.body;
      this.isSpinning = false;

    }, error => {
      console.log('ERROR HERE =>', error);
    });
  }


  // Switch to List Matiere
  onSwitchToListMatiere() {
    this.router.navigate(['liste-matiere']);
  }


  // Submit Update Matiere
  onSubmitUpdateMatiere(matiereUpdateForm: NgForm) {
    this.isSpinning = true;
    const tmpMatiere: Matiere = matiereUpdateForm.value;
    tmpMatiere.lastModifiedBy = this.authService.getConnectedUser().sub;
    tmpMatiere.lastModifiedDate = moment();
    tmpMatiere.createdBy = this.authService.getConnectedUser().sub;
    tmpMatiere.createdDate = moment();
    tmpMatiere.code = matiereUpdateForm.value.code;
    tmpMatiere.nom = matiereUpdateForm.value.nom;
    tmpMatiere.maximum = matiereUpdateForm.value.maximum;
    tmpMatiere.classe.nom = matiereUpdateForm.value.classe.nom;
    this.reqSub = this.matiereService.update(tmpMatiere).finally(() => {
    }).subscribe(res => {
      this.ms.success('Matiere Modifié');
      this.onSwitchToListMatiere();
      this.isSpinning = false;
    }, error => {
      console.log('ERROR HERE ===>', error);
      this.ms.error('Erreur, Matiere Non Modifié');
    });
  }

  loadClasse() {
    this.reqSub = this.classeService.query().finally(() => {

    }).subscribe(res => {
      this.classes = res.body;
      // console.log('MANUF', this.classeId);
    }, error => {

    });
  }
}
