import React, { Component } from "react";
import { Button } from "react-bootstrap";
import Person from "./components/ProfileCard";
import NavBar from "./components/NavBar";

export default class App extends Component {
  constructor(props) {
    super(props);
    this.state = {
      show: true,
    };
  }
  toggleShow = () => {
    this.setState({ show: !this.state.show });
  };
  render() {
    //  console.log(this.state.show)
    return (
      <>
        <NavBar userName="user123" />
        {this.state.show && <Person exp1="3" exp2="2" birthYear={1998} />}
        <div className="d-flex justify-content-center mt-3">
          <Button onClick={() => this.toggleShow()} variant="black">
            {this.state.show ? "⌣" : "👁️"}
          </Button>
        </div>
      </>
    );
  }
}
