import { useState } from 'react';
import axios from 'axios';

export default function Login({ setToken }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post('/api/auth/login', { email, password });
      localStorage.setItem('token', res.data.token); // Guardamos el token
      setToken(res.data.token); // Avisamos que ya entró
    } catch (err) { 
      alert('Error: Credenciales incorrectas o usuario no existe'); 
    }
  };

  return (
    <div style={{textAlign: 'center', marginTop: '50px', fontFamily: 'sans-serif'}}>
      <h2>Acceso Sistema MTB</h2>
      <form onSubmit={handleLogin}>
        <input 
          type="email" 
          placeholder="Email" 
          onChange={e => setEmail(e.target.value)} 
          required 
          style={{padding: '10px', margin: '5px', width: '200px'}}
        /><br/>
        <input 
          type="password" 
          placeholder="Password" 
          onChange={e => setPassword(e.target.value)} 
          required 
          style={{padding: '10px', margin: '5px', width: '200px'}}
        /><br/><br/>
        <button type="submit" style={{padding: '10px 20px', cursor: 'pointer'}}>Entrar</button>
      </form>
    </div>
  );
}