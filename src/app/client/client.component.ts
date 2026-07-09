import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-client',
  templateUrl: './client.component.html',
  styleUrls: ['./client.component.scss'],
  standalone: true,
  imports: [CommonModule, FormsModule]
})
export class ClientComponent implements OnInit {

  tab: string = 'home';
  modalOuvert: string = '';
  toastVisible: boolean = false;
  toastMessage: string = '';
  bannerVisible: boolean = true;
  profilOuvert: boolean = false;
  modifierTel: boolean = false;
  modifierMail: boolean = false;
  adressesOuvert: boolean = false;
  paiementOuvert: boolean = false;
  positionModalOuvert: boolean = false;
  telTemp: string = '';
  mailTemp: string = '';
  nomMedicament: string = '';
  dosageMedicament: string = '';
  quantiteMedicament: number = 1;
  private toastTimer: any;

  dateAujourdhui: string = new Date().toLocaleDateString('fr-FR', {
    weekday: 'long', day: 'numeric', month: 'long', year: 'numeric'
  });

  infosPersonnelles = {
    nom: 'Dupont',
    prenom: 'Marie',
    telephone: '+225 07 00 00 00',
    mail: 'marie.dupont@email.com'
  };

  position = {
    adresse: 'Rue I99, 181',
    quartier: 'Quartier de la Riviéra Palmeraie, Cocody, Abidjan',
    latitude: 5.364291,
    longitude: -3.959878
  };

  etapes = [
    { label: 'Confirmée', emoji: '✓', done: true,  active: false },
    { label: 'Livreur',   emoji: '✓', done: true,  active: false },
    { label: 'En route',  emoji: '🛵', done: false, active: true  },
    { label: 'Livraison', emoji: '🏠', done: false, active: false }
  ];

  pharmaciesGarde = [
    { nom: 'Pharmacie Centrale', adresse: 'Plateau, Bd de la République', distance: '1.2 km', tel: '+225 27 22 01 00', temps: '~8 min',     emoji: '🏥', ouvert: true  },
    { nom: 'Pharmacie Ivosep',   adresse: 'Cocody, Rue des Jardins',       distance: '2.1 km', tel: '+225 27 22 45 12', temps: '~14 min',    emoji: '💊', ouvert: true  },
    { nom: 'Pharmacie du Port',  adresse: 'Treichville, Av. 17',           distance: '3.8 km', tel: '+225 27 21 30 44', temps: '~22 min',    emoji: '🏨', ouvert: true  },
    { nom: 'Pharmacie Marcory',  adresse: 'Marcory, Rue 12',               distance: '4.5 km', tel: '',                 temps: 'Ouvre à 07h', emoji: '🏥', ouvert: false }
  ];

  pharmaciesProches = [
    { nom: 'Pharmacie Centrale', adresse: 'Plateau, Bd de la République', distance: '1.2 km', temps: '~8 min',  emoji: '🏥', ouvert: true,  horaire: 'Ouverte 24h/24'      },
    { nom: 'Pharmacie Ivosep',   adresse: 'Cocody, Rue des Jardins',       distance: '2.1 km', temps: '~14 min', emoji: '💊', ouvert: true,  horaire: "Ouverte jusqu'à 22h" },
    { nom: 'Pharmacie du Port',  adresse: 'Treichville, Av. 17',           distance: '3.8 km', temps: '',        emoji: '🏨', ouvert: false, horaire: ''                    }
  ];

  historique = [
    { numero: '#CMD-2847', pharmacie: 'Pharmacie Centrale',   items: 'Doliprane 1000mg × 2 · Amoxicilline × 1', date: "Aujourd'hui, 14h32", prix: '4 500 F', statut: 'En livraison' },
    { numero: '#CMD-2831', pharmacie: 'Pharmacie du Plateau', items: 'Metformine 850mg × 3 · Amlodipine × 1',   date: 'Hier, 10h15',         prix: '7 200 F', statut: 'Livrée'       },
    { numero: '#CMD-2814', pharmacie: 'Pharmacie Centrale',   items: 'Doliprane 500mg × 1',                      date: '25/03/2026',           prix: '1 200 F', statut: 'Livrée'       }
  ];

