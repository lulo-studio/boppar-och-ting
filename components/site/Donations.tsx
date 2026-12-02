import { INSTAGRAM_URL } from "@/lib/data/config";
import { getDonations, getDonationTotal } from "@/lib/data/donations";
import { formatDonationDate, formatKr } from "@/lib/format";

// Räknas ut när sajten byggs, från lib/data/donations.ts.

/** Totalt insamlat, t.ex. "16 510 kr". */
export function DonationTotal() {
  return <>{formatKr(getDonationTotal())}</>;
}

/** Kort lista med de senaste gåvorna (startsidan). */
export function DonationLatest({ count = 3 }: { count?: number }) {
  return (
    <ul className="donation-list">
      {getDonations().slice(0, count).map((d) => (
        <li key={d.date + d.org}>
          <span>{formatDonationDate(d.date)} · {d.org}</span>
          <strong>{formatKr(d.amount)}</strong>
        </li>
      ))}
    </ul>
  );
}

/** Alla gåvor med länk till kvittot (Välgörenhet). */
export function DonationTable() {
  return (
    <div className="donation-table">
      {getDonations().map((d) => (
        <a key={d.date + d.org} className="donation-row" href={d.receipt || INSTAGRAM_URL} target="_blank" rel="noopener">
          <span className="donation-date">{formatDonationDate(d.date)}</span>
          <span className="donation-org">{d.org}</span>
          <strong className="donation-amount">{formatKr(d.amount)}</strong>
          <span className="donation-link">Kvitto ↗</span>
        </a>
      ))}
    </div>
  );
}
