import {Component, OnInit} from '@angular/core';
import {Subscription} from 'rxjs';
import {Matiere} from '../../../../model/matiere.model';
import {AnneeAcademique, IAnneeAcademique, StatutAnneeAcademique} from '../../../../model/annee-academique.model';
import {Router} from '@angular/router';
import {AuthService} from '../../../../auth/auth.service';
import {
  NzMessageService,
  NzModalRef,
  NzModalService,
  NzTableFilterFn,
  NzTableFilterList,
  NzTableSortFn,
  NzTableSortOrder
} from 'ng-zorro-antd';
import {AnneeAcademiqueService} from '../annee-academique.service';
import {NgForm} from '@angular/forms';
import * as moment from 'moment';
import { IClasse } from 'src/app/model/classe.model';


interface ColumnItem {
  nom: string;
  sortOrder?: NzTableSortOrder;
  sortFn?: NzTableSortFn;
  listOfFilter?: NzTableFilterList;
  filterFn?: NzTableFilterFn;
}


@Component({
  selector: 'app-list-annee-academique',
  templateUrl: './list-annee-academique.component.html',
  styleUrls: ['./list-annee-academique.component.css']
})
export class ListAnneeAcademiqueComponent implements OnInit {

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

  anneeAcademique: IAnneeAcademique;
  anneeAcademiques: IAnneeAcademique[];
  anneeAcad: IAnneeAcademique;

  switchValue = false;



  constructor(private modalService: NzModalService,
              private router: Router,
              private authService: AuthService,
              private ms: NzMessageService,
              private anneeAcademiqueService: AnneeAcademiqueService) { }



  listOfColumns: ColumnItem[] = [
    {
      nom: 'Créé par | Date Création',
    },
    {
      nom: 'Description',
      sortOrder: null,
      sortFn: (a: Matiere, b: Matiere) => a.code.localeCompare(b.nom),
      listOfFilter: [
        { text: 'Joe', value: 'Joe' },
        { text: 'Jim', value: 'Jim' }
      ],
      filterFn: (list: string[], item: Matiere) => list.some(name => item.nom.indexOf(name) !== -1)
    },

    {
      nom: 'Statut',
      sortOrder: null,
      sortFn: (a: AnneeAcademique, b: AnneeAcademique) => a.statut.localeCompare(b.statut),

      listOfFilter: [
        { text: 'Courant', value: 'COURANT' },
        { text: 'Inactif', value: 'INACTIF' }
      ],
      filterFn: (list: string[], item: AnneeAcademique) => list.some(name => item.statut.indexOf(name) !== -1)
    },

    {
      nom: 'Action',
    }
  ];


  trackByName(_: number, item: ColumnItem): string {
    return item.nom;
  }

  sortByAge(): void {
    this.listOfColumns.forEach(item => {
      if (item.nom === 'Code') {
        item.sortOrder = 'descend';
      } else {
        item.sortOrder = null;
      }
    });
  }



  ngOnInit(): void {
  //  this.anneeAcademiques = [];
    this.anneeAcademique = {};
    this.onLoad();
  }



     // Load All Annee Academique
     // loadAllAnneeAcademique() {
    // this.isSpinning = true;
    // if (this.authService.isSuperAdmin()) {
   // this.req = this.anneeAcademiqueService.query().finally( () => {

   // }).subscribe(res => {
    //  this.anneeAcademique = res.body;
    //  this.isSpinning = false;

      // this.total = this.matiere.length;
    //  console.log('DRUGS', this.anneeAcademique);

   // }, error => {
   //   console.log('ERROR HERE', error);
    // });
    //  }
  // }*\



  onSubmitFormAnneeAcademique(fAnneeAcademique: NgForm) {
    this.isLoading = true;
    const formAnneeAcademique: IAnneeAcademique = fAnneeAcademique.value;
    formAnneeAcademique.createdBy = this.authService.getConnectedUser().sub;
    formAnneeAcademique.createdDate = moment();
    formAnneeAcademique.lastModifiedBy = this.authService.getConnectedUser().sub;
    formAnneeAcademique.lastModifiedDate = moment();
    formAnneeAcademique.description = fAnneeAcademique.value.description;
    formAnneeAcademique.statut = fAnneeAcademique.value.statut;

    this.anneeAcademiqueService.create(formAnneeAcademique).finally(() => {
    }).subscribe(res => {
      this.isLoading = false;
      this.ms.success('Annee Academique enregistré avec succès');
      this.onLoad();
    //  this.loadAllAnneeAcademique();
      // this.matiereCount();
      console.log('ERROR HERE', formAnneeAcademique);
    }, error => {
      this.ms.error('Désolé, Annee Academique N\'est pas enregistré');
      console.log('ERROR HERE', error);
    });
  }



  // Count Number Annee Academique
  anneeAcademiqueCount() {
    this.req = this.anneeAcademiqueService.getAnneeAcademiqueCount().finally(() => {
    }).subscribe(res => {
      this.countNumber = res.body;
      console.log('Classe COUNT', this.countNumber);
    }, error => {
      console.log('ERROR', error);
    });

  }


  // Delete Annee Academique By id
  onDeleteAnneeAcademique(id: number) {
    this.anneeAcademiqueService.delete(id).finally(() => {

    }).subscribe(res => {
      this.ms.success('Annee Academique Supprimé ');
    //  this.loadAllAnneeAcademique();
      this.anneeAcademiqueCount();
    }, error => {
      this.ms.error('Not Deleted', error);

    });
  }


  onUpdateAnneeAcademique(anneeAcad: AnneeAcademique) {
    this.router.navigate(['modifier-annee-academique', anneeAcad.id]);
    // console.log('MANUFACTURER DATA', this.manufacturer);
  }

  // Switch to New AnneeAcademique
  onNewAnneeAcademique() {
    this.router.navigate(['nouvelle-annee-academique']);
  }


  onChangeStatus(ann: IAnneeAcademique){

    if (!this.isSpinning){
      this.isSpinning = true;
    }
    if (ann.statut === StatutAnneeAcademique.COURANT){
     // this.switchValue = false;
      ann.statut = StatutAnneeAcademique.INACTIF;
    } else {
      ann.statut = StatutAnneeAcademique.COURANT;
     // this.switchValue = true;
    }
    this.anneeAcademiqueService.update(ann).subscribe(resp => {
      this.onLoad();
      this.isSpinning = false;

    }, error => {
      this.isSpinning = false;
    });
  }


  onSearch(data: NgForm) {
    this.isSpinning = true;
    const storeData = data.value;
    let description = storeData.description;
    let statut = storeData.statut;
    if (description === undefined || description === null) {
      description = '';
    }
    if (statut === undefined || statut === null) {
      statut = '';
    }
    this.anneeAcademiqueService.getAllByParam(storeData.description, storeData.statut).subscribe(resp => {
        //  this.countNumber = resp.body;
        this.anneeAcademiques = resp.body;
        this.isSpinning = false;
      }, error => {
        console.log('ERROR HERE ===>', error)
        this.isSpinning = false;
        // this.toast('danger', error.error.detail);
      });
  }



  onLoad() {
    this.isSpinning = true;
    this.anneeAcademiqueService.query().
    subscribe(res => {
    this.anneeAcademiques = res.body;
    this.isSpinning = false;
    this.countNumber = this.anneeAcademiques.length;
    }, error => {
      this.anneeAcademiques = [];
    });
  }


}
