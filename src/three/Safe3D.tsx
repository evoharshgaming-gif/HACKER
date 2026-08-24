import { Component, type ReactNode } from 'react';

interface Props {
  children: ReactNode;
  /** Rendered when WebGL fails or throws */
  fallback: ReactNode;
  className?: string;
}

interface State {
  failed: boolean;
}

/** Error boundary so a broken WebGL context never leaves a black canvas */
export default class Safe3D extends Component<Props, State> {
  state: State = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch(err: unknown) {
    console.warn('[3D] falling back to static visual:', err);
  }

  render() {
    if (this.state.failed) return <>{this.props.fallback}</>;
    return <div className={this.props.className}>{this.props.children}</div>;
  }
}
