// Write your code here
import {Component} from 'react'
import './index.css'

class Stopwatch extends Component {
  state = {
    isRunning: false,
    timerInSeconds: 0,
  }

  componentWillUnmount() {
    clearInterval(this.timerId)
  }

  getFormattedTime = () => {
    const {timerInSeconds} = this.state
    const minutes = Math.floor(timerInSeconds / 60)
    const seconds = timerInSeconds % 60
    const formattedMinutes = minutes < 10 ? `0${minutes}` : minutes
    const formattedSeconds = seconds < 10 ? `0${seconds}` : seconds
    return `${formattedMinutes}:${formattedSeconds}`
  }

  incrementTime = () => {
    this.setState(prev => ({timerInSeconds: prev.timerInSeconds + 1}))
  }

  onStart = () => {
    this.timerId = setInterval(this.incrementTime, 1000)
    this.setState({isRunning: true})
  }

  onStop = () => {
    clearInterval(this.timerId)
    this.setState({isRunning: false})
  }

  onReset = () => {
    clearInterval(this.timerId)
    this.setState({
      isRunning: false,
      timerInSeconds: 0,
    })
  }

  render() {
    const {isRunning} = this.state
    const time = this.getFormattedTime()

    return (
      <div className="app-container">
        <h1 className="heading">Stopwatch</h1>
        <div className="stop-card">
          <img
            src="https://assets.ccbp.in/frontend/react-js/stopwatch-timer.png"
            alt="stopwatch"
            className="stop-watch"
          />
          <p className="Timer-heading">Timer</p>

          <h1 className="Time">{time}</h1>

          <div className="buttons-container">
            <button
              type="button"
              className="start btn"
              onClick={this.onStart}
              disabled={isRunning}
            >
              Start
            </button>
            <button
              type="button"
              className="stop btn"
              onClick={this.onStop}
              disabled={!isRunning}
            >
              Stop
            </button>
            <button type="button" className="reset btn" onClick={this.onReset}>
              Reset
            </button>
          </div>
        </div>
      </div>
    )
  }
}

export default Stopwatch
