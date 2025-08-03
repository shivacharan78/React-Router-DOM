import './App.css';
import AboutPage from './Pages/About';
import HomePage from './Pages/Home';
import ContactPage from './Pages/Contact';
import { Routes, Route } from 'react-router-dom';
import NavBar from './Component/Navbar';
import UserPage from './Pages/User';
import Dashboard from './Pages/Dashboard';
import Settings from './Pages/Settings';
import Profile from './Pages/Profile';

function App() {
  return (
    <>
      <NavBar />

      <div className="container mt-4">
        <Routes>
          <Route path="/" element={<h1 className="text-center">This is the base location</h1>} />
          <Route path="/home" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/user/:name" element={<UserPage />} />
          <Route path="/dashboard/:name" element={<Dashboard />}>
            <Route path="settings" element={<Settings />} />
            <Route path="profile" element={<Profile />} />
          </Route>
          <Route path="*" element={<h1 className="text-danger text-center">404 Page Not Found</h1>} />
        </Routes>
      </div>
    </>
  );
}

export default App;
