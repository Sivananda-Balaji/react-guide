import { Component } from "react";
import classes from "./Counter.module.css";
import { connect } from "react-redux";

class CounterClass extends Component {
  handleDecrement = () => {
    this.props.decrement();
  };
  handleIncrement = () => {
    this.props.increment();
  };
  toggleCounterHandler = () => {};

  render() {
    return (
      <main className={classes.counter}>
        <h1>Redux Class Counter</h1>
        <div className={classes.value}>{this.props.count}</div>
        <div>
          <button onClick={this.handleDecrement}>Decrement</button>
          <button onClick={this.handleIncrement}>Increment</button>
        </div>
        <button onClick={this.toggleCounterHandler}>Toggle Counter</button>
      </main>
    );
  }
}

const mapStateToProps = (state) => {
  return {
    count: state.count,
  };
};

const mapDispatchToProps = (dispatch) => {
  return {
    increment: () => dispatch({ type: "increment" }),
    decrement: () => dispatch({ type: "decrement" }),
  };
};

export default connect(mapStateToProps, mapDispatchToProps)(CounterClass);
