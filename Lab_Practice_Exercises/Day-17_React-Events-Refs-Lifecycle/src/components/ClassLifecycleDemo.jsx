import { Component } from 'react';

export default class ClassLifecycleDemo extends Component {
  constructor(props) {
    super(props);
    this.state = { count: 0 };
  }
  componentDidMount() {
    console.log('[Class] componentDidMount');
  }
  componentDidUpdate(prevProps, prevState) {
    if (prevState.count !== this.state.count) {
      console.log('[Class] componentDidUpdate -> count:', this.state.count);
    }
  }
  componentWillUnmount() {
    console.log('[Class] componentWillUnmount');
  }
  render() {
    return (
      <div className="card">
        <h3>Exercise 3: Class Component Lifecycle</h3>
        <p>Count: {this.state.count}</p>
        <button onClick={() => this.setState((s) => ({ count: s.count + 1 }))}>Update Class State</button>
      </div>
    );
  }
}