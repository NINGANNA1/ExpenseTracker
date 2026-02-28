import { Link, NavLink, useLocation } from 'react-router-dom'; //library that enables routing in React for web apps.
//link is a special component that renders an anchor tag(<a>) without reloading the page.
//clicking it updates url and tells react router to render a diffeent component.

const Navbar = () => {
  const location = useLocation(); //It gives the current URL info. It updates whenever the route changes.

  return (
    <nav className="navbar">
      <h2>Expense Tracker</h2>
      <div>
        <Link to="/" className={location.pathname === '/' ? 'active' : ''}>
          Dashboard
        </Link>

        <Link
          to="/summary"
          className={location.pathname === '/summary' ? 'active' : ''}
        >
          Summary
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;

//to="/": when clicked, the URL becomes / and React Router renders the route that matches /.