  promos = [
    { tag: 'PROMO',   titre: 'Livraison\ngratuite',     emoji: '🚀', couleur: '#00C896', toast: '🎉 Offre livraison gratuite !' },
    { tag: '-20%',    titre: 'Génériques\nen promo',    emoji: '💊', couleur: '#A78BFA', toast: '💊 -20% sur génériques !'      },
    { tag: 'NOUVEAU', titre: 'Renouveler\nordo facile', emoji: '📋', couleur: '#FF8C42', toast: '📋 Renouvellement facile !'    }
  ];

  moyensPaiement = [
    { nom: 'Orange Money', desc: '+225 07 00 00 00',        emoji: '🟠', bg: '#FF6600', toast: '🟠 Orange Money sélectionné' },
    { nom: 'Wave',          desc: '+225 05 00 00 00',        emoji: '🌊', bg: '#1DC8E8', toast: '🌊 Wave sélectionné'          },
    { nom: 'Espèces',       desc: 'Paiement à la livraison', emoji: '💵', bg: '#00C896', toast: '💵 Espèces sélectionné'       }
  ];

  profilMenu = [
    { emoji: '👤', label: 'Informations personnelles', toast: '' },
    { emoji: '📍', label: 'Mes adresses',              toast: '' },
    { emoji: '💳', label: 'Mode de paiement',          toast: '' },
    { emoji: '🛵', label: 'Travailler comme livreur',  toast: '🛵 Devenir livreur…' }
  ];

  constructor(private router: Router) {}

  ngOnInit() {
    this.tab = 'home';
  }

  switchTab(t: string) {
    this.tab = t;
  }

  ouvrirModal(id: string) {
    this.modalOuvert = id;
  }

  fermerModal() {
    this.modalOuvert = '';
  }

  ouvrirProfil() {
    this.profilOuvert = !this.profilOuvert;
    if (this.profilOuvert) {
      this.adressesOuvert = false;
      this.paiementOuvert = false;
    }
  }

  toggleAdresses() {
    this.adressesOuvert = !this.adressesOuvert;
    if (this.adressesOuvert) {
      this.profilOuvert = false;
      this.paiementOuvert = false;
    }
  }

  togglePaiement() {
    this.paiementOuvert = !this.paiementOuvert;
    if (this.paiementOuvert) {
      this.profilOuvert = false;
      this.adressesOuvert = false;
    }
  }

  ouvrirPosition() {
    this.positionModalOuvert = true;
  }

  fermerPosition() {
    this.positionModalOuvert = false;
  }

  enregistrerPosition() {
    this.afficherToast('🔖 Position enregistrée');
    this.fermerPosition();
  }

  partagerPosition() {
    this.afficherToast('📤 Partage de la position…');
    this.fermerPosition();
  }

  modifierPosition() {
    this.afficherToast('✏️ Modifier votre position…');
    this.fermerPosition();
  }

  validerMedicament() {
    if (this.nomMedicament && this.dosageMedicament) {
      this.afficherToast(
        `✅ ${this.nomMedicament} ${this.dosageMedicament} × ${this.quantiteMedicament} ajouté`
      );
      this.nomMedicament = '';
      this.dosageMedicament = '';
      this.quantiteMedicament = 1;
    } else {
      this.afficherToast('⚠️ Remplissez le nom et le dosage');
    }
  }

  activerModifTel() {
    this.telTemp = this.infosPersonnelles.telephone;
    this.modifierTel = true;
  }

  sauvegarderTel() {
    this.infosPersonnelles.telephone = this.telTemp;
    this.modifierTel = false;
    this.afficherToast('✅ Numéro mis à jour');
  }

  activerModifMail() {
    this.mailTemp = this.infosPersonnelles.mail;
    this.modifierMail = true;
  }

  sauvegarderMail() {
    this.infosPersonnelles.mail = this.mailTemp;
    this.modifierMail = false;
    this.afficherToast('✅ Mail mis à jour');
  }

  seDeconnecter() {
    this.tab = 'home';
    this.router.navigate(['/login']);
  }

  afficherToast(msg: string) {
    this.fermerModal();
    this.toastMessage = msg;
    this.toastVisible = true;
    clearTimeout(this.toastTimer);
    this.toastTimer = setTimeout(() => {
      this.toastVisible = false;
    }, 2500);
  }
}