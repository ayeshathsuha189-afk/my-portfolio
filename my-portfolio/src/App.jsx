import Card from "./components/Card";
import "./App.css";

function App() {
  return (
    <div className="App">
      <header>
        <h1>My Portfolio</h1>
      </header>

      <div className="card-container">
        <Card
          title="Web Development"
          description="I enjoy building responsive and modern websites using React."
          image="https://via.placeholder.com/200"
        />
        <Card
          title="Photography"
          description="Capturing moments through my camera is my passion."
          image="https://via.placeholder.com/200"
        />
        <Card
          title="Music"
          description="I love listening to and creating music in my free time."
          image="https://via.placeholder.com/200"
        />
        <Card
          title="Gaming"
          description="Exploring open worlds and strategy games excites me."
          image="https://via.placeholder.com/200"
        />
      </div>
    </div>
  );
}

export default App;
