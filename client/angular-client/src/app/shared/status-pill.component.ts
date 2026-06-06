import { NgClass } from "@angular/common";
import { ChangeDetectionStrategy, Component, Input } from "@angular/core";
import { LoanStatus } from "../core/models";

@Component({
  selector: "app-status-pill",
  standalone: true,
  imports: [NgClass],
  template: `
    <span class="rounded-full px-2.5 py-1 text-xs font-bold" [ngClass]="classes">
      {{ status }}
    </span>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class StatusPillComponent {
  @Input({ required: true }) status!: LoanStatus;

  get classes(): string {
    const map: Record<string, string> = {
      APPLIED: "bg-sky/10 text-sky",
      PENDING: "bg-gold/10 text-gold",
      SANCTIONED: "bg-mint/10 text-mint",
      DISBURSED: "bg-indigo-100 text-indigo-700",
      CLOSED: "bg-slate-200 text-slate-700",
      REJECTED: "bg-coral/10 text-coral"
    };
    return map[this.status] ?? "bg-slate-100 text-slate-600";
  }
}
