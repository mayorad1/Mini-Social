import { Link } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";

function Navbar() {
  const { user, token } = useSelector(state => state.auth);
  const dispatch = useDispatch();

  const logout = () => {
    localStorage.removeItem("token");
    dispatch({ type: "LOGOUT" });
  };

  return (
    <nav style={{ background: "#eee", padding: "10px", marginBottom: "20px" }}>
      <Link to="/">Home</Link> | 
      {!token ? (
        <>
          <Link to="/login"> Login</Link> | 
          <Link to="/register"> Register</Link>
        </>
      ) : (
        <>
          <Link to="/profile"> Profile ({user?.username})</Link> | 
          <button onClick={logout}>Logout</button>
        </>
      )}
    </nav>
  );
}

export default Navbar;