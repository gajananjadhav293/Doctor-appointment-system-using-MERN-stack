// import React from 'react'
// import { NavLink } from "react-router-dom";

// import {Mail,Phone} from 'lucide-react';
// const Navbar = () => {
//    return (
//     <div >
//         <div className="bg-sky-500 flex p-2 ]" >
//             <div className='flex gap-5'>
//      <Mail /><a href="tel :8669200950">8669200959</a>
//         <Phone />
//         <a href="mailto:jgajanan095@gmail.com"> jgajanan095@gmail.com</a>
// </div>
//  </div>

         
//       <NavLink
//   to="/"
//   className={({ isActive }) =>
//     `px-4 py-2 rounded-md text-sm font-medium transition-colors duration-300
//      ${isActive 
//         ? "bg-blue-600 text-white" 
//         : "text-gray-700 hover:bg-blue-100 hover:text-blue-600"
//      }`
//   }
// >
//   Home
// </NavLink>
   
//       <NavLink to="/about">About</NavLink>
//       <NavLink to="/services">Services</NavLink>
//       <NavLink to="/doctor">Doctor</NavLink>
//       <NavLink to="/contact">Contact</NavLink>
//       <NavLink to="/login">Login</NavLink>
//       </div>
    
//   );
// }

// export default Navbar
import React from "react";
import { NavLink } from "react-router-dom";
import { Mail, Phone } from "lucide-react";

const Navbar = () => {
  const navLinkClass = ({ isActive }) =>
    `px-4 py-2 rounded-md text-sm font-medium transition-colors duration-300
     ${
       isActive
         ? "bg-blue-600 text-white"
         : "text-gray-700 hover:bg-blue-100 hover:text-blue-600"
     }`;

  return (
    <div>
      {/* Top Contact Bar */}
      <div className="bg-sky-500 text-white flex justify-between px-6 py-2">
        <div className="flex items-center gap-4 text-sm">
          <Phone size={16} />
          <a href="tel:8669200959" className="hover:underline">
            8669200959
          </a>

          <Mail size={16} />
          <a
            href="mailto:jgajanan095@gmail.com"
            className="hover:underline"
          >
            jgajanan095@gmail.com
          </a>
        </div>
      </div>

      {/* Main Navbar */}
      <nav className="flex gap-4 px-6 py-3 shadow-md bg-white">
        <NavLink to="/" className={navLinkClass}>
          Home
        </NavLink>
        <NavLink to="/about" className={navLinkClass}>
          About
        </NavLink>
        <NavLink to="/services" className={navLinkClass}>
          Services
        </NavLink>
        <NavLink to="/doctor" className={navLinkClass}>
          Doctor
        </NavLink>
        <NavLink to="/contact" className={navLinkClass}>
          Contact
        </NavLink>
        <NavLink to="/login" className={navLinkClass}>
          Login
        </NavLink>
      </nav>
    </div>
  );
};

export default Navbar;
