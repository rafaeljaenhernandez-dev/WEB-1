import { Component } from "react";

// Reto: si un componente revienta al renderizar, se muestra esto en vez de una pantalla en blanco.
// Los error boundaries siguen siendo componentes de clase en React 19.
export default class ErrorBoundary extends Component {
  state = { error: null };

  static getDerivedStateFromError(error) {
    return { error };
  }

  render() {
    if (this.state.error) {
      return (
        <div className="tarjeta aviso-error">
          <p>Algo se ha roto en Mission Control: {this.state.error.message}</p>
          <button onClick={() => this.setState({ error: null })}>Reintentar</button>
        </div>
      );
    }
    return this.props.children;
  }
}
