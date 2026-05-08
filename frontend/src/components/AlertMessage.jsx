import { useEffect } from 'react'

export default function AlertMessage({ alert, onClose }) {
  useEffect(() => {
    if (!alert) return
    const timer = setTimeout(onClose, 4000)
    return () => clearTimeout(timer)
  }, [alert, onClose])

  if (!alert) return null

  return (
    <div
      className={`alert alert-${alert.type} alert-dismissible alert-floating d-flex align-items-center gap-2`}
      role="alert"
    >
      <span>{alert.message}</span>
      <button
        type="button"
        className="btn-close ms-auto"
        onClick={onClose}
        aria-label="Cerrar"
      />
    </div>
  )
}
