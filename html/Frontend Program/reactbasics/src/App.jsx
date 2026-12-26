import { useNavigate } from "react-router-dom";

function App() {
  const navigate = useNavigate();

  return (
    <div>
      <h2>Login Page</h2>
      <button onClick={() => navigate("/home")}>
        Home Page
      </button>
    </div>
  );
}

export default App;