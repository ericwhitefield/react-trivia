import { Navigate, Outlet } from "react-router";
import { Link, createBrowserRouter } from "react-router-dom";
import "./menu.css";
import Home from "./pages/Home";
import Poke from "./pages/Poke";
import Stopwatch from "./pages/Stopwatch";
import { Fetcher } from "./pages/Fetcher";
import Memo from "./pages/Memo";

const pages = [
  {
    path: "Home",
    element: <Home />,
  },
  {
    path: "Memo",
    element: <Memo init={"hello world"} />,
  },
  {
    path: "Stopwatch",
    element: <Stopwatch />,
  },
  {
    path: "Fetcher",
    element: <Fetcher url="https://pokeapi.co/api/v2/pokemon/ditto" />,
  },
  {
    path: "Poke",
    element: <Poke />,
  },
];

export const routes = [
  {
    path: "/",
    element: <App />,
    children: [
      ...pages,
      { index: true, element: <Navigate to="/Home" replace /> },
      // Unmatched paths (including "/") fall back to the home page
      { path: "*", element: <Navigate to="/Home" replace /> },
    ],
  },
];

export const router = createBrowserRouter(routes);

export function App() {
  return (
    <>
      <ul className="menu">
        {pages.map((route) => {
          return (
            <li key={route.path}>
              <Link to={`/${route.path}`}>{route.path}</Link>
            </li>
          );
        })}
      </ul>

      <Outlet />
    </>
  );
}
