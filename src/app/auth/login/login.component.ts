import { Component, inject } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AuthService } from '../auth.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css'],
  standalone: false,
})
export class LoginComponent {

  private formBuilder = inject(FormBuilder);
  private authService = inject(AuthService);

  form: FormGroup = this.formBuilder.group({
    email: [null, [Validators.required, Validators.email]],
    password: [null, Validators.required],
  });

  hidePassword = true;
  errorMessage: string | null = null;

  onLoginWithGoogle(): void {
    this.errorMessage = null;
    this.authService.loginWithGoogle().subscribe({
      error: () => this.errorMessage = 'Error signing in with Google.',
    });
  }

  onSubmit(): void {
    if (this.form.invalid) return;
    const { email, password } = this.form.value;
    this.errorMessage = null;
    this.authService.login(email, password).subscribe({
      error: () => this.errorMessage = 'Incorrect email or password.',
    });
  }
}
