import { Component, OnInit } from '@angular/core';
import {Subscription} from 'rxjs';
import {NzMessageService, NzModalRef, NzModalService} from 'ng-zorro-antd';
import {IClasse} from '../../../../model/classe.model';
import {IAnneeAcademique} from '../../../../model/annee-academique.model';
import {Router} from '@angular/router';
import {AuthService} from '../../../../auth/auth.service';
import {ClasseService} from '../../classe/classe.service';
import {MatiereService} from '../../matiere/matiere.service';
import {AnneeAcademiqueService} from '../../annee-academique/annee-academique.service';
import {PromotionService} from '../promotion.service';
import {ISection, Section} from '../../../../model/section.model';
import {NgForm} from '@angular/forms';
import * as moment from 'moment';
import {IPromotion, Promotion} from '../../../../model/promotion.model';

@Component({
  selector: 'app-list-promotion',
  templateUrl: './list-promotion.component.html',
  styleUrls: ['./list-promotion.component.css']
})
export class ListPromotionComponent implements OnInit {

  req: Subscription;
  tplModal: NzModalRef;

  htmlModalVisible = false;
  isLoading = false;
  tplModalButtonLoading = false;
  disabled = false;
  isVisible = false;
  isSpinning = false;
  visible = false;

  countNumber: number;
  searchValue = '';

  promotion: any[];
  anneeeacademiques: IAnneeAcademique[];

  constructor(private modalService: NzModalService,
              private router: Router,
              private authService: AuthService,
              private ms: NzMessageService,
              private anneeAcademiqueService: AnneeAcademiqueService,
              private promotionService: PromotionService) { }


  ngOnInit(): void {
    this.loadAllPromotion();
    this.loadAnneeAcademique();
    // this.promotionCount();
  }


  // Load All Promotion
  loadAllPromotion() {
    this.isSpinning = true;
    // if (this.authService.isSuperAdmin()) {
    this.req = this.promotionService.query().finally(() => {
    }).subscribe(res => {
      this.promotion = res.body;
      this.countNumber = this.promotion.length;
      this.isSpinning = false;

    }, error => {
      console.log('ERROR HERE', error);
    });
    //  }
  }



  /*onSubmitFormPromotion(fPromotion: NgForm) {
    this.isLoading = true;
    const formPromotion: IPromotion = fPromotion.value;
    formPromotion.createdBy = this.authService.getConnectedUser().sub;
    formPromotion.createdDate = moment();
    formPromotion.lastModifiedBy = this.authService.getConnectedUser().sub;
    formPromotion.lastModifiedDate = moment();
    formPromotion.anneeAcademiqueDebutId.toString() = fPromotion.value.anneeacademique.description;
    formPromotion.decription = fPromotion.value.decription;

    this.promotionService.create(formPromotion).finally(() => {
    }).subscribe(res => {
      this.isLoading = false;
      this.ms.success('Promotion enregistré avec succès');
      this.loadAllPromotion();
      // this.sectionCount();

      console.log('ERROR HERE', formPromotion);
    }, error => {
      this.ms.error('Désolé, Promotion N\'est pas enregistré');
      console.log('ERROR HERE', error);
    });
  }*/



  onUpdatePromotion(prom: Promotion) {
    this.router.navigate(['modifier-promotion', prom.id]);
  }



  onNewPromotion() {
    this.router.navigate(['nouvelle-promotion']);
  }



  loadAnneeAcademique(){
    this.req = this.anneeAcademiqueService.query().finally(() => {

    }).subscribe(res => {
      this.anneeeacademiques = res.body;
    }, error => {

    });
  }


  // Count Number Promotion
  /*promotionCount() {
    this.req = this.promotionService.getPromotionCount().finally(() => {
    }).subscribe(res => {
      this.countNumber = res.body;
      console.log('Promotion COUNT', this.countNumber);
    }, error => {
      console.log('ERROR', error);
    });

  }*/



  handleOk(): void {
    this.modalService.closeAll();
    this.loadAllPromotion();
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
    this.loadAllPromotion();
  }

  /*search(): void {
    this.visible = false;
    this.promotion = this.promotion.filter((item: IPromotion) => item.anneeAcademiqueDebut.description.indexOf(this.searchValue) !== -1);
  }*/

}
