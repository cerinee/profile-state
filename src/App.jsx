import React from 'react';
import './App.css';

class App extends React.Component {
  constructor(props) {
    super(props);
    
    // Initialize state
    this.state = {
      person: {
        fullName: "John Doe",
        bio: "A passionate software developer with 5 years of experience in React and Node.js.",
        imgSrc: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=200&q=80",
        profession: "Software Developer"
      },
      shows: false,
      mountTime: new Date(),
      timeSinceMount: 0
    };
    
    // Bind methods
    this.toggleShow = this.toggleShow.bind(this);
  }

  // Toggle the shows state
  toggleShow() {
    this.setState(prevState => ({
      shows: !prevState.shows
    }));
  }

  // Component lifecycle methods
  componentDidMount() {
    // Set up interval to update time since mount
    this.intervalId = setInterval(() => {
      const currentTime = new Date();
      const timeDiff = Math.floor((currentTime - this.state.mountTime) / 1000); // in seconds
      this.setState({
        timeSinceMount: timeDiff
      });
    }, 1000);
  }

  componentWillUnmount() {
    // Clear interval when component unmounts
    if (this.intervalId) {
      clearInterval(this.intervalId);
    }
  }

  render() {
    const { person, shows, timeSinceMount } = this.state;

    return (
      <div className="App">
        <header className="App-header">
          <h1>Person Profile App</h1>
          
          <button onClick={this.toggleShow} className="toggle-btn">
            {shows ? 'Hide Profile' : 'Show Profile'}
          </button>

          {/* Time since mount */}
          <div className="time-counter">
            <p>Time since component mounted: {timeSinceMount} seconds</p>
          </div>

          {/* Conditional rendering based on shows state */}
          {shows && (
            <div className="profile-card">
              <div className="profile-image">
                <img 
                  src={person.imgSrc} 
                  alt={person.fullName}
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = "https://via.placeholder.com/200x200?text=Profile+Image";
                  }}
                />
              </div>
              
              <div className="profile-info">
                <h2>{person.fullName}</h2>
                <h3>{person.profession}</h3>
                <p>{person.bio}</p>
              </div>
            </div>
          )}

          {/* Fallback message when profile is hidden */}
          {!shows && (
            <div className="hidden-message">
              <p>Click the button above to show the profile</p>
            </div>
          )}
        </header>
      </div>
    );
  }
}

export default App;