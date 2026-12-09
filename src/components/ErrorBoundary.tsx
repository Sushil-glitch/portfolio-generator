import { Component, type ReactNode } from 'react'
import { Link } from 'react-router-dom'

type Props = { children: ReactNode; resetKey?: string }
type State = { hasError: boolean }

export default class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false }

  static getDerivedStateFromError(): State {
    return { hasError: true }
  }

  componentDidUpdate(prevProps: Props) {
    if (this.state.hasError && prevProps.resetKey !== this.props.resetKey) {
      this.setState({ hasError: false })
    }
  }

  render() {
    if (!this.state.hasError) return this.props.children
    return (
      <div className="notice">
        <h1>Something went wrong</h1>
        <p>This page ran into an unexpected error.</p>
        <div className="row">
          <button type="button" className="btn btn-ink" onClick={() => window.location.reload()}>
            Reload page
          </button>
          <Link to="/" className="btn btn-line">
            Go home
          </Link>
        </div>
      </div>
    )
  }
}
