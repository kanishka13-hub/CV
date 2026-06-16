import "./App.css";
import LeftSidebar from "./components/LeftSidebar";
import RightContent from "./components/RightContent";

function App() {
  return (
    <div className="container">
      <LeftSidebar />
      <RightContent />
    </div>
  );
}

export default App;