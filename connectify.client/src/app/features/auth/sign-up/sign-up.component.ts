import { Component, OnDestroy, computed, signal } from '@angular/core';
import {
  AbstractControl,
  FormBuilder,
  ReactiveFormsModule,
  ValidationErrors,
  ValidatorFn,
  Validators,
} from '@angular/forms';
import { RouterLink } from '@angular/router';
import {
  OAuthProvider,
  SocialAuthButtonsComponent,
} from '../../../shared/components/social-auth-buttons/social-auth-buttons.component';

const passwordMatchValidator: ValidatorFn = (
  group: AbstractControl,
): ValidationErrors | null => {
  const password = group.get('password')?.value;
  const confirm = group.get('confirmPassword')?.value;
  if (!confirm) {
    return null;
  }
  return password === confirm ? null : { passwordMismatch: true };
};

@Component({
  selector: 'app-sign-up',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink, SocialAuthButtonsComponent],
  templateUrl: './sign-up.component.html',
  styleUrl: './sign-up.component.css',
})
export class SignUpComponent implements OnDestroy {
  readonly currentStep = signal<1 | 2>(1);
  readonly showPassword = signal(false);
  readonly loading = signal(false);
  readonly oauthLoading = signal<OAuthProvider | null>(null);
  readonly registered = signal(false);
  readonly registeredName = signal('');
  readonly registeredEmail = signal('');
  readonly authMethod = signal<'credentials' | OAuthProvider>('credentials');
  readonly passwordValue = signal('');

  readonly genderOptions = ['Male', 'Female', 'Other', 'Prefer not to say'];
  readonly qualificationOptions = [
    'High School',
    'Diploma',
    'Graduate (B.Tech / B.Sc / BCA / B.Com)',
    'Postgraduate (M.Tech / M.Sc / MCA / MBA)',
    'PhD / Doctorate',
    'Other',
  ];

  readonly maxDob = new Date().toISOString().split('T')[0];

  readonly passwordStrength = computed(() => {
    const val = this.passwordValue();
    if (!val) {
      return { score: 0, label: '', colorClass: '' };
    }
    let score = 0;
    if (val.length >= 8) score++;
    if (val.length >= 12) score++;
    if (/[A-Z]/.test(val) && /[a-z]/.test(val)) score++;
    if (/\d/.test(val) || /[^A-Za-z0-9]/.test(val)) score++;

    if (score <= 1) return { score: 1, label: 'Weak', colorClass: 'bg-[var(--danger)]' };
    if (score === 2) return { score: 2, label: 'Fair', colorClass: 'bg-[var(--warning)]' };
    if (score === 3) return { score: 3, label: 'Good', colorClass: 'bg-[var(--primary)]' };
    return { score: 4, label: 'Strong', colorClass: 'bg-[var(--success)]' };
  });

  private submitTimer?: ReturnType<typeof setTimeout>;
  readonly registerForm;

  private readonly step1Fields = [
    'fullName',
    'username',
    'email',
    'contact',
    'password',
    'confirmPassword',
  ] as const;

  constructor(private readonly fb: FormBuilder) {
    this.registerForm = this.fb.nonNullable.group(
      {
        // Step 1: Account & Credentials
        fullName: [
          '',
          [
            Validators.required,
            Validators.minLength(2),
            Validators.maxLength(80),
          ],
        ],
        username: [
          '',
          [
            Validators.required,
            Validators.minLength(3),
            Validators.maxLength(30),
            Validators.pattern(/^[a-zA-Z0-9_]+$/),
          ],
        ],
        email: ['', [Validators.required, Validators.email]],
        contact: [
          '',
          [Validators.required, Validators.pattern(/^[0-9]{10,15}$/)],
        ],
        password: ['', [Validators.required, Validators.minLength(8)]],
        confirmPassword: ['', Validators.required],

        // Step 2: Personal Details
        dob: ['', Validators.required],
        gender: ['', Validators.required],
        qualification: ['', Validators.required],
        pincode: ['', [Validators.required, Validators.pattern(/^[0-9]{6}$/)]],
        address: [
          '',
          [
            Validators.required,
            Validators.minLength(5),
            Validators.maxLength(200),
          ],
        ],
        acceptTerms: [false, Validators.requiredTrue],
      },
      { validators: passwordMatchValidator },
    );
  }

  onPasswordInput(): void {
    this.passwordValue.set(this.registerForm.controls.password.value);
  }

  togglePassword(): void {
    this.showPassword.update((v) => !v);
  }

  goToStep2(): void {
    let invalid = false;
    for (const key of this.step1Fields) {
      const control = this.registerForm.controls[key];
      control.markAsTouched();
      if (control.invalid) {
        invalid = true;
      }
    }
    if (this.registerForm.hasError('passwordMismatch')) {
      invalid = true;
    }
    if (!invalid) {
      this.currentStep.set(2);
    }
  }

  goToStep1(): void {
    this.currentStep.set(1);
  }

  onOAuthSignUp(provider: OAuthProvider): void {
    if (this.loading() || this.oauthLoading()) {
      return;
    }

    this.oauthLoading.set(provider);
    const name = provider === 'google' ? 'Google User' : 'GitHub User';

    // Pure frontend preview (no real OAuth redirect until backend is connected)
    this.submitTimer = setTimeout(() => {
      this.oauthLoading.set(null);
      this.authMethod.set(provider);
      this.registeredName.set(name);
      this.registeredEmail.set(`Verified via ${provider}`);
      this.registered.set(true);
    }, 650);
  }

  onSubmit(): void {
    if (this.currentStep() === 1) {
      this.goToStep2();
      return;
    }
    if (this.loading() || this.oauthLoading()) {
      return;
    }
    if (this.registerForm.invalid) {
      this.registerForm.markAllAsTouched();
      return;
    }

    const { fullName, email } = this.registerForm.getRawValue();
    this.loading.set(true);

    // Pure frontend preview (no backend API call)
    this.submitTimer = setTimeout(() => {
      this.loading.set(false);
      this.authMethod.set('credentials');
      this.registeredName.set(fullName.trim());
      this.registeredEmail.set(email.trim());
      this.registered.set(true);
    }, 550);
  }

  resetPreview(): void {
    this.registered.set(false);
    this.loading.set(false);
    this.oauthLoading.set(null);
    this.authMethod.set('credentials');
    this.currentStep.set(1);
    this.passwordValue.set('');
    this.registerForm.reset({
      fullName: '',
      username: '',
      email: '',
      contact: '',
      password: '',
      confirmPassword: '',
      dob: '',
      gender: '',
      qualification: '',
      pincode: '',
      address: '',
      acceptTerms: false,
    });
  }

  hasError(field: keyof typeof this.registerForm.controls): boolean {
    const control = this.registerForm.controls[field];
    return control.invalid && (control.dirty || control.touched);
  }

  hasMismatch(): boolean {
    const confirm = this.registerForm.controls.confirmPassword;
    return (
      this.registerForm.hasError('passwordMismatch') &&
      (confirm.dirty || confirm.touched)
    );
  }

  isValid(field: keyof typeof this.registerForm.controls): boolean {
    const control = this.registerForm.controls[field];
    return control.valid && (control.dirty || control.touched);
  }

  ngOnDestroy(): void {
    if (this.submitTimer) {
      clearTimeout(this.submitTimer);
    }
  }
}
