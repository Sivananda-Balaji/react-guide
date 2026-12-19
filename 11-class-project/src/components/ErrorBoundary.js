import { Component } from "react";

class ErrorBoundary extends Component {
  constructor() {
    super();
    this.state = {
      hasErrors: false,
    };
  }
  componentDidCatch(error) {
    console.log(error);
    this.setState({ hasErrors: true });
  }
  render() {
    if (this.state.hasErrors) {
      return <h1>Something went wrong!!</h1>;
    }
    return this.props.children;
  }
}

export default ErrorBoundary;
