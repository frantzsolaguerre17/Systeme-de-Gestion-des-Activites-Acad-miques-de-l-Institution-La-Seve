import { Component, OnInit } from '@angular/core';
import {Subscription} from 'rxjs';
import {IMatiere, Matiere} from '../../../../model/matiere.model';
import {IClasse} from '../../../../model/classe.model';
import {IAnneeAcademique} from '../../../../model/annee-academique.model';
import {IPromotion, Promotion} from '../../../../model/promotion.model';
import {ActivatedRoute, Router} from '@angular/router';
import {MatiereService} from '../../matiere/matiere.service';
import {ClasseService} from '../../classe/classe.service';
import {AuthService} from '../../../../auth/auth.service';
import {NzMessageService} from 'ng-zorro-antd';
import {PromotionService} from '../promotion.service';
import {AnneeAcademiqueService} from '../../annee-academique/annee-academique.service';
import {NgForm} from '@angular/forms';
import * as moment from 'moment';

@Component({
  selector: 'app-modifier-promotion',
  templateUrl: './modifier-promotion.component.html',
  styleUrls: ['./modifier-promotion.component.css']
})
export class ModifierPromotionComponent implements OnInit {

  reqSub: Subscription;
  promotion: IPromotion;
  isSpinning = false;
  idMatiere;

  anneeAcademiques: IAnneeAcademique[];

  constructor(private actRoute: ActivatedRoute,
              private promotionService: PromotionService,
              private router: Router,
              private anneeAcademiqueService: AnneeAcademiqueService,
              private authService: AuthService,
              private ms: NzMessageService) { }

  ngOnInit(): void {
    this.searchPromotionId();
    this.loadAnneeAcademique();
  }



  // Search Promotion Id
  searchPromotionId() {
    this.idMatiere = this.actRoute.snapshot.paramMap.get('id');

    this.isSpinning = true;
    this.reqSub = this.promotionService.find(this.idMatiere).finally(() => {
    }).subscribe(res => {
      this.promotion = res.body;
      this.isSpinning = false;

    }, error => {
      console.log('ERROR HERE =>', error);
    });
  }


  // Switch to List Promotion
  onSwitchToListPromotion() {
    this.router.navigate(['liste-promotion']);
  }


  // Submit Update Promotion
  onSubmitUpdatePromotion(promotionUpdateForm: NgForm) {
    this.isSpinning = true;
    const tmpPromotion: Promotion = promotionUpdateForm.value;
    tmpPromotion.lastModifiedBy = this.authService.getConnectedUser().sub;
    tmpPromotion.lastModifiedDate = moment();
    tmpPromotion.createdBy = this.authService.getConnectedUser().sub;
    tmpPromotion.createdDate = moment();
    tmpPromotion.decription = promotionUpdateForm.value.decription;
    tmpPromotion.anneeAcademiqueDebut.description = promotionUpdateForm.value.anneeAcademiqueDebut.description;
    tmpPromotion.anneeAcademiqueFin.description = promotionUpdateForm.value.anneeAcademiqueFin.description;

    this.reqSub = this.promotionService.update(tmpPromotion).finally(() => {
    }).subscribe(res => {
      this.ms.success('Promotion Modifié');
      this.onSwitchToListPromotion();
      this.isSpinning = false;
    }, error => {
      console.log('ERROR HERE ===>', error);
      this.ms.error('Erreur, Promotion Non Modifié');
    });
  }


  loadAnneeAcademique() {
    this.reqSub = this.anneeAcademiqueService.query().finally(() => {
    }).subscribe(res => {
      this.anneeAcademiques = res.body;
      // console.log('MANUF', this.classeId);
    }, error => {

    });
  }


  compareWithEntity(param1: any, param2: any): boolean{
    if(param1 && param2){
      return  param1.id === param2.id;
    }else {
      return false;
    }
  }

}
