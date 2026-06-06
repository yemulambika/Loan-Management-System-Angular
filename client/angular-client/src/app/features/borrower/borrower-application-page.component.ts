import { AsyncPipe, CurrencyPipe, NgFor, NgIf } from "@angular/common";
import { HttpEvent, HttpEventType } from "@angular/common/http";
import { ChangeDetectionStrategy, Component, inject, OnInit } from "@angular/core";
import { AbstractControl, FormBuilder, ReactiveFormsModule, ValidationErrors, Validators } from "@angular/forms";
import { MatProgressBarModule } from "@angular/material/progress-bar";
import { MatSliderModule } from "@angular/material/slider";
import { BehaviorSubject, combineLatest, map, Observable, startWith } from "rxjs";
import { EmploymentType, Loan, PaymentRequest } from "../../core/models";
import { LoanApiService } from "../../core/services/loan-api.service";
import { StatusPillComponent } from "../../shared/status-pill.component";

const PAN_REGEX = /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/;

@Component({
  selector: "app-borrower-application-page",
  standalone: true,
  imports: [AsyncPipe, CurrencyPipe, NgFor, NgIf, MatProgressBarModule, MatSliderModule, ReactiveFormsModule, StatusPillComponent],
  templateUrl: "./borrower-application-page.component.html",
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class BorrowerApplicationPageComponent implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly loanApi = inject(LoanApiService);

  readonly employmentTypes: EmploymentType[] = ["Salaried", "Self Employed", "Unemployed"];
  readonly currentLoan$ = new BehaviorSubject<Loan | null>(null);
  readonly rejectionReason$ = new BehaviorSubject<string | null>(null);
  readonly uploadProgress$ = new BehaviorSubject<number>(0);
  readonly selectedFiles$ = new BehaviorSubject<File[]>([]);
  readonly previewUrls$ = new BehaviorSubject<string[]>([]);
  readonly savedMessage$ = new BehaviorSubject<string | null>(null);
  readonly showPaymentForm$ = new BehaviorSubject<boolean>(false);
  readonly paymentLoading$ = new BehaviorSubject<boolean>(false);

  readonly personalForm = this.fb.nonNullable.group({
    fullName: ["", [Validators.required, Validators.minLength(2)]],
    pan: ["", [Validators.required, Validators.pattern(PAN_REGEX)]],
    dob: ["", [Validators.required, this.ageValidator]],
    monthlySalary: [25000, [Validators.required, Validators.min(25000)]],
    employmentMode: ["Salaried" as EmploymentType, [Validators.required, this.employmentValidator]]
  });

  readonly loanForm = this.fb.nonNullable.group({
    amount: [100000, [Validators.required, Validators.min(50000), Validators.max(500000)]],
    tenure: [90, [Validators.required, Validators.min(30), Validators.max(365)]]
  });

  readonly paymentForm = this.fb.nonNullable.group({
    utrNumber: ["", [Validators.required, Validators.minLength(10)]],
    amount: [0, [Validators.required, Validators.min(100)]]
  });

  readonly calculation$: Observable<{ amount: number; tenure: number; interest: number; total: number }> = combineLatest([
    this.loanForm.controls.amount.valueChanges.pipe(startWith(this.loanForm.controls.amount.value)),
    this.loanForm.controls.tenure.valueChanges.pipe(startWith(this.loanForm.controls.tenure.value))
  ]).pipe(
    map(([amount, tenure]) => {
      const interest = Math.round((amount * 12 * tenure) / (365 * 100));
      return { amount, tenure, interest, total: amount + interest };
    })
  );

  ngOnInit(): void {
    this.loanApi.getMyLoan().subscribe((loan) => this.currentLoan$.next(loan));
  }

  submitPersonalDetails(): void {
    this.savedMessage$.next(null);
    this.rejectionReason$.next(null);

    if (this.personalForm.invalid) {
      this.personalForm.markAllAsTouched();
      this.rejectionReason$.next(this.firstBreError());
      return;
    }

    this.loanApi.submitPersonalDetails(this.personalForm.getRawValue()).subscribe({
      next: (loan) => {
        this.currentLoan$.next(loan);
        this.savedMessage$.next("Eligibility passed. Continue to salary slip upload.");
      },
      error: (error: { error?: { message?: string } }) => this.rejectionReason$.next(error.error?.message ?? "Eligibility check failed")
    });
  }

  onDragOver(event: DragEvent): void {
    event.preventDefault();
  }

  onDrop(event: DragEvent): void {
    event.preventDefault();
    this.setFiles(Array.from(event.dataTransfer?.files ?? []));
  }

  onFileInput(event: Event): void {
    const input = event.target as HTMLInputElement;
    this.setFiles(Array.from(input.files ?? []));
  }

  uploadDocuments(): void {
    const files = this.selectedFiles$.value;
    const loan = this.currentLoan$.value;
    if (!files.length) {
      this.rejectionReason$.next("Upload at least one salary slip.");
      return;
    }

    const formData = new FormData();
    for (const file of files) {
      formData.append("documents", file);
    }
    if (loan?._id) {
      formData.append("loanId", loan._id);
    }

    this.loanApi.uploadDocuments(formData).subscribe({
      next: (event: HttpEvent<Loan>) => {
        if (event.type === HttpEventType.UploadProgress && event.total) {
          this.uploadProgress$.next(Math.round((event.loaded / event.total) * 100));
        }
        if (event.type === HttpEventType.Response && event.body) {
          this.currentLoan$.next(event.body);
          this.savedMessage$.next("Salary slip uploaded. Configure your loan.");
        }
      },
      error: () => this.rejectionReason$.next("Upload failed. Check file type and size.")
    });
  }

  applyLoan(): void {
    const loan = this.currentLoan$.value;
    if (this.loanForm.invalid) {
      this.loanForm.markAllAsTouched();
      return;
    }

    this.loanApi.applyLoan({
      ...this.loanForm.getRawValue(),
      interestRate: 12,
      loanId: loan?._id
    }).subscribe({
      next: (updatedLoan) => {
        this.currentLoan$.next({ ...updatedLoan, status: updatedLoan.status === "PENDING" ? "APPLIED" : updatedLoan.status });
        this.savedMessage$.next("Loan application submitted.");
      },
      error: () => this.rejectionReason$.next("Unable to submit loan application.")
    });
  }

  private setFiles(files: File[]): void {
    const validFiles = files.filter((file) => {
      const allowed = ["application/pdf", "image/jpeg", "image/png"].includes(file.type);
      return allowed && file.size <= 5 * 1024 * 1024;
    });

    if (validFiles.length !== files.length) {
      this.rejectionReason$.next("Only PDF, JPG, and PNG files up to 5MB are allowed.");
    } else {
      this.rejectionReason$.next(null);
    }

    this.selectedFiles$.next(validFiles);
    this.previewUrls$.value.forEach((url) => URL.revokeObjectURL(url));
    this.previewUrls$.next(validFiles.map((file) => URL.createObjectURL(file)));
  }

  private ageValidator(control: AbstractControl<string>): ValidationErrors | null {
    if (!control.value) {
      return null;
    }

    const dob = new Date(control.value);
    const today = new Date();
    let age = today.getFullYear() - dob.getFullYear();
    const monthDelta = today.getMonth() - dob.getMonth();
    if (monthDelta < 0 || (monthDelta === 0 && today.getDate() < dob.getDate())) {
      age--;
    }

    return age >= 23 && age <= 50 ? null : { ageRange: true };
  }

  private employmentValidator(control: AbstractControl<EmploymentType>): ValidationErrors | null {
    return control.value === "Unemployed" ? { unemployed: true } : null;
  }

  private firstBreError(): string {
    const controls = this.personalForm.controls;
    if (controls.dob.hasError("ageRange")) return "Age must be between 23 and 50.";
    if (controls.monthlySalary.hasError("min")) return "Monthly salary must be at least Rs. 25,000.";
    if (controls.pan.invalid) return "PAN must match format ABCDE1234F.";
    if (controls.employmentMode.hasError("unemployed")) return "Employment type cannot be Unemployed.";
    return "Please complete all required personal details.";
  }

  togglePaymentForm(): void {
    this.showPaymentForm$.next(!this.showPaymentForm$.value);
    if (!this.showPaymentForm$.value) {
      this.paymentForm.reset();
    }
  }

  makePayment(): void {
    const loan = this.currentLoan$.value;
    if (!loan?._id || this.paymentForm.invalid) {
      this.paymentForm.markAllAsTouched();
      return;
    }

    this.paymentLoading$.next(true);
    const paymentRequest: PaymentRequest = {
      loanId: loan._id,
      utrNumber: this.paymentForm.controls.utrNumber.value,
      amount: this.paymentForm.controls.amount.value
    };

    this.loanApi.addPayment(paymentRequest).subscribe({
      next: () => {
        this.savedMessage$.next("Payment recorded successfully!");
        this.paymentForm.reset();
        this.showPaymentForm$.next(false);
        this.paymentLoading$.next(false);
        this.loanApi.getMyLoan().subscribe((loan) => this.currentLoan$.next(loan));
      },
      error: () => {
        this.rejectionReason$.next("Payment failed. Please try again.");
        this.paymentLoading$.next(false);
      }
    });
  }

  getOutstandingAmount(loan: Loan | null): number {
    if (!loan) return 0;
    return Math.max(0, (loan.totalRepayment || 0) - (loan.paidAmount || 0));
  }

  isLoanApproved(loan: Loan | null): boolean {
    if (!loan) return false;
    return ["SANCTIONED", "DISBURSED"].includes(loan.status);
  }
}

