import type { WatchStatus } from '../mocks/moviesMock'

interface StatusBadgeProps {
  status: WatchStatus
}

const STATUS_LABELS: Record<WatchStatus, string> = {
  watched: 'Просмотрено',
  watching: 'Смотрю',
  planned: 'В планах',
}

export function StatusBadge({ status }: StatusBadgeProps) {
  return (
    <span className={`status-badge status-${status}`}>
      {STATUS_LABELS[status]}
    </span>
  )
}
