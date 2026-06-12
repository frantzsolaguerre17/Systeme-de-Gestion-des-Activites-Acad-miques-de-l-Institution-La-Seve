import { Component, OnInit } from '@angular/core';
import {Subscription} from 'rxjs';
import {ActivatedRoute, Router} from '@angular/router';
import {AuthService} from '../../../../auth/auth.service';
import {NzMessageService} from 'ng-zorro-antd';
import {SectionService} from '../section.service';
import {ISection, Section} from '../../../../model/section.model';
import {NgForm} from '@angular/forms';
import * as moment from 'moment';

@Component({
  selector: 'app-modifier-section',
  templateUrl: './modifier-section.component.html',
  styleUrls: ['./modifier-section.component.css']
})
export class ModifierSectionComponent implements OnInit {

  reqSub: Subscription;
  section: ISection;
  isSpinning = false;
  idSection;

  constructor(private actRoute: ActivatedRoute,
              private sectionService: SectionService,
              private router: Router,
              private authService: AuthService,
              private ms: NzMessageService) { }

  ngOnInit(): void {
    this.searchSectionId();
  }


  // Search Section Id
  searchSectionId() {
    this.idSection = this.actRoute.snapshot.paramMap.get('id');

    this.isSpinning = true;
    this.reqSub = this.sectionService.find(this.idSection).finally(() => {
    }).subscribe(res => {
      this.section = res.body;
      this.isSpinning = false;

    }, error => {
      console.log('ERROR HERE =>', error);
    });
  }


  // Switch to List Section
  onSwitchToListSection() {
    this.router.navigate(['liste-section']);
  }


  // Submit Update Section
  onSubmitUpdateClasse(sectionUpdateForm: NgForm) {
    this.isSpinning = true;
    const tmpSection: Section = sectionUpdateForm.value;
    tmpSection.lastModifiedBy = this.authService.getConnectedUser().sub;
    tmpSection.lastModifiedDate = moment();
    tmpSection.createdBy = this.authService.getConnectedUser().sub;
    tmpSection.createdDate = moment();
    tmpSection.nom = sectionUpdateForm.value.nom;
    this.reqSub = this.sectionService.update(tmpSection).finally(() => {
    }).subscribe(res => {
      this.ms.success('Section Modifié');
      this.onSwitchToListSection();
      this.isSpinning = false;
    }, error => {
      this.ms.error('Erreur, Section Non Modifié');
    });
  }


}
