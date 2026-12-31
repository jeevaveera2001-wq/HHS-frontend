import {
  Component,
} from "react";

import ServerDownError from "../ServerDownError/ServerDownError";

class ErrorBoundary extends Component {
  constructor(props) {
    super(props);

    this.state = {
      hasError: false,
      errorMessage: "",
    };
  }

  static getDerivedStateFromError(
    error
  ) {
    return {
      hasError: true,

      errorMessage:
        error?.message ||
        "An unexpected application error occurred.",
    };
  }

  componentDidCatch(
    error,
    errorInformation
  ) {
    console.error(
      "HHS application error:",
      error
    );

    console.error(
      "Component stack:",
      errorInformation
        ?.componentStack
    );
  }

  handleReload = () => {
    window.location.reload();
  };

  handleReturnHome = () => {
    window.location.assign("/");
  };

  render() {
    if (this.state.hasError) {
      return (
        <ServerDownError
          onRetry={this.handleReload}
        />
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;