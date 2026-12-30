//JavaScript
function LanguageToggle({ lang, onChangeLang, label }) {
  return (
    <div className="lang-toggle" role="group" aria-label={label}>
      <button
        type="button"
        className={`lang-btn ${lang === 'en' ? 'is-active' : ''}`}
        onClick={() => onChangeLang('en')}
        aria-pressed={lang === 'en'}
      >
        EN
      </button>
      <button
        type="button"
        className={`lang-btn ${lang === 'id' ? 'is-active' : ''}`}
        onClick={() => onChangeLang('id')}
        aria-pressed={lang === 'id'}
      >
        ID
      </button>
    </div>
  )
}

export default LanguageToggle