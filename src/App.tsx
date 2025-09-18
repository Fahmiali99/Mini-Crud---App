import { Suspense, useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "./App.css";
import Summary from "./pages/summary";
import Transaction from "./pages/transaction";
import Login from "./pages/auth/login";
import Registration from "./pages/auth/registration";
import Customer from "./pages/customer";
import Profile from "./pages/auth/profile";
import Middleware from "./middleware/protected-route";

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(
    !!localStorage.getItem("user-token")
  );

  const login = () => {
    setIsAuthenticated(true);
  };

  return (
    <Suspense fallback={<div>Loading...</div>}>
      <Router>
        <Routes>
          <Route
            path="/login"
            element={
              <Middleware isAuthenticated={isAuthenticated} isPublic>
                <Login onLogin={login} />
              </Middleware>
            }
          />
          <Route
            path="/registration"
            element={
              <Middleware isAuthenticated={isAuthenticated} isPublic>
                <Registration onRegist={login} />
              </Middleware>
            }
          />

          <Route
            path="/"
            element={
              <Middleware isAuthenticated={isAuthenticated}>
                <Summary />
              </Middleware>
            }
          />
          <Route
            path="/transaction"
            element={
              <Middleware isAuthenticated={isAuthenticated}>
                <Transaction />
              </Middleware>
            }
          />
          <Route
            path="/customer"
            element={
              <Middleware isAuthenticated={isAuthenticated}>
                <Customer />
              </Middleware>
            }
          />
          <Route
            path="/profile"
            element={
              <Middleware isAuthenticated={isAuthenticated}>
                <Profile />
              </Middleware>
            }
          />

          <Route path="*" element={<div>404 Not Found</div>} />
        </Routes>
      </Router>
    </Suspense>
  );
}

export default App;
