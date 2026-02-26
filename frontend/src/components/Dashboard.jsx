import { useState, useEffect } from 'react';
import axios from 'axios';

export default function Dashboard({ token }) {
  const [productos, setProductos] = useState([]);
  const [form, setForm] = useState({ nombreArticulo:'', categoria:'Accesorios', marca:'', precio:0, stock:0 });
  
  // Esto adjunta el "gafete de seguridad" a cada petición
  const config = { headers: { Authorization: `Bearer ${token}` } };

  // Función para pedir los productos a la base de datos
  const loadData = async () => {
    try { 
      const res = await axios.get('/api/products', config);
      setProductos(res.data);
    } catch (e) { console.error(e); }
  };

  // Cargar datos apenas se abre la pantalla
  useEffect(() => { loadData(); }, []);

  // Función para guardar un producto nuevo
  const saveProduct = async (e) => {
    e.preventDefault();
    try {
      await axios.post('/api/products', form, config);
      loadData(); // Recarga la tabla
    } catch(e) { alert("Error al guardar"); }
  };

  // Función para eliminar
  const deleteProduct = async (id) => {
    if(window.confirm("¿Seguro que quieres borrarlo?")){
      await axios.delete(`/api/products/${id}`, config);
      loadData();
    }
  };

  return (
    <div style={{padding: '20px', fontFamily: 'sans-serif'}}>
      <div style={{marginBottom: '30px', background: '#f4f4f4', padding: '15px', borderRadius: '8px'}}>
        <h3>Agregar nuevo artículo</h3>
        <form onSubmit={saveProduct}>
          <input placeholder="Nombre" onChange={e=>setForm({...form, nombreArticulo: e.target.value})} required style={{margin:'5px', padding:'5px'}}/>
          <select onChange={e=>setForm({...form, categoria: e.target.value})} style={{margin:'5px', padding:'5px'}}>
            <option>Accesorios</option><option>Bicicleta</option>
            <option>Suspensión</option><option>Transmisión</option>
            <option>Llantas</option>
          </select>
          <input placeholder="Marca" onChange={e=>setForm({...form, marca: e.target.value})} required style={{margin:'5px', padding:'5px'}}/>
          <input type="number" placeholder="Precio $" onChange={e=>setForm({...form, precio: e.target.value})} required style={{margin:'5px', padding:'5px'}}/>
          <input type="number" placeholder="Stock" onChange={e=>setForm({...form, stock: e.target.value})} required style={{margin:'5px', padding:'5px'}}/>
          <button type="submit" style={{padding:'6px 15px'}}>Guardar</button>
        </form>
      </div>

      <table border="1" width="100%" style={{textAlign: 'left', borderCollapse: 'collapse'}}>
        <thead style={{background: '#ddd'}}>
          <tr>
            <th style={{padding:'8px'}}>Artículo</th>
            <th style={{padding:'8px'}}>Categoría</th>
            <th style={{padding:'8px'}}>Marca</th>
            <th style={{padding:'8px'}}>Precio</th>
            <th style={{padding:'8px'}}>Stock</th>
            <th style={{padding:'8px'}}>Acción</th>
          </tr>
        </thead>
        <tbody>
          {productos.map(p => (
            <tr key={p._id}>
              <td style={{padding:'8px'}}>{p.nombreArticulo}</td>
              <td style={{padding:'8px'}}>{p.categoria}</td>
              <td style={{padding:'8px'}}>{p.marca}</td>
              <td style={{padding:'8px'}}>${p.precio}</td>
              <td style={{padding:'8px'}}>{p.stock}</td>
              <td style={{padding:'8px'}}>
                <button onClick={()=>deleteProduct(p._id)} style={{background:'red', color:'white', border:'none', padding:'5px 10px', cursor:'pointer'}}>Borrar</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}