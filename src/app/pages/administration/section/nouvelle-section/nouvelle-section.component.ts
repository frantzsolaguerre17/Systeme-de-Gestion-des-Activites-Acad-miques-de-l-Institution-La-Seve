import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { NzMessageService } from 'ng-zorro-antd';
import { Subscription } from 'rxjs';
import { AuthService } from 'src/app/auth/auth.service';
import { ISection, Section } from 'src/app/model/section.model';
import { SectionService } from '../section.service';
import * as moment from 'moment';
import { NgForm } from '@angular/forms';

@Component({
  selector: 'app-nouvelle-section',
  templateUrl: './nouvelle-section.component.html',
  styleUrls: ['./nouvelle-section.component.css']
})
export class NouvelleSectionComponent implements OnInit {

  disabled = false;

  isVisible = false;
  req: Subscription;
  section: ISection[];
  isSpinning = false;
  countNumber: number;

  isLoading = false;

  searchValue = '';
  visible = false;

  constructor(private router: Router,
    private authService: AuthService,
    private ms: NzMessageService,
    private sectionService: SectionService) { }

  ngOnInit(): void {
    this.loadAllSection();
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
      this.onListSection();
      this.loadAllSection();

      console.log('ERROR HERE', formSection);
    }, error => {
      this.ms.error('Désolé, Section N\'est pas enregistré');
      console.log('ERROR HERE', error);
    });
  }


  onUpdateSection(sect: Section) {
    this.router.navigate(['modifier-section', sect.id]);
  }


  onListSection(){
    this.router.navigate(['liste-section']);

  }


}
