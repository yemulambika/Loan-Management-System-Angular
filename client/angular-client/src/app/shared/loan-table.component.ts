import { CurrencyPipe, DatePipe, NgFor, NgIf } from "@angular/common";
import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output } from "@angular/core";
import { Loan, LoanStatus } from "../core/models";
import { StatusPillComponent } from "./status-pill.component";

@Component({
  selector: "app-loan-table",
  standalone: true,
  imports: [CurrencyPipe, DatePipe, NgFor, NgIf, StatusPillComponent],
  template: `
    <div class="overflow-x-auto rounded-lg border border-slate-200 bg-white">
      <table class="min-w-full text-left text-sm">
        <thead class="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
          <tr>
            <th class="px-4 py-3">Borrower</th>
            <th class="px-4 py-3">PAN</th>
            <th class="px-4 py-3">Amount</th>
            <th class="px-4 py-3">Tenure</th>
            <th class="px-4 py-3">Outstanding</th>
            <th class="px-4 py-3">Status</th>
            <th class="px-4 py-3" *ngIf="actions.length">Actions</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-slate-100">
          <tr *ngFor="let loan of loans" class="align-top">
            <td class="px-4 py-4">
              <strong class="block text-ink">{{ loan.fullName || "Borrower" }}</strong>
              <span class="text-xs text-slate-500">{{ loan.createdAt | date:"mediumDate" }}</span>
            </td>
            <td class="px-4 py-4 font-semibold text-slate-600">{{ loan.pan }}</td>
            <td class="px-4 py-4">{{ loan.amount || 0 | currency:"INR":"symbol":"1.0-0" }}</td>
            <td class="px-4 py-4">{{ loan.tenure || 0 }} days</td>
            <td class="px-4 py-4">{{ outstanding(loan) | currency:"INR":"symbol":"1.0-0" }}</td>
            <td class="px-4 py-4"><app-status-pill [status]="loan.status" /></td>
            <td class="px-4 py-4" *ngIf="actions.length">
              <div class="flex flex-wrap gap-2">
                <button class="btn-secondary !px-3 !py-1.5" type="button" *ngFor="let action of actions" (click)="actionClick.emit({ action, loan })">{{ action }}</button>
              </div>
            </td>
          </tr>
          <tr *ngIf="!loans.length">
            <td class="px-4 py-8 text-center text-slate-500" [attr.colspan]="actions.length ? 7 : 6">No records found</td>
          </tr>
        </tbody>
      </table>
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class LoanTableComponent {
  @Input() loans: Loan[] = [];
  @Input() actions: string[] = [];
  @Output() actionClick = new EventEmitter<{ action: string; loan: Loan }>();

  outstanding(loan: Loan): number {
    return Math.max((loan.totalRepayment ?? 0) - (loan.paidAmount ?? 0), 0);
  }
}
