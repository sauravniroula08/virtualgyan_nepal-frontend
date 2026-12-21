import type { ReactNode } from 'react'
import type { Student } from '../types'

export function Icon({ name }: { name: string }) {
  return <span className="material-symbols-outlined" aria-hidden="true">{name}</span>
}

export function StatCard({ title, value, note, iconName, tone }: {
  title: string
  value: string
  note?: string
  iconName: string
  tone: string
}) {
  return (
    <article className="stat-card">
      <header><div><p>{title}</p><strong>{value}</strong></div><span className={`stat-icon ${tone}`}><Icon name={iconName} /></span></header>
      {note && <p className="stat-note">{note}</p>}
    </article>
  )
}

export function Exam({ name, detail, status, tone }: {
  name: string
  detail: string
  status: string
  tone: string
}) {
  return <div className="exam-item"><div><strong>{name}</strong><span>{detail}</span></div><span className={`pill ${tone}`}>{status}</span></div>
}

export function FormSection({ title, children }: { title: string; children: ReactNode }) {
  return <section className="form-section"><h2>{title}</h2><div className="form-grid">{children}</div></section>
}

export function Field({ label, name, type = 'text', placeholder, defaultValue, required, wide, minLength, maxLength }: {
  label: string
  name: string
  type?: string
  placeholder?: string
  defaultValue?: string
  required?: boolean
  wide?: boolean
  minLength?: number
  maxLength?: number
}) {
  return <label className={`form-field ${wide ? 'wide-field' : ''}`}><span>{label}</span><input type={type} name={name} placeholder={placeholder} defaultValue={defaultValue} required={required} minLength={minLength} maxLength={maxLength} /></label>
}

export function Detail({ label, value, accent }: { label: string; value: string; accent?: boolean }) {
  return <div><dt>{label}</dt><dd className={accent ? 'success-text' : ''}>{value}</dd></div>
}

export function StatusBadge({ status }: { status: Student['status'] }) {
  return <span className={`status-badge ${status === 'Active' ? 'active' : 'inactive'}`}><i />{status}</span>
}

export function AdminPlaceholder({ title }: { title: string }) {
  return (
    <main className="page-content">
      <div className="page-heading"><div><h1>{title}</h1><p>This section is ready for upcoming administration tools.</p></div></div>
      <section className="panel placeholder-panel"><span className="placeholder-icon"><Icon name="construction" /></span><h2>{title} management</h2><p>Management features for this section will be available here.</p></section>
    </main>
  )
}
