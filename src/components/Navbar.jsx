const Navbar = () => {
  const total = 25000;
  const token = true;

  return (
    <nav className="navbar navbar-dark bg-dark px-4 d-flex justify-content-between">
      
      <div className="d-flex align-items-center gap-3">
        <span className="navbar-brand mb-0 h1">Pizzería Mamma Mia!</span>

        <button className="btn btn-warning btn-sm">🍕 Home</button>

        {/* Botones según token */}
        {token ? (
          <>
            <button className="btn btn-outline-light btn-sm">🔓 Profile</button>
            <button className="btn btn-outline-light btn-sm">🔒 Logout</button>
          </>
        ) : (
          <>
            <button className="btn btn-outline-light btn-sm">🔐 Login</button>
            <button className="btn btn-outline-light btn-sm">🔐 Register</button>
          </>
        )}
      </div>

      <div>
        <button className="btn btn-success btn-sm">
          🛒 Total: ${total.toLocaleString("es-CL")}
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
