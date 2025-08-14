

// // 
// import { Link } from "react-router-dom";

// function Navbar() {
//   return (
//     <nav className="navbar navbar-expand-lg navbar-dark bg-dark px-4 text-uppercase shadow-md sticky-top custom-navbar">
//       <Link className="navbar-brand fw-bold fs-3" to="/">
//         Ranjani Saloon
//       </Link>

//       <button
//         className="navbar-toggler"
//         type="button"
//         data-bs-toggle="collapse"
//         data-bs-target="#navbarSupportedContent"
//       >
//         <span className="navbar-toggler-icon"></span>
//       </button>

//       <div className="collapse navbar-collapse" id="navbarSupportedContent">
//         <ul className="navbar-nav ms-auto">
//           <li className="nav-item">
//             <Link className="nav-link fs-5 px-3 custom-link" to="/">
//               Home
//             </Link>
//           </li>
//           <li className="nav-item">
//             <Link className="nav-link fs-5 px-3 custom-link" to="/about">
//               About
//             </Link>
//           </li>
//           <li className="nav-item">
//             <Link className="nav-link fs-5 px-3 custom-link" to="/service">
//               Service
//             </Link>
//           </li>
//           <li className="nav-item">
//             <Link className="nav-link fs-5 px-3 custom-link" to="/gallery">
//               Gallery
//             </Link>
//           </li>
//           <li className="nav-item">
//             <Link className="nav-link fs-5 px-3 custom-link" to="/price">
//               Price
//             </Link>
//           </li>
//           <li className="nav-item">
//             <Link className="nav-link fs-5 px-3 custom-link" to="/contact">
//               Contact
//             </Link>
//           </li>
//         </ul>
//       </div>
//     </nav>
//   );
// }

// export default Navbar;
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark px-4 text-uppercase shadow-md sticky-top custom-navbar">
      
      {/* Brand Name */}
      <Link className="navbar-brand fw-bold fs-3" to="/">
        Ranjani Saloon
      </Link>

      {/* Toggler Button for Mobile */}
      <button
        className="navbar-toggler"
        type="button"
        data-bs-toggle="collapse"
        data-bs-target="#navbarSupportedContent"
        aria-controls="navbarSupportedContent"
        aria-expanded="false"
        aria-label="Toggle navigation"
      >
        <span className="navbar-toggler-icon"></span>
      </button>

      {/* Collapsible Menu */}
      <div className="collapse navbar-collapse" id="navbarSupportedContent">
        <ul className="navbar-nav ms-auto">
          <li className="nav-item">
            <Link className="nav-link fs-5 px-3 custom-link" to="/">
              Home
            </Link>
          </li>
          <li className="nav-item">
            <Link className="nav-link fs-5 px-3 custom-link" to="/about">
              About
            </Link>
          </li>
          <li className="nav-item">
            <Link className="nav-link fs-5 px-3 custom-link" to="/service">
              Service
            </Link>
          </li>
          <li className="nav-item">
            <Link className="nav-link fs-5 px-3 custom-link" to="/gallery">
              Gallery
            </Link>
          </li>
          <li className="nav-item">
            <Link className="nav-link fs-5 px-3 custom-link" to="/price">
              Price
            </Link>
          </li>
          <li className="nav-item">
            <Link className="nav-link fs-5 px-3 custom-link" to="/contact">
              Contact
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;
