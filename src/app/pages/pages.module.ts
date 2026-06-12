import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PagesRoutingModule } from './pages-routing.module';
import { NouveauUtilisateurComponent } from './utilisateur/nouveau-utilisateur/nouveau-utilisateur.component';
import { ListeProfesseurComponent } from './professeur/liste-professeur/liste-professeur.component';
import { NouveauProfesseurComponent } from './professeur/nouveau-professeur/nouveau-professeur.component';
import { ModifierProfesseurComponent } from './professeur/modifier-professeur/modifier-professeur.component';
import { NotFoundComponent } from './not-found/not-found.component';
import { ListeUtilisateurComponent } from './utilisateur/liste-utilisateur/liste-utilisateur.component';
import {NgZorroAntdModule} from 'ng-zorro-antd';
import {FormsModule, ReactiveFormsModule} from '@angular/forms';
import { ModifierAnneeAcademiqueComponent } from './administration/annee-academique/modifier-annee-academique/modifier-annee-academique.component';
import { ListAnneeAcademiqueComponent } from './administration/annee-academique/list-annee-academique/list-annee-academique.component';
import { ListClasseComponent } from './administration/classe/list-classe/list-classe.component';
import { ModifierClasseComponent } from './administration/classe/modifier-classe/modifier-classe.component';
import { ListMatiereComponent } from './administration/matiere/list-matiere/list-matiere.component';
import { ListPromotionComponent } from './administration/promotion/list-promotion/list-promotion.component';
import { ModifierPromotionComponent } from './administration/promotion/modifier-promotion/modifier-promotion.component';
import { NouvellePromotionComponent } from './administration/promotion/nouvelle-promotion/nouvelle-promotion.component';
import { ModifierUtilisateurComponent } from './utilisateur/modifier-utilisateur/modifier-utilisateur.component';
import { ListPaiementComponent } from './economat/list-paiement/list-paiement.component';
import { ModifierPaiementComponent } from './economat/modifier-paiement/modifier-paiement.component';
import { NouveauPaiementComponent } from './economat/nouveau-paiement/nouveau-paiement.component';
import { NouvelleNoteComponent } from './eleve/note/nouvelle-note/nouvelle-note.component';
import { ModifierNoteComponent } from './eleve/note/modifier-note/modifier-note.component';
import { ListNoteComponent } from './eleve/note/list-note/list-note.component';
import { ResultatComponent } from './eleve/resultat/resultat.component';
import { InscriptionComponent } from './eleve/inscription/inscription.component';
import { ListEleveComponent } from './eleve/list-eleve/list-eleve.component';
import {ModifierEleveComponent} from './eleve/modifier-eleve/modifier-eleve.component';
import {NouvelleClasseComponent} from './administration/classe/nouvelle-classe/nouvelle-classe.component';
import {NouvelleAnneeAcademiqueComponent} from './administration/annee-academique/nouvelle-annee-academique/nouvelle-annee-academique.component';
import {AcceuilComponent} from './acceuil/acceuil/acceuil.component';
import {NouveauParametrePaiementComponent} from './parametre/parametre-paiement/nouveau-parametre-paiement/nouveau-parametre-paiement.component';
import {ListParametrePaiementComponent} from './parametre/parametre-paiement/list-parametre-paiement/list-parametre-paiement.component';
import {ModifierParametrePaiementComponent} from './parametre/parametre-paiement/modifier-parametre-paiement/modifier-parametre-paiement.component';
import {NouvelleMatiereComponent} from './administration/matiere/nouvelle-matiere/nouvelle-matiere.component';
import {ModifierMatiereComponent} from './administration/matiere/modifier-matiere/modifier-matiere.component';
import {ChartsModule} from 'ng2-charts';
import {TranslateModule} from '@ngx-translate/core';
import { ListePosteComponent } from './utilisateur/poste/liste-poste/liste-poste.component';
import { ModifierPosteComponent } from './utilisateur/poste/modifier-poste/modifier-poste.component';
import { NouveauPosteComponent } from './utilisateur/poste/nouveau-poste/nouveau-poste.component';
import { ListeDevoirComponent } from './devoir/liste-devoir/liste-devoir.component';
import { ModifierDevoirComponent } from './devoir/modifier-devoir/modifier-devoir.component';
import { NouveauDevoirComponent } from './devoir/nouveau-devoir/nouveau-devoir.component';
import { ListeHoraireComponent } from './administration/horaire/liste-horaire/liste-horaire.component';
import { NouveauHoraireComponent } from './administration/horaire/nouveau-horaire/nouveau-horaire.component';
import { ModifierHoraireComponent } from './administration/horaire/modifier-horaire/modifier-horaire.component';
import { ListeSectionComponent } from './administration/section/liste-section/liste-section.component';
import { NouvelleSectionComponent } from './administration/section/nouvelle-section/nouvelle-section.component';
import { ModifierSectionComponent } from './administration/section/modifier-section/modifier-section.component';
import {NgWizardModule} from 'ng-wizard';
import { DetailInformationProfesseurComponent } from './professeur/detail-information-professeur/detail-information-professeur.component';
import { ProgrammationHoraireComponent } from './administration/horaire/programmation-horaire/programmation-horaire.component';
import { ModifierProgrammationHoraireComponent } from './administration/horaire/modifier-programmation-horaire/modifier-programmation-horaire.component';
import {FormWizardModule} from 'angular-wizard-form/dist';
import {ArchwizardModule} from 'angular-archwizard';
import { EleveparanneeacademiqueComponent } from './eleve/eleveparanneeacademique/eleveparanneeacademique/eleveparanneeacademique.component';
import { DocumentEleveComponent } from './eleve/document-eleve/document-eleve/document-eleve.component';
import { DetailEleveComponent } from './eleve/detail-eleve/detail-eleve.component';
import { ListCoursComponent } from './administration/cours/list-cours/list-cours.component';
import { NouveauCoursComponent } from './administration/cours/nouveau-cours/nouveau-cours.component';
import { ModifierCoursComponent } from './administration/cours/modifier-cours/modifier-cours.component';
import { PaiementDetailsComponent } from './economat/paiementdetails/paiement-details/paiement-details.component';
import { MoyennesComponent } from './eleve/note/moyenne/moyennes/moyennes.component';
import { NouveauProgrammationHoraireComponent } from './administration/horaire/nouveau-programmation-horaire/nouveau-programmation-horaire.component';
import { PaiementlogComponent } from './economat/paiementlog/paiementlog/paiementlog.component';
import { PrintPaiementComponent } from './economat/print-paiement/print-paiement/print-paiement.component';


