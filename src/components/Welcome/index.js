import {Component} from 'react'
import './index.css'

class Welcome extends Component {
  state = {isSubscribed: false}

  onSubscribe = () => {
    this.setState(prevState => ({
      isSubscribed: !prevState.isSubscribed,
    }))
  }

  renderButton = () => {
    const {isSubscribed} = this.state

    if (isSubscribed) {
      return (
        <button type="button" className="button" onClick={this.onSubscribe}>
          Subscribed
        </button>
      )
    }

    return (
      <button type="button" className="button" onClick={this.onSubscribe}>
        Subscribe
      </button>
    )
  }

  render() {
    return (
      <div className="container">
        <h1 className="heading">Welcome</h1>

        <p className="description">Thank you! Happy Learning</p>

        {this.renderButton()}
      </div>
    )
  }
}

export default Welcome
