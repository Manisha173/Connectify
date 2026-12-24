import { Component, OnDestroy, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { BrandLogoComponent } from '../../../shared/components/brand-logo/brand-logo.component';
import { UserAvatarComponent } from '../../../shared/components/images/user-avatar/user-avatar.component';

@Component({
  selector: 'app-complete-profile',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink, BrandLogoComponent, UserAvatarComponent],
  templateUrl: './complete-profile.component.html',
  styleUrl: './complete-profile.component.css',
})
export class CompleteProfileComponent implements OnDestroy {
  readonly photoPreview = signal('');
  readonly skills = signal<string[]>(['C#', 'Angular', 'SQL Server']);
  readonly bioLength = signal(0);
  readonly saving = signal(false);
  readonly completed = signal(false);
  readonly visibilityOptions: ('Public' | 'Members Only' | 'Private')[] = [
    'Public',
    'Members Only',
    'Private',
  ];

  readonly suggestedSkills = ['ASP.NET Core', 'SignalR', 'WebRTC', 'Docker', 'AI & RAG'];

  private saveTimer?: ReturnType<typeof setTimeout>;
  private redirectTimer?: ReturnType<typeof setTimeout>;
  readonly profileForm;

  constructor(
    private readonly fb: FormBuilder,
    private readonly router: Router,
  ) {
    this.profileForm = this.fb.nonNullable.group({
      displayName: ['Manisha Sharma', [Validators.required, Validators.minLength(2)]],
      headline: ['Full-Stack .NET & Angular Learner', Validators.maxLength(80)],
      bio: ['', Validators.maxLength(160)],
      location: [''],
      website: [''],
      visibility: ['Public' as 'Public' | 'Members Only' | 'Private'],
    });
  }

  onPhotoSelected(event: Event): void {
    const file = (event.target as HTMLInputElement).files?.[0];
    if (!file || !file.type.startsWith('image/')) {
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        this.photoPreview.set(reader.result);
      }
    };
    reader.readAsDataURL(file);
  }

  onBioInput(): void {
    this.bioLength.set(this.profileForm.controls.bio.value.length);
  }

  addSkill(raw: string): void {
    const clean = raw.trim();
    if (!clean || this.skills().includes(clean) || this.skills().length >= 8) {
      return;
    }
    this.skills.update((list) => [...list, clean]);
  }

  onSkillEnter(event: Event, input: HTMLInputElement): void {
    event.preventDefault();
    this.addSkill(input.value);
    input.value = '';
  }

  removeSkill(skill: string): void {
    this.skills.update((list) => list.filter((s) => s !== skill));
  }

  setVisibility(val: 'Public' | 'Members Only' | 'Private'): void {
    this.profileForm.controls.visibility.setValue(val);
  }

  onSubmit(): void {
    if (this.saving()) {
      return;
    }
    if (this.profileForm.invalid) {
      this.profileForm.markAllAsTouched();
      return;
    }

    this.saving.set(true);

    // Pure frontend preview (no backend API call)
    this.saveTimer = setTimeout(() => {
      this.saving.set(false);
      this.completed.set(true);
      this.redirectTimer = setTimeout(() => {
        this.router.navigateByUrl('/member/dashboard');
      }, 1100);
    }, 550);
  }

  ngOnDestroy(): void {
    if (this.saveTimer) clearTimeout(this.saveTimer);
    if (this.redirectTimer) clearTimeout(this.redirectTimer);
  }
}
