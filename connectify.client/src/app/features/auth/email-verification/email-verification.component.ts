import {
  Component,
  ElementRef,
  OnDestroy,
  OnInit,
  QueryList,
  ViewChildren,
  computed,
  signal,
} from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';

@Component({
  selector: 'app-email-verification',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './email-verification.component.html',
  styleUrl: './email-verification.component.css',
})
export class EmailVerificationComponent implements OnInit, OnDestroy {
  @ViewChildren('otpInput') private otpInputs?: QueryList<ElementRef<HTMLInputElement>>;

  readonly digits = signal<string[]>(['', '', '', '', '', '']);
  readonly email = signal('you@example.com');
  readonly loading = signal(false);
  readonly verified = signal(false);
  readonly errorMessage = signal('');
  readonly resendCooldown = signal(30);
  readonly resentToast = signal(false);

  readonly isComplete = computed(() =>
    this.digits().every((d) => /^[0-9]$/.test(d)),
  );

  private cooldownTimer?: ReturnType<typeof setInterval>;
  private verifyTimer?: ReturnType<typeof setTimeout>;
  private toastTimer?: ReturnType<typeof setTimeout>;

  constructor(private readonly route: ActivatedRoute) {}

  ngOnInit(): void {
    const queryEmail = this.route.snapshot.queryParamMap.get('email');
    if (queryEmail && queryEmail.includes('@')) {
      this.email.set(queryEmail);
    }
    this.startCooldown();
  }

  private startCooldown(): void {
    this.resendCooldown.set(30);
    if (this.cooldownTimer) {
      clearInterval(this.cooldownTimer);
    }
    this.cooldownTimer = setInterval(() => {
      const next = this.resendCooldown() - 1;
      this.resendCooldown.set(Math.max(0, next));
      if (next <= 0 && this.cooldownTimer) {
        clearInterval(this.cooldownTimer);
        this.cooldownTimer = undefined;
      }
    }, 1000);
  }

  onInput(index: number, event: Event): void {
    const input = event.target as HTMLInputElement;
    const raw = input.value.replace(/\D/g, '');
    this.errorMessage.set('');

    if (!raw) {
      this.updateDigit(index, '');
      return;
    }

    // Handle multi-digit typing/autofill gracefully
    if (raw.length > 1) {
      this.applyPaste(raw);
      return;
    }

    this.updateDigit(index, raw);
    input.value = raw;

    if (index < 5) {
      this.focusBox(index + 1);
    }
  }

  onKeyDown(index: number, event: KeyboardEvent): void {
    if (event.key === 'Backspace' && !this.digits()[index] && index > 0) {
      this.updateDigit(index - 1, '');
      this.focusBox(index - 1);
    } else if (event.key === 'ArrowLeft' && index > 0) {
      this.focusBox(index - 1);
    } else if (event.key === 'ArrowRight' && index < 5) {
      this.focusBox(index + 1);
    }
  }

  onPaste(event: ClipboardEvent): void {
    event.preventDefault();
    const text = event.clipboardData?.getData('text') ?? '';
    const cleaned = text.replace(/\D/g, '');
    if (cleaned) {
      this.applyPaste(cleaned);
    }
  }

  private applyPaste(value: string): void {
    const chars = value.slice(0, 6).split('');
    const next = ['', '', '', '', '', ''];
    chars.forEach((ch, idx) => {
      next[idx] = ch;
    });
    this.digits.set(next);

    const inputs = this.otpInputs?.toArray();
    if (inputs) {
      inputs.forEach((ref, idx) => {
        ref.nativeElement.value = next[idx];
      });
      const focusIdx = Math.min(chars.length, 5);
      inputs[focusIdx]?.nativeElement.focus();
    }
  }

  private updateDigit(index: number, val: string): void {
    this.digits.update((arr) => {
      const copy = [...arr];
      copy[index] = val;
      return copy;
    });
  }

  private focusBox(index: number): void {
    this.otpInputs?.get(index)?.nativeElement.focus();
  }

  resendCode(): void {
    if (this.resendCooldown() > 0) {
      return;
    }
    this.digits.set(['', '', '', '', '', '']);
    this.otpInputs?.forEach((ref) => {
      ref.nativeElement.value = '';
    });
    this.focusBox(0);
    this.startCooldown();
    this.resentToast.set(true);
    if (this.toastTimer) clearTimeout(this.toastTimer);
    this.toastTimer = setTimeout(() => this.resentToast.set(false), 2600);
  }

  verifyCode(): void {
    if (this.loading()) {
      return;
    }
    if (!this.isComplete()) {
      this.errorMessage.set('Enter all 6 digits to verify your email.');
      return;
    }

    this.loading.set(true);
    this.errorMessage.set('');

    // Pure frontend preview (no backend API call)
    this.verifyTimer = setTimeout(() => {
      this.loading.set(false);
      this.verified.set(true);
    }, 550);
  }

  ngOnDestroy(): void {
    if (this.cooldownTimer) clearInterval(this.cooldownTimer);
    if (this.verifyTimer) clearTimeout(this.verifyTimer);
    if (this.toastTimer) clearTimeout(this.toastTimer);
  }
}
