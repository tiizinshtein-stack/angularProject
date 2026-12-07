import { Component, inject, signal } from '@angular/core';
import { Auth } from '../../core/services/auth';
import { Router } from '@angular/router';
import { AbstractControl, FormControl, FormGroup, ReactiveFormsModule, ValidationErrors, Validators } from '@angular/forms';
import { User } from '../../core/models/user.model';

@Component({
  imports: [ ReactiveFormsModule],
  selector: 'app-register',
  styleUrl: './register.css',
  templateUrl: './register.html',
})
export class Register {
  private authService = inject(Auth);
  private router = inject(Router);
  error = signal('');

  notExistsUsernameValidator = (control: AbstractControl): ValidationErrors | null => {
    const username = control.value?.trim();
    if (!username) {
      return null; // No validation error if the username is empty
    }
    return this.authService.usernameExists(username) ? { usernameExists: true } : null;
  };

  
  phoneNumberValidator = (control: AbstractControl): ValidationErrors | null => {
    const phoneNumber = control.value?.trim();
    if (!phoneNumber) {
      return null;
    }
    const phoneNumberPattern = /^0\d{8,9}$/;
    if (!phoneNumberPattern.test(phoneNumber)) {
      return { invalidPhoneNumber: true };
    }
    if (this.authService.phoneNumberExists(phoneNumber)) {
      return { phoneNumberExists: true };
    }
    return null;
  };

  registerForm = new FormGroup({
    firstName: new FormControl<string | null>(null, [Validators.required, Validators.minLength(2)]),
    lastName: new FormControl<string | null>(null, [Validators.required, Validators.minLength(2)]),
    username: new FormControl<string | null>(null, [Validators.required, Validators.minLength(3), this.notExistsUsernameValidator]),
    phoneNumber: new FormControl<string | null>(null, [Validators.required, this.phoneNumberValidator]),
    email: new FormControl<string | null>(null, [Validators.required, Validators.email]),
    idNumber: new FormControl<string | null>(null, [Validators.required, Validators.pattern(/^\d{9}$/)]),
  })



  onSubmit(): void {
    // טופס לא תקין: מסמנים את כל השדות כ"נגעו בהם" כדי שהשגיאות יוצגו, ויוצאים.
    if (this.registerForm.invalid) {
      this.registerForm.markAllAsTouched();
      return;
    }

    const user: User = {
      firstName: this.registerForm.value.firstName!,
      lastName: this.registerForm.value.lastName!,
      username: this.registerForm.value.username!,
      phoneNumber: this.registerForm.value.phoneNumber!,
      email: this.registerForm.value.email!,
      idNumber: this.registerForm.value.idNumber!
    };

    // register מחזיר false כשכבר קיים משתמש עם אותה ת"ז, שם משתמש או טלפון.
    const ok = this.authService.register(user);
    if (ok) {
      this.error.set('');
      this.router.navigate(['/home']);
    } else {
      this.error.set('הפרטים שהוזנו כבר רשומים במערכת');
    }
  }
}