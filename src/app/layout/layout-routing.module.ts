import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import {AcceuilComponent} from '../pages/acceuil/acceuil/acceuil.component';
import {ListeProfesseurComponent} from '../pages/professeur/liste-professeur/liste-professeur.component';
import {NouveauProfesseurComponent} from '../pages/professeur/nouveau-professeur/nouveau-professeur.component';
import {ModifierProfesseurComponent} from '../pages/professeur/modifier-professeur/modifier-professeur.component';
import {ListeUtilisateurComponent} from '../pages/utilisateur/liste-utilisateur/liste-utilisateur.component';
import {NouveauUtilisateurComponent} from '../pages/utilisateur/nouveau-utilisateur/nouveau-utilisateur.component';
import {NotFoundComponent} from '../pages/not-found/not-found.component';
import {NouvelleAnneeAcademiqueComponent} from '../pages/administration/annee-academique/nouvelle-annee-academique/nouvelle-annee-academique.component';
import {ListAnneeAcademiqueComponent} from '../pages/administration/annee-academique/list-annee-academique/list-annee-academique.component';
import {ModifierAnneeAcademiqueComponent} from '../pages/administration/annee-academique/modifier-annee-academique/modifier-annee-academique.component';
import {ListClasseComponent} from '../pages/administration/classe/list-classe/list-classe.component';
import {NouvelleClasseComponent} from '../pages/administration/classe/nouvelle-classe/nouvelle-classe.component';
import {ModifierClasseComponent} from '../pages/administration/classe/modifier-classe/modifier-classe.component';
import {InscriptionComponent} from '../pages/eleve/inscription/inscription.component';
import {ListEleveComponent} from '../pages/eleve/list-eleve/list-eleve.component';
import {ModifierEleveComponent} from '../pages/eleve/modifier-eleve/modifier-eleve.component';
import {ModifierUtilisateurComponent} from '../pages/utilisateur/modifier-utilisateur/modifier-utilisateur.component';
import {ListPaiementComponent} from '../pages/economat/list-paiement/list-paiement.component';
import {NouveauPaiementComponent} from '../pages/economat/nouveau-paiement/nouveau-paiement.component';
import {ModifierPaiementComponent} from '../pages/economat/modifier-paiement/modifier-paiement.component';
import {ListNoteComponent} from '../pages/eleve/note/list-note/list-note.component';
import {NouvelleNoteComponent} from '../pages/eleve/note/nouvelle-note/nouvelle-note.component';
import {ModifierNoteComponent} from '../pages/eleve/note/modifier-note/modifier-note.component';
import {ResultatComponent} from '../pages/eleve/resultat/resultat.component';
import {ListParametrePaiementComponent} from '../pages/parametre/parametre-paiement/list-parametre-paiement/list-parametre-paiement.component';
import {NouveauParametrePaiementComponent} from '../pages/parametre/parametre-paiement/nouveau-parametre-paiement/nouveau-parametre-paiement.component';
import {ModifierParametrePaiementComponent} from '../pages/parametre/parametre-paiement/modifier-parametre-paiement/modifier-parametre-paiement.component';
import {ListPromotionComponent} from '../pages/administration/promotion/list-promotion/list-promotion.component';
import {NouvellePromotionComponent} from '../pages/administration/promotion/nouvelle-promotion/nouvelle-promotion.component';
import {ModifierPromotionComponent} from '../pages/administration/promotion/modifier-promotion/modifier-promotion.component';
import {NouvelleMatiereComponent} from '../pages/administration/matiere/nouvelle-matiere/nouvelle-matiere.component';
import {ListMatiereComponent} from '../pages/administration/matiere/list-matiere/list-matiere.component';
import {ModifierMatiereComponent} from '../pages/administration/matiere/modifier-matiere/modifier-matiere.component';
import {ListePosteComponent} from '../pages/utilisateur/poste/liste-poste/liste-poste.component';
import {ListeSectionComponent} from '../pages/administration/section/liste-section/liste-section.component';
import {NouvelleSectionComponent} from '../pages/administration/section/nouvelle-section/nouvelle-section.component';
import {ModifierSectionComponent} from '../pages/administration/section/modifier-section/modifier-section.component';
import {DetailInformationProfesseurComponent} from '../pages/professeur/detail-information-professeur/detail-information-professeur.component';
import {ProgrammationHoraireComponent} from '../pages/administration/horaire/programmation-horaire/programmation-horaire.component';
import {ListeHoraireComponent} from '../pages/administration/horaire/liste-horaire/liste-horaire.component';
import {DetailEleveComponent} from '../pages/eleve/detail-eleve/detail-eleve.component';
import {ListCoursComponent} from '../pages/administration/cours/list-cours/list-cours.component';
import {NouveauCoursComponent} from '../pages/administration/cours/nouveau-cours/nouveau-cours.component';
import {ModifierCoursComponent} from '../pages/administration/cours/modifier-cours/modifier-cours.component';
import {ListeDevoirComponent} from '../pages/devoir/liste-devoir/liste-devoir.component';
import {NouveauProgrammationHoraireComponent} from "../pages/administration/horaire/nouveau-programmation-horaire/nouveau-programmation-horaire.component";
import { PaiementDetails } from '../model/paiement-details.model';
import { ModifierPosteComponent } from '../pages/utilisateur/poste/modifier-poste/modifier-poste.component';
import { ModifierProgrammationHoraireComponent } from '../pages/administration/horaire/modifier-programmation-horaire/modifier-programmation-horaire.component';
import { PaiementlogComponent } from '../pages/economat/paiementlog/paiementlog/paiementlog.component';


