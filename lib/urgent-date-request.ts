export const URGENT_DATE_REQUEST_EVENT = 'glam-by-efe:urgent-date-request'

export function requestUrgentDateRequest(eventDate: string) {
  window.dispatchEvent(
    new CustomEvent(URGENT_DATE_REQUEST_EVENT, { detail: { eventDate } }),
  )
}
