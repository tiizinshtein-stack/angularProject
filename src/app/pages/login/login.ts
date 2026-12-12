import { Component, inject, signal } from '@angular/core';
import { Auth } from '../../core/services/auth';
import { Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';


@Component({
  imports: [FormsModule, RouterLink],
  selector: 'app-login',
  styleUrl: './login.css',
  templateUrl: './login.html',
})
export class Login {
  private authService = inject(Auth);
  private router = inject(Router);
  phoneNumber = signal('');
  username = signal('');
  error = signal('');

  onSubmit(): void {
    const phon = this.phoneNumber().trim();
    const user = this.username().trim();
    if (!user) {
      this.error.set('יש להזין שם משתמש');
      return;
    }
    if (!phon) {
      this.error.set('יש להזין מספר טלפון');
      return;
    }
    const ok = this.authService.login(user, phon);

    if (ok) {
      this.router.navigate(['/home']);
    } else {
      this.error.set('שם משתמש או מספר טלפון שגויים');
    }
  }

  
}