const routes: Routes = [

  {
   path: 'acceuil',
   component: AcceuilComponent
 },

  {
    path: 'liste-annee-academique',
    component: ListAnneeAcademiqueComponent
  },

 {
   path: 'nouvelle-annee-academique',
     component: NouvelleAnneeAcademiqueComponent
 },

  {
    path: 'modifier-annee-academique/:id',
    component: ModifierAnneeAcademiqueComponent
  },

 {
   path: 'liste-classe',
   component: ListClasseComponent
 },

 {
   path: 'nouvelle-classe',
   component: NouvelleClasseComponent
 },

  {
    path: 'modifier-classe/:id',
    component: ModifierClasseComponent
  },

 {
   path: 'inscription-eleve',
   component: InscriptionComponent
 },

 {
   path: 'nouvelle-inscription',
   component: InscriptionComponent
 },

  {
    path: 'liste-eleve',
    component: ListEleveComponent
  },

  {
    path: 'modifier-eleve/:id',
    component: ModifierEleveComponent
  },

  {
    path: 'detail-eleve/:id',
    component: DetailEleveComponent
  },

 {
   path: 'liste-matiere',
   component: ListMatiereComponent
 },

 {
   path: 'nouvelle-matiere',
   component: NouvelleMatiereComponent
 },

 {
   path: 'modifier-matiere/:id',
   component: ModifierMatiereComponent
 },

 {
   path: 'liste-professeur',
   component: ListeProfesseurComponent
 },

 {
   path: 'nouveau-professeur',
   component: NouveauProfesseurComponent
 },

 {
   path: 'modifier-professeur/:id',
   component: ModifierProfesseurComponent
 },


  {
    path: 'detail-information-professeur/:id',
    component: DetailInformationProfesseurComponent
  },

 {
   path: 'liste-utilisateur',
   component: ListeUtilisateurComponent
 },

  {
    path: 'nouveau-utilisateur',
    component: NouveauUtilisateurComponent
  },

  {
    path: 'modifier-utilisateur/:id',
    component: ModifierUtilisateurComponent
  },

 {
   path: 'liste-paiement',
   component: ListPaiementComponent
 },

 {
   path: 'nouveau-paiement',
   component: NouveauPaiementComponent
 },
 {
   path: 'modifier-payment/:id',
   component: ModifierPaiementComponent
 },

 {
   path: 'liste-note',
   component: ListNoteComponent
 },
 {
   path: 'nouvelle-note',
   component: NouvelleNoteComponent
 },

 {
   path: 'modifier-note/:id',
   component: ModifierNoteComponent
 },

  {
    path: 'resultat',
    component: ResultatComponent
  },

  {
    path: 'liste-parametre-paiement',
    component: ListParametrePaiementComponent
  },

  {
    path: 'nouveau-parametre-paiement',
    component: NouveauParametrePaiementComponent
  },

  {
    path: 'modifier-parametre-paiement/:id',
    component: ModifierParametrePaiementComponent
  },

  {
    path: 'liste-promotion',
    component: ListPromotionComponent
  },

  {
    path: 'nouvelle-promotion',
    component: NouvellePromotionComponent
  },

  {
    path: 'modifier-promotion/:id',
    component: ModifierPromotionComponent
  },

  {
    path: 'liste-poste',
    component: ListePosteComponent
  },

  {
    path: 'modifier-poste/:id',
    component: ModifierPosteComponent
  },

  {
    path: 'nouvelle-promotion',
    component: NouvellePromotionComponent
  },

  {
    path: 'modifier-promotion/:id',
    component: ModifierPromotionComponent
  },

  {
    path: 'liste-section',
    component: ListeSectionComponent
  },

  {
    path: 'nouvelle-section',
    component: NouvelleSectionComponent
  },

  {
    path: 'modifier-section/:id',
    component: ModifierSectionComponent
  },

  {
    path: 'liste-programmation-cours',
    component: ProgrammationHoraireComponent
  },

  {
    path: 'nouvelle-programmation-cours',
    component: NouveauProgrammationHoraireComponent
  },

  {
    path: 'cours-detail/:id',
    component: ListeHoraireComponent
  },

  {
    path: 'modifier-programmation-horaire/:id',
    component: ModifierProgrammationHoraireComponent
  },

 {
   path: 'liste-cours',
   component: ListCoursComponent
 },

  {
    path: 'nouveau-cours',
    component: NouveauCoursComponent
  },

  {
    path: 'modifier-cours',
    component: ModifierCoursComponent
  },

  {
    path: 'liste-devoir',
    component: ListeDevoirComponent
  },

  {
    path: 'newPaiement/:id',
    component: NouveauPaiementComponent
  },
  {
    path: 'paiementDetails/:id',
    component: PaiementDetails
  },

  {
    path: 'paiementLog/:id',
    component: PaiementlogComponent
  },

  {
    path: 'not-found',
    component: NotFoundComponent
  }
];

@NgModule({
 imports: [RouterModule.forChild(routes)],
 exports: [RouterModule]
})
export class LayoutRoutingModule { }
