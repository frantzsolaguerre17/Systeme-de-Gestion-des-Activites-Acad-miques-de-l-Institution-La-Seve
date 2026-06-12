import { Component, OnInit } from '@angular/core';
import {NzMessageService, NzModalRef, NzModalService} from 'ng-zorro-antd';
import {Subscription} from 'rxjs';
import {Classe, IClasse} from '../../../../model/classe.model';
import {Router} from '@angular/router';
import {AuthService} from '../../../../auth/auth.service';
import {ClasseService} from '../classe.service';
import {NgForm} from '@angular/forms';
import * as moment from 'moment';
import {SectionService} from '../../section/section.service';
import {ISection} from '../../../../model/section.model';

@Component({
  selector: 'app-list-classe',
  templateUrl: './list-classe.component.html',
  styleUrls: ['./list-classe.component.css']
})
export class ListClasseComponent implements OnInit {

  tplModal: NzModalRef;
  tplModalButtonLoading = false;
  htmlModalVisible = false;
  disabled = false;

  isVisible = false;
  req: Subscription;
  // classe: any[];
  isSpinning = false;
  countNumber: number;

  // classes: IClasse[];
  isLoading = false;
  // tplModalButtonLoading = false;

  visible = false;
  clas: IClasse;

  searchValue = '';

  classes: IClasse[];
  classe: IClasse;
  // cours: ICours[];
  sections: ISection[];


  constructor(private modalService: NzModalService,
              private router: Router,
              private authService: AuthService,
              private ms: NzMessageService,
              private classeService: ClasseService,
              private sectionService: SectionService) { }


  ngOnInit(): void {
   // this.loadAllClasse();
   // this.classeCount();
    // this.loadAllSection();

    this.onLoad();

    this.classe = {};

  }




  onLoad() {
    this.classeService.query().subscribe(res => {
      this.classes = res.body;
      this.countNumber = this.classes.length;
    }, error => {
      this.classes = [];
    });
    this.sectionService.query().subscribe(resp => {
      this.sections = resp.body;
    }, error => {
      console.log(error);
    });
  }



  onSave(form: NgForm) {
    this.classe = form.value;
    this.classe.createdBy = this.authService.getConnectedUser().sub;
    this.classe.createdDate = moment();
    this.classe.lastModifiedBy = this.authService.getConnectedUser().sub;
    this.classe.lastModifiedDate = moment();
    this.classe.code = this.genarateCode(this.classe.nom);
     //this.loading = true;
    this.classeService.create(this.classe).subscribe(resp => {
      this.ms.success('Classe enregistré avec succès');
      this.onLoad();
      this.classe = {};

      // this.onHideFormEditor();
        //this.loading = false;
    }, err => {
      //  this.loading = false;
      // this.toast('danger', err.error.detail);
    });
    console.log(this.classe);
  }






  /*// Load All Matiere
  loadAllClasse() {
    this.isSpinning = true;
    // if (this.authService.isSuperAdmin()) {
    this.req = this.classeService.query().finally( () => {

    }).subscribe(res => {
      this.classe = res.body;
      this.isSpinning = false;

      // this.total = this.matiere.length;
      console.log('DRUGS', this.classe);

    }, error => {
      console.log('ERROR HERE', error);
    });
    //  }
  }*/


 /* // Load All Section
  loadAllSection() {
    this.isSpinning = true;
    // if (this.authService.isSuperAdmin()) {
    this.req = this.sectionService.query().finally( () => {

    }).subscribe(res => {
      this.sections = res.body;
      this.isSpinning = false;

      console.log('Section', this.sections);

    }, error => {
      console.log('ERROR HERE', error);
    });
    //  }
  }*/




  onSubmitFormClasse(fClasse: NgForm) {
    this.isLoading = true;
    const formClasse: IClasse = fClasse.value;
    formClasse.createdBy = this.authService.getConnectedUser().sub;
    formClasse.createdDate = moment();
    formClasse.lastModifiedBy = this.authService.getConnectedUser().sub;
    formClasse.lastModifiedDate = moment();
    formClasse.code = this.genarateCode(formClasse.nom);
    formClasse.nom = fClasse.value.nom;
    formClasse.section = fClasse.value.section;

    this.classeService.create(formClasse).finally(() => {
    }).subscribe(res => {
      this.isLoading = false;
      this.ms.success('Classe enregistré avec succès');
     // this.loadAllClasse();
      this.classeCount();

      console.log('ERROR HERE', formClasse);
    }, error => {
      this.ms.error('Désolé, Classe N\'est pas enregistré');
      console.log('ERROR HERE', error);
    });
  }


  genarateCode(nom: string): string {
    const rand = Math.floor(Math.random() * 999) + 1;
    return nom.substr(0, 3) + '-' + rand;
  }



  onUpdateClasse(clas: Classe) {
    this.router.navigate(['modifier-classe', clas.id]);
    // console.log('MANUFACTURER DATA', this.manufacturer);
  }


  onNewClasse() {
    this.router.navigate(['nouvelle-classe']);
  }



  // Count Number Classe
  classeCount() {
    this.req = this.classeService.getClasseCount().finally(() => {
    }).subscribe(res => {
      this.countNumber = res.body;
      console.log('MATIERE COUNT', this.countNumber);
    }, error => {
      console.log('ERROR', error);
    });

  }


  onSearch(data: NgForm) {
    const storeData = data.value;
    this.isSpinning = true;
    this.classeService.getAllByParam
    (storeData.code, storeData.nom)
      .subscribe(resp => {
        //  this.countNumber = resp.body;
        this.classes = resp.body;
        this.isSpinning = false;
      }, error => {
        this.isSpinning = false;
        // this.toast('danger', error.error.detail);
      });
  }


  reset(): void {
    this.searchValue = '';
   // this.search();
   // this.loadAllClasse();
  }

 /* search(): void {
    this.visible = false;
    this.classe = this.classe.filter((item: IClasse) => item.section?.nom.indexOf(this.searchValue) !== -1);
  }*/


  /*classeCount() {
    this.req = this.classeService.getMatiereCount().finally(() => {
    }).subscribe(res => {
      this.countNumber = res.body;
      console.log('MATIERE COUNT', this.countNumber);
    }, error => {
      console.log('ERROR', error);
    });
  }*/

}
