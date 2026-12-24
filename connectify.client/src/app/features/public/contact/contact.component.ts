import { Component, OnDestroy, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ScrollRevealDirective } from '../../../shared/directives/scroll-reveal.directive';

interface ContactTopic {
  id: string;
  label: string;
  icon: 'spark' | 'users' | 'star' | 'shield';
}

interface ContactChannelCard {
  label: string;
  address: string;
  hint: string;
  icon: 'mail' | 'users' | 'shield';
}

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [ReactiveFormsModule, ScrollRevealDirective],
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.css',
})
export class ContactComponent implements OnDestroy {
  readonly maxMessageLength = 300;

  readonly sending = signal(false);
  readonly submitted = signal(false);
  readonly submittedName = signal('');
  readonly submittedTopic = signal('General');
  readonly copiedEmail = signal<string | null>(null);
  readonly selectedTopic = signal('General');
  readonly messageLength = signal(0);

  readonly topics: ContactTopic[] = [
    { id: 'General', label: 'General', icon: 'spark' },
    { id: 'Community', label: 'Community', icon: 'users' },
    { id: 'Verified Expert', label: 'Expert', icon: 'star' },
    { id: 'Safety', label: 'Safety', icon: 'shield' },
  ];

  readonly channels: ContactChannelCard[] = [
    {
      label: 'General Support',
      address: 'hello@connectify.app',
      hint: 'Overview & demos',
      icon: 'mail',
    },
    {
      label: 'Community Help',
      address: 'communities@connectify.app',
      hint: 'Spaces & live rooms',
      icon: 'users',
    },
    {
      label: 'Trust & Safety',
      address: 'safety@connectify.app',
      hint: 'Privacy & reports',
      icon: 'shield',
    },
  ];

  private copyTimer?: ReturnType<typeof setTimeout>;
  private submitTimer?: ReturnType<typeof setTimeout>;
  readonly contactForm;

  constructor(private readonly fb: FormBuilder) {
    this.contactForm = this.fb.nonNullable.group({
      name: ['', [Validators.required, Validators.minLength(2)]],
      email: ['', [Validators.required, Validators.email]],
      topic: ['General', Validators.required],
      message: [
        '',
        [
          Validators.required,
          Validators.minLength(8),
          Validators.maxLength(this.maxMessageLength),
        ],
      ],
    });
  }

  selectTopic(topicId: string): void {
    this.selectedTopic.set(topicId);
    this.contactForm.controls.topic.setValue(topicId);
  }

  onMessageInput(): void {
    this.messageLength.set(this.contactForm.controls.message.value.length);
  }

  copyEmail(address: string): void {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(address).catch(() => {});
    }
    this.copiedEmail.set(address);
    if (this.copyTimer) {
      clearTimeout(this.copyTimer);
    }
    this.copyTimer = setTimeout(() => {
      this.copiedEmail.set(null);
    }, 1800);
  }

  onSubmit(): void {
    if (this.sending()) {
      return;
    }
    if (this.contactForm.invalid) {
      this.contactForm.markAllAsTouched();
      return;
    }

    const { name, topic } = this.contactForm.getRawValue();
    this.sending.set(true);

    // Pure frontend preview micro-interaction (no backend call)
    this.submitTimer = setTimeout(() => {
      this.sending.set(false);
      this.submittedName.set(name.trim());
      this.submittedTopic.set(topic);
      this.submitted.set(true);
    }, 520);
  }

  resetForm(): void {
    this.submitted.set(false);
    this.sending.set(false);
    this.selectedTopic.set('General');
    this.messageLength.set(0);
    this.contactForm.reset({
      name: '',
      email: '',
      topic: 'General',
      message: '',
    });
  }

  hasError(field: 'name' | 'email' | 'message'): boolean {
    const control = this.contactForm.controls[field];
    return control.invalid && (control.dirty || control.touched);
  }

  isValid(field: 'name' | 'email' | 'message'): boolean {
    const control = this.contactForm.controls[field];
    return control.valid && (control.dirty || control.touched);
  }

  ngOnDestroy(): void {
    if (this.copyTimer) {
      clearTimeout(this.copyTimer);
    }
    if (this.submitTimer) {
      clearTimeout(this.submitTimer);
    }
  }
}
