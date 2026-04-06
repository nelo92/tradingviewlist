import { AfterViewInit, Component, inject, NgZone } from '@angular/core';
import { AbstractControl, FormBuilder, FormGroup, ValidationErrors, Validators } from '@angular/forms';
import { AuthService } from '../auth.service';

declare const grecaptcha: any;

// Replace with your own reCAPTCHA v2 site key from https://www.google.com/recaptcha/admin
// The key below is Google's public test key (always passes)
const RECAPTCHA_SITE_KEY = '6LeIxAcTAAAAAJcZVRqyHh71UMIEGNQ_MXjiZKhI';

function passwordMatchValidator(control: AbstractControl): ValidationErrors | null {
  const password = control.get('password')?.value;
  const confirmPassword = control.get('confirmPassword')?.value;
  return password && confirmPassword && password !== confirmPassword
    ? { passwordMismatch: true }
    : null;
}

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css'],
  standalone: false,
})
export class RegisterComponent implements AfterViewInit {

  private formBuilder = inject(FormBuilder);
  private authService = inject(AuthService);
  private zone = inject(NgZone);

  form: FormGroup = this.formBuilder.group({
    email: [null, [Validators.required, Validators.email]],
    password: [null, [Validators.required, Validators.minLength(6)]],
    confirmPassword: [null, Validators.required],
  }, { validators: passwordMatchValidator });

  hidePassword = true;
  hideConfirmPassword = true;
  errorMessage: string | null = null;
  captchaToken: string | null = null;

  private widgetId: number | null = null;

  ngAfterViewInit(): void {
    this.renderCaptcha();
  }

  private renderCaptcha(): void {
    if (typeof grecaptcha === 'undefined' || typeof grecaptcha.render === 'undefined') {
      setTimeout(() => this.renderCaptcha(), 200);
      return;
    }
    grecaptcha.ready(() => {
      this.widgetId = grecaptcha.render('recaptcha-container', {
        sitekey: RECAPTCHA_SITE_KEY,
        callback: (token: string) => this.zone.run(() => this.captchaToken = token),
        'expired-callback': () => this.zone.run(() => this.captchaToken = null),
        'error-callback': () => this.zone.run(() => this.captchaToken = null),
      });
    });
  }

  private resetCaptcha(): void {
    if (this.widgetId !== null) {
      grecaptcha.reset(this.widgetId);
    }
    this.captchaToken = null;
  }

  onRegisterWithGoogle(): void {
    this.errorMessage = null;
    this.authService.loginWithGoogle().subscribe({
      error: () => this.errorMessage = 'Error signing in with Google.',
    });
  }

  onSubmit(): void {
    if (this.form.invalid || !this.captchaToken) return;
    const { email, password } = this.form.value;
    this.errorMessage = null;
    this.authService.register(email, password).subscribe({
      error: (err: any) => {
        this.resetCaptcha();
        if (err?.code === 'auth/email-already-in-use') {
          this.errorMessage = 'This email is already in use.';
        } else {
          this.errorMessage = 'Error creating account.';
        }
      },
    });
  }
  
}
