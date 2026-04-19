import { useState } from 'react'; 
import './App.css';
import Login from "./components/Login";
import Register from "./components/Register";
import ForgotPassword from "./components/ForgotPassword";
import Pantry from "./components/Pantry";

function App() {
  const [page, setPage] = useState('login');

  return (
    <div className="App">
      {/* Logika Navigasi Halaman */}
      {page === 'login' && <Login setPage={setPage} />}
      {page === 'register' && <Register setPage={setPage} />}
      {page === 'forgot' && <ForgotPassword setPage={setPage} />}
      {page === 'pantry' && <Pantry setPage={setPage} />}
    </div>
  );
}

export default App;