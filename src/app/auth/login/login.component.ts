import { Component, inject } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { switchMap } from 'rxjs/operators';
import { ListService } from 'src/app/list/list.service';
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
  private listService = inject(ListService);

  form: FormGroup = this.formBuilder.group({
    email: [null, [Validators.required, Validators.email]],
    password: [null, Validators.required],
  });

  hidePassword = true;
  errorMessage: string | null = null;

  onLoginWithGoogle(): void {
    this.errorMessage = null;
    this.authService.loginWithGoogle().pipe(
      switchMap(() => this.listService.ensureUserDocument())
    ).subscribe({
      error: () => this.errorMessage = 'Error signing in with Google.',
    });
  }

  onSubmit(): void {
    if (this.form.invalid) return;
    const { email, password } = this.form.value;
    this.errorMessage = null;
    this.authService.login(email, password).pipe(
      switchMap(() => this.listService.ensureUserDocument())
    ).subscribe({
      error: () => this.errorMessage = 'Incorrect email or password.',
    });
  }
}
