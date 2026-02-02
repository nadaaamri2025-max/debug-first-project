import { Component } from "react";
import { Card } from "react-bootstrap";


export default class Person extends Component {
    constructor(props) {
        super(props);
        this.state = {
          person: {
            fullName: "Rania Toukebri",
            yearsOld: 28,
            bio: "Rania Toukebri is a prominent Tunisian aerospace engineer and space systems architect known for her significant contributions to international space exploration and her role as a pioneer for women in STEM within Africa and the Arab world ",
            imgSrc:
              "https://managers.tn/wp-content/uploads/2022/12/rania-toukebri.jpg",
            profession: "Aerospace Engineer",
          },
          time: 0,
        };
       
    }
componentDidMount() {
setInterval(() => { this.setState({time : this.state.time + 1}) }, 1000);
    }

  render() {
    let thisYear = new Date().getFullYear();
    return (
      <div className="container d-flex flex-column align-items-center">
        <h3>{this.state.time} sec</h3>
        <Card style={{ width: "18rem" }}>
          <Card.Img
            style={{ height: "230px" }}
            variant="top"
            src={this.state.person.imgSrc}
          />
          <Card.Body>
            <Card.Title style={{ fontWeight: "bold" }}>
              {this.state.person.fullName}
            </Card.Title>
            <Card.Text style={{ fontWeight: "bold" }}>
              Age : {this.state.person.yearsOld}
            </Card.Text>
            <Card.Text style={{ fontWeight: "bold" }}>
              Profession : {this.state.person.profession}
            </Card.Text>
            <Card.Text style={{ fontWeight: "bold" }}>
              experience : {Number(this.props.exp1) + Number(this.props.exp2)}
            </Card.Text>
            <Card.Text style={{ fontWeight: "bold" }}>
              Age : { thisYear - this.props.birthYear}
            </Card.Text>
            <Card.Text>bio : {this.state.person.bio}</Card.Text>
          </Card.Body>
        </Card>
      </div>
    );
  }
}
