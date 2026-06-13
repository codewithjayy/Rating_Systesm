import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";

import Login from "../pages/Auth/Login";
import Register from "../pages/Auth/Register";

import Dashboard from "../pages/Admin/Dashboard";
import StoreList from "../pages/User/StoreList";
import OwnerDashboard from "../pages/Owner/OwnerDashboard";
import ProtectedRoute from "../components/ProtectedRoute";
import Users from "../pages/Admin/Users";
import Stores from "../pages/Admin/Stores";
import Ratings from "../pages/Admin/Ratings";
const AppRoutes = () => {
  return (
    <BrowserRouter>
      <Routes>

        <Route
          path="/"
          element={<Login />}
        />

        <Route
          path="/login"
          element={<Login />}
        />

        <Route
          path="/register"
          element={<Register />}
        />

<Route
  path="/admin/dashboard"
  element={
    <ProtectedRoute role="ADMIN">
      <Dashboard />
    </ProtectedRoute>
  }
/>

<Route
  path="/stores"
  element={
    <ProtectedRoute>
      <StoreList />
    </ProtectedRoute>
  }
/>

<Route
  path="/owner/dashboard"
  element={
    <ProtectedRoute role="OWNER">
      <OwnerDashboard />
    </ProtectedRoute>
  }
/>


<Route
  path="/admin/users"
  element={
    <ProtectedRoute
      role="ADMIN"
    >
      <Users />
    </ProtectedRoute>
  }
/>

<Route
  path="/admin/stores"
  element={
    <ProtectedRoute role="ADMIN">
      <Stores />
    </ProtectedRoute>
  }
/>

<Route
  path="/admin/ratings"
  element={
    <ProtectedRoute
      role="ADMIN"
    >
      <Ratings />
    </ProtectedRoute>
  }
/>
      </Routes>
    </BrowserRouter>
  );
};



export default AppRoutes;