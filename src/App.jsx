import React from 'react';
import './App.css';

class App extends React.Component {
  state = {
    person : {
        fullName: "Someone",
        imgSrc: "image-source.png",
        profession: "Unknown Profession",
        bio: "A person that nobody knows, and always mind his own business",
    },
    shows : false,
    secondsSinceMounted: 0 
  }
  
  intervalId = null;
  
  componentDidMount() {
    this.intervalId = setInterval(() => {
      this.setState(prevState => ({
        secondsSinceMounted: prevState.secondsSinceMounted + 1
      }));
    }, 1000);
  }
  
  componentWillUnmount() {
    if (this.intervalId) {
      clearInterval(this.intervalId);
    }
  }
  
  toggleShow = () => {
    this.setState(prevState => ({
        shows: !prevState.shows
    }));
  }
	render() {
    const { person, shows, secondsSinceMounted } = this.state;
		return(
			<>
        <h1>Person Profile App</h1>
        <p className="timer">
          Time since mounted: {secondsSinceMounted} seconds
        </p>
        <button onClick={this.toggleShow}>
            {shows ? 'Hide Profile' : 'Show Profile'}
        </button>
        {shows && (
            <div className="profile-card">
                <img src={person.imgSrc} alt={person.fullName} />
                <h2>{person.fullName}</h2>
                <h3>{person.profession}</h3>
                <p>{person.bio}</p>
            </div>
        )}
			</>
		)
  }
}

export default App;
