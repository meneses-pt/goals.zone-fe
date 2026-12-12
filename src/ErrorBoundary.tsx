import {Component, ReactNode} from "react";
import ErrorMessage from "./ErrorMessage";

interface State {
    error: Error | null;
}

/** Shows an error instead of a blank page when a page throws while rendering. */
class ErrorBoundary extends Component<{children: ReactNode}, State> {
    state: State = {error: null};

    static getDerivedStateFromError(error: Error): State {
        return {error};
    }

    render() {
        if (this.state.error) {
            return <ErrorMessage message={this.state.error.message} onRetry={() => window.location.reload()}/>;
        }
        return this.props.children;
    }
}

export default ErrorBoundary;
