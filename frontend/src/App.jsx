import { useState } from 'react';
import Login from './components/Login';
import Dashboard from './components/Dashboard';
import './App.css';

function App() {
  const [token, setToken] = useState(localStorage.getItem('token'));

  // Si no hay token, mandamos al usuario a la pantalla de Login
  if (!token) return <Login setToken={setToken} />;

  // Si sí hay token, mostramos el panel de inventario
  return (
    <div>
      <nav style={{display:'flex', justifyContent:'space-between', background:'#333', color:'white', padding:'1rem'}}>
        <h2>🚵‍♂️ MTB Inventory Admin</h2>
        <button onClick={() => { localStorage.removeItem('token'); setToken(null); }} style={{cursor:'pointer'}}>Cerrar Sesión</button>
      </nav>
      <Dashboard token={token} />
    </div>
  );
}

export default App;