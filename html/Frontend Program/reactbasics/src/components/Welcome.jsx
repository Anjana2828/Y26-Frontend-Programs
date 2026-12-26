import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";

function Welcome() {
  const navigate = useNavigate();

  return (
    <div>
      <h2>Hello to Welcome Page</h2>
      <button onClick={() => navigate("/user")}>
        USER PAGE
      </button>
      <br />  
      <Link to="/admin">ADMIN PAGE</Link>
    </div>
  );
}

export default Welcome;