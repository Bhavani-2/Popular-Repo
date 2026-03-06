import {Component} from 'react'
import Loader from 'react-loader-spinner'
import LanguageFilterItem from '../LanguageFilterItem'
import RepositoryItem from '../RepositoryItem'
import './index.css'

const languageFiltersData = [
  {id: 'ALL', language: 'All'},
  {id: 'JAVASCRIPT', language: 'Javascript'},
  {id: 'RUBY', language: 'Ruby'},
  {id: 'JAVA', language: 'Java'},
  {id: 'CSS', language: 'CSS'},
]

// Write your code here

const apiStatusConst = {
  initial: 'INITIAL',
  success: 'SUCCESS',
  inProgress: 'IN_PROGRESS',
  failure: 'FAILURE',
}
class GithhubPopularRepos extends Component {
  state = {
    isLanguageSelected: languageFiltersData[0].id,
    gitData: [],
    apiStatus: apiStatusConst.initial,
  }

  componentDidMount() {
    this.getData()
  }

  getData = async () => {
    this.setState({apiStatus: apiStatusConst.inProgress})
    const {isLanguageSelected} = this.state

    const url = `https://apis.ccbp.in/popular-repos?language=${isLanguageSelected}`

    const response = await fetch(url)
    const data = await response.json()
    const formatedData = data.popular_repos.map(each => ({
      avatarUrl: each.avatar_url,
      forksCount: each.forks_count,
      id: each.id,
      issuesCount: each.issues_count,
      name: each.name,
      starsCount: each.stars_count,
    }))

    this.setState({gitData: formatedData, apiStatus: apiStatusConst.success})
    if (response.status === 401) {
      this.setState({apiStatus: apiStatusConst.failure})
    }
  }

  changeLanguage = id => {
    this.setState({isLanguageSelected: id}, this.getData)
  }

  renderLoadingView = () => (
    <div data-testid="loader">
      <Loader type="ThreeDots" color="#0284c7" height={80} width={80} />
    </div>
  )

  renderFailureView = () => (
    <div className="failure-container">
      <img
        src="https://assets.ccbp.in/frontend/react-js/api-failure-view.png"
        alt="failure view"
        className="failure-img"
      />
      <h1 className="failure-head">Something Went Wrong</h1>
    </div>
  )

  renderSuucessView = () => {
    const {gitData} = this.state
    console.log(gitData)
    return (
      <ul className="unorder-item-container">
        {gitData.map(each => (
          <RepositoryItem details={each} key={each.id} />
        ))}
      </ul>
    )
  }

  renderList = () => {
    const {apiStatus} = this.state

    switch (apiStatus) {
      case apiStatusConst.inProgress:
        return this.renderLoadingView()
      case apiStatusConst.success:
        return this.renderSuucessView()
      case apiStatusConst.failure:
        return this.renderFailureView()
      default:
        return null
    }
  }

  render() {
    const {isLanguageSelected} = this.state

    return (
      <div className="git-main-container">
        <h1 className="heading">Popular</h1>
        <ul className="unorder-list">
          {languageFiltersData.map(each => (
            <LanguageFilterItem
              details={each}
              key={each.id}
              changeLanguage={this.changeLanguage}
              isActive={each.id === isLanguageSelected}
            />
          ))}
        </ul>
        {this.renderList()}
      </div>
    )
  }
}

export default GithhubPopularRepos
