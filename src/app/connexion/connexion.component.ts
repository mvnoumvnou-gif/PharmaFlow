import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, ActivatedRoute } from '@angular/router';
import {
  IonContent,
  IonButton,
  IonInput,
  IonCheckbox
} from '@ionic/angular/standalone';

@Component({
  selector: 'app-connexion',
  standalone: true,
  imports: [
    CommonModule,
    IonContent,
    IonButton,
    IonInput,
    IonCheckbox
  ],
  templateUrl: './connexion.component.html',
  styleUrl: './connexion.component.scss'
})
export class ConnexionComponent implements OnInit {

  currentRole = 'client';
  currentPage: string = 'hero';
  passwordType: 'password' | 'text' = 'password';

  constructor(
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit() {
    // Si l'URL est /login, on saute directement au formulaire
    const urlPath = this.route.snapshot.routeConfig?.path;
    if (urlPath === 'login') {
      this.currentPage = 'login';
    } else {
      this.currentPage = 'hero';
    }
  }

  selectRole(role: string) {
    this.currentRole = role;
  }

  togglePwd() {
    this.passwordType =
      this.passwordType === 'password'
        ? 'text'
        : 'password';
  }

  goToLogin() {
    this.currentPage = 'login';
  }

  handleLogin() {
    this.router.navigate(['/client']);
  }

  goToRolePage() {
    this.currentPage = 'role';
  }

  goToRegisterStep1() {
    this.currentPage = 'register-step-1';
  }

  goToRegisterStep2() {
    this.currentPage = 'register-step-2';
  }

  goToOtpPage() {
    this.currentPage = 'otp';
  }

  verifyOtp() {
    alert(
      'Compte créé avec succès en tant que : ' +
      this.currentRole
    );
  }

  backToHero() {
    this.currentPage = 'hero';
  }

  backToLogin() {
    this.currentPage = 'login';
  }
}