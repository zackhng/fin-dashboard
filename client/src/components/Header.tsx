import { useNavigate } from "react-router-dom";

function Header() {
  const navigate = useNavigate();

  return (
    <header>
      <button onClick={() => navigate("/")}>Home</button>
      <button onClick={() => navigate("/settings")}>Settings</button>
    </header>
  );
}

export default Header;