@NgModule({
  declarations: [NouveauUtilisateurComponent,
                 ListeProfesseurComponent,
                 NouveauProfesseurComponent,
                 ModifierProfesseurComponent,
                 ListMatiereComponent,
                 NouvelleMatiereComponent,
                 ModifierMatiereComponent,
                 ModifierEleveComponent,
                 ListClasseComponent,
                 NouvelleClasseComponent,
                 ListAnneeAcademiqueComponent,
                 NouvelleAnneeAcademiqueComponent,
                 AcceuilComponent,
                 NotFoundComponent,
                 ListeUtilisateurComponent,
                 NouveauParametrePaiementComponent,
                 ModifierParametrePaiementComponent,
                 ListParametrePaiementComponent,
                 ModifierAnneeAcademiqueComponent,
                 ListAnneeAcademiqueComponent,
                 ListClasseComponent,
                 ModifierClasseComponent,
                 ListMatiereComponent,
                 ListPromotionComponent,
                 ModifierPromotionComponent,
                 NouvellePromotionComponent,
                 ModifierUtilisateurComponent,
                 ListPaiementComponent,
                 ModifierPaiementComponent,
                 NouveauPaiementComponent,
                 NouvelleNoteComponent,
                 ModifierNoteComponent,
                 ListNoteComponent,
                 ResultatComponent,
                 InscriptionComponent,
                 ListEleveComponent,
                 ListePosteComponent,
                 ModifierPosteComponent,
                 NouveauPosteComponent,
                 ListeDevoirComponent,
                 ModifierDevoirComponent,
                 NouveauDevoirComponent,
                 ListeHoraireComponent,
                 NouveauHoraireComponent,
                 ModifierHoraireComponent,
                 ListeSectionComponent,
                 NouvelleSectionComponent,
                 ModifierSectionComponent,
                 DetailInformationProfesseurComponent,
                 ProgrammationHoraireComponent,
                 ModifierProgrammationHoraireComponent,
                 EleveparanneeacademiqueComponent,
                 DocumentEleveComponent,
                 DetailEleveComponent,
                 ListCoursComponent,
                 NouveauCoursComponent,
                 ModifierCoursComponent,
                 PaiementDetailsComponent,
                 MoyennesComponent,
                 NouveauProgrammationHoraireComponent,
                 PaiementlogComponent,
                 PrintPaiementComponent],
  imports: [
    CommonModule,
    PagesRoutingModule,
    NgZorroAntdModule,
    FormsModule,
    ReactiveFormsModule,
    ChartsModule,
    TranslateModule,
    NgWizardModule,
    FormWizardModule,
    ArchwizardModule,
  ],
  exports: [
    AcceuilComponent
  ]
})
export class PagesModule { }
