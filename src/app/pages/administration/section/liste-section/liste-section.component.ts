import { Component, OnInit } from '@angular/core';
import {Subscription} from 'rxjs';
import {Classe, IClasse} from '../../../../model/classe.model';
import {Router} from '@angular/router';
import {AuthService} from '../../../../auth/auth.service';
import {SectionService} from '../section.service';
import {NgForm} from '@angular/forms';
import * as moment from 'moment';
import {ISection, Section} from '../../../../model/section.model';
import {NzMessageService, NzModalRef, NzModalService} from 'ng-zorro-antd';

@Component({
  selector: 'app-liste-section',
  templateUrl: './liste-section.component.html',
  styleUrls: ['./liste-section.component.css']
})
export class ListeSectionComponent implements OnInit {

  tplModal: NzModalRef;
  tplModalButtonLoading = false;
  htmlModalVisible = false;
  disabled = false;

  isVisible = false;
  req: Subscription;
  section: ISection[];
  isSpinning = false;
  countNumber: number;

  isLoading = false;

  searchValue = '';
  visible = false;

  constructor(private modalService: NzModalService,
              private router: Router,
              private authService: AuthService,
              private ms: NzMessageService,
              private sectionService: SectionService) {

    /*const ref: NzModalRef = modalService.closeAll();
    ref.close(); // Or ref.destroy(); This dialog will be destroyed directly*/
  }

  ngOnInit(): void {
    this.loadAllSection();
   // this.sectionCount();
  }


  // Load All Section
  loadAllSection() {
    this.isSpinning = true;
    // if (this.authService.isSuperAdmin()) {
    this.req = this.sectionService.query().finally(() => {
    }).subscribe(res => {
      this.section = res.body;
      this.countNumber = this.section.length;
      this.isSpinning = false;

    }, error => {
      console.log('ERROR HERE', error);
    });
    //  }
  }


  onSubmitFormSection(fSection: NgForm) {
    this.isLoading = true;
    const formSection: ISection = fSection.value;
    formSection.createdBy = this.authService.getConnectedUser().sub;
    formSection.createdDate = moment();
    formSection.lastModifiedBy = this.authService.getConnectedUser().sub;
    formSection.lastModifiedDate = moment();
    formSection.nom = fSection.value.nom;

    this.sectionService.create(formSection).finally(() => {
    }).subscribe(res => {
      this.isLoading = false;
      this.ms.success('Section enregistré avec succès');
      this.loadAllSection();
      // this.sectionCount();

      console.log('ERROR HERE', formSection);
    }, error => {
      this.ms.error('Désolé, Section N\'est pas enregistré');
      console.log('ERROR HERE', error);
    });
  }


  onUpdateSection(sect: Section) {
    this.router.navigate(['modifier-section', sect.id]);
  }


  onNewSection() {
    this.router.navigate(['nouvelle-section']);
  }



  onSearch(data: NgForm) {
    const storeData = data.value;
    this.isSpinning = true;
    this.sectionService.getAllByParam
    (storeData.nom)
      .subscribe(resp => {
        //  this.countNumber = resp.body;
        this.section = resp.body;
        this.isSpinning = false;
      }, error => {
        this.isSpinning = false;
        // this.toast('danger', error.error.detail);
      });
  }



  /*// Count Number Section
   sectionCount() {
     this.req = this.sectionService.getSectionCount().finally(() => {
     }).subscribe(res => {
       this.countNumber = res.body;
     }, error => {
       console.log('ERROR', error);
     });

   }*/


  reset(): void {
    this.searchValue = '';
    this.search();
    this.loadAllSection();
  }

  

  search(): void {
    this.visible = false;
    this.section = this.section.filter((item: ISection) => item.nom.indexOf(this.searchValue) !== -1);
  }


}
