import { useState } from "react";
import { Login } from "./components/Login";
import { Dashboard } from "./components/Dashboard";
import { CentralAdminPortal } from "./components/CentralAdminPortal";
import type { User } from "./types";

function App() {
  const [user, setUser] = useState<User | null>(null);

  const handleLogin = (loggedInUser: User) => {
    setUser(loggedInUser);
  };

  const handleLogout = () => {
    if (confirm("Are you sure you want to logout?")) {
      setUser(null);
    }
  };

  if (!user) {
    return <Login onLogin={handleLogin} />;
  }

  // Route to Central Admin Portal if user is central admin
  if (user.isCentralAdmin) {
    return <CentralAdminPortal user={user} onLogout={handleLogout} />;
  }

  // Otherwise, route to branch dashboard
  return <Dashboard user={user} onLogout={handleLogout} />;
}

export default App;