export default function SectionHead({ title, icon, action, onAction }) {
  return (
    <div className="section-head">
      <h2>
        {icon}
        {title}
      </h2>
      {onAction && (
        <button type="button" className="see-all" onClick={onAction}>
          {action ?? 'See all'}
        </button>
      )}
    </div>
  )
}
