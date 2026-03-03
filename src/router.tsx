import { createBrowserRouter, Outlet } from "react-router";

import Header from "./components/Header";
import Nav from "./components/Nav";
import Footer from "./components/Footer";

import Home from "./components/mains/Home";
import Education from "./components/mains/Education";
import Employment from "./components/mains/Employment";
import Achievements from "./components/mains/Achievements";
import References from "./components/mains/References";
import Documents from "./components/mains/Documents";
import Projects from "./components/mains/Projects";

function Layout() {
  return (
    <div id="wrapper">
      <Header />

      <div id="nav-main">
        <Nav />
        <Outlet />
      </div>

      <Footer />
    </div>
  );
}

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      { index: true, element: <Home /> },
      { path: "education", element: <Education /> },
      { path: "employment", element: <Employment /> },
      { path: "achievements", element: <Achievements /> },
      { path: "references", element: <References /> },
      { path: "documents", element: <Documents /> },
      { path: "projects", element: <Projects /> },
    ],
  },
]);

export default router;