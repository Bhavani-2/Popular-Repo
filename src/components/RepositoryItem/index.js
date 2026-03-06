// Write your code here
import './index.css'

const RepositoryItem = props => {
  const {details} = props
  const {avatarUrl, forksCount, issuesCount, starsCount, name} = details

  return (
    <li className="repo-list">
      <img src={avatarUrl} alt={name} className="avatar-img" />
      <h1 className="item-head">{name}</h1>
      <div className="start-container">
        <img
          src="https://assets.ccbp.in/frontend/react-js/stars-count-img.png"
          alt="stars"
          className="star"
        />
        <p className="star-count-para">{starsCount} starts</p>
      </div>
      <div className="start-container">
        <img
          src="https://assets.ccbp.in/frontend/react-js/forks-count-img.png"
          alt="forks"
          className="star"
        />
        <p className="star-count-para">{forksCount} forks</p>
      </div>
      <div className="start-container">
        <img
          src="https://assets.ccbp.in/frontend/react-js/issues-count-img.png"
          alt="open issues"
          className="star"
        />
        <p className="star-count-para">{issuesCount} issues</p>
      </div>
    </li>
  )
}

export default RepositoryItem
