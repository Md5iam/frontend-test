import type { Shipment } from '../mockData'
import { Badge } from './Badge'

interface TableProps {
  shipments: Shipment[]
}

export function Table({ shipments }: TableProps) {
  return (
    <div className="overflow-x-auto rounded-[12px] border border-[var(--color-border)] bg-[var(--color-card)] shadow-[var(--shadow-sm)]">
      <table className="w-full min-w-[640px] border-collapse text-left text-sm">
        <thead>
          <tr className="border-b border-[var(--color-border)] bg-[var(--color-background)] text-xs font-bold text-[var(--color-foreground)]">
            <th scope="col" className="px-4 py-3.5">
              Tracking ID
            </th>
            <th scope="col" className="px-4 py-3.5">
              Recipient
            </th>
            <th scope="col" className="px-4 py-3.5">
              Destination
            </th>
            <th scope="col" className="px-4 py-3.5">
              Service
            </th>
            <th scope="col" className="px-4 py-3.5">
              Weight
            </th>
            <th scope="col" className="px-4 py-3.5">
              ETA / Update
            </th>
            <th scope="col" className="px-4 py-3.5">
              Status
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-[var(--color-border)]">
          {shipments.length === 0 ? (
            <tr>
              <td
                colSpan={7}
                className="px-4 py-8 text-center text-sm text-[var(--color-muted-foreground)]"
              >
                No shipments match the selected filter.
              </td>
            </tr>
          ) : (
            shipments.map((shipment) => (
              <tr
                key={shipment.id}
                className="courierms-transition hover:bg-[var(--color-background)]/60"
              >
                <td className="courierms-tabular px-4 py-3.5 font-bold text-[var(--color-foreground)]">
                  {shipment.id}
                </td>
                <td className="px-4 py-3.5 font-semibold text-[#0F172A]">
                  {shipment.recipient}
                </td>
                <td className="px-4 py-3.5 text-[var(--color-muted-foreground)]">
                  {shipment.destination}
                </td>
                <td className="px-4 py-3.5 text-[var(--color-muted-foreground)]">
                  {shipment.service}
                </td>
                <td className="courierms-tabular px-4 py-3.5 text-[var(--color-muted-foreground)]">
                  {shipment.weightKg.toFixed(1)} kg
                </td>
                <td className="px-4 py-3.5 text-[var(--color-muted-foreground)]">
                  {shipment.eta}
                </td>
                <td className="px-4 py-3.5">
                  <Badge status={shipment.status} />
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  )
}
