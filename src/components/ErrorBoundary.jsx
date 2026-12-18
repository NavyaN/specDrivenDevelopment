import { Component } from 'react';

class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('Error caught by boundary:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-pastel-cream p-4">
          <div className="bg-white rounded-lg shadow-medium p-8 max-w-md text-center">
            <h1 className="text-2xl font-bold text-pastel-charcoal mb-4">
              Oops! Something went wrong
            </h1>
            <p className="text-pastel-warmGray mb-6">
              {this.state.error?.message || 'An unexpected error occurred'}
            </p>
            <button
              onClick={() => window.location.reload()}
              className="bg-pastel-blush-200 hover:bg-pastel-blush-300 text-pastel-charcoal py-2 px-4 rounded-lg transition"
            >
              Reload Page
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
