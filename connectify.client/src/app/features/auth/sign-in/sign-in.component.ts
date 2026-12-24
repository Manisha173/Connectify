import { Component, OnDestroy, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import {
  OAuthProvider,
  SocialAuthButtonsComponent,
} from '../../../shared/components/social-auth-buttons/social-auth-buttons.component';

@Component({
  selector: 'app-sign-in',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink, SocialAuthButtonsComponent],
  templateUrl: './sign-in.component.html',
  styleUrl: './sign-in.component.css',
})
export class SignInComponent implements OnDestroy {
  readonly showPassword = signal(false);
  readonly loading = signal(false);
  readonly oauthLoading = signal<OAuthProvider | null>(null);
  readonly signedIn = signal(false);
  readonly signedInIdentity = signal('');
  readonly authMethod = signal<'credentials' | OAuthProvider>('credentials');

  private submitTimer?: ReturnType<typeof setTimeout>;
  readonly loginForm;

  constructor(private readonly fb: FormBuilder) {
    this.loginForm = this.fb.nonNullable.group({
      identifier: ['', [Validators.required, Validators.minLength(3)]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      rememberMe: [true],
    });
  }

  togglePassword(): void {
    this.showPassword.update((v) => !v);
  }

  onOAuthSignIn(provider: OAuthProvider): void {
    if (this.loading() || this.oauthLoading()) {
      return;
    }

    this.oauthLoading.set(provider);
    const label =
      provider === 'google'
        ? 'Google Account'
        : provider === 'github'
          ? 'GitHub Account'
          : 'Microsoft Account';

    // Pure frontend preview (no real OAuth redirect until backend is connected)
    this.submitTimer = setTimeout(() => {
      this.oauthLoading.set(null);
      this.authMethod.set(provider);
      this.signedInIdentity.set(label);
      this.signedIn.set(true);
    }, 650);
  }

  onSubmit(): void {
    if (this.loading() || this.oauthLoading()) {
      return;
    }
    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
      return;
    }

    const { identifier } = this.loginForm.getRawValue();
    this.loading.set(true);

    // Pure frontend preview (no backend authentication call)
    this.submitTimer = setTimeout(() => {
      this.loading.set(false);
      this.authMethod.set('credentials');
      this.signedInIdentity.set(identifier.trim());
      this.signedIn.set(true);
    }, 520);
  }

  resetPreview(): void {
    this.signedIn.set(false);
    this.loading.set(false);
    this.oauthLoading.set(null);
    this.authMethod.set('credentials');
    this.loginForm.reset({ identifier: '', password: '', rememberMe: true });
  }

  hasError(field: 'identifier' | 'password'): boolean {
    const control = this.loginForm.controls[field];
    return control.invalid && (control.dirty || control.touched);
  }

  isValid(field: 'identifier' | 'password'): boolean {
    const control = this.loginForm.controls[field];
    return control.valid && (control.dirty || control.touched);
  }

  ngOnDestroy(): void {
    if (this.submitTimer) {
      clearTimeout(this.submitTimer);
    }
  }
}
