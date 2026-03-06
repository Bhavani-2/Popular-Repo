// Write your code here
import './index.css'

const LanguageFilterItem = props => {
  const {details, changeLanguage, isActive} = props

  const {language, id} = details
  const languageButton = () => {
    changeLanguage(id)
  }

  const buttonClassName = isActive ? 'active button' : 'button'
  return (
    <li className="list">
      <button
        className={buttonClassName}
        type="button"
        onClick={languageButton}
      >
        {language}
      </button>
    </li>
  )
}

export default LanguageFilterItem
