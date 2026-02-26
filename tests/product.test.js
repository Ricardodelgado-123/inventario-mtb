const request = require('supertest');
const app = require('../app');

describe('Pruebas de Inventario MTB', () => {
    it('Debería bloquear la petición si el usuario no tiene token JWT', async () => {
        const res = await request(app).get('/api/products');
        expect(res.statusCode).toEqual(401); // 401 significa "No Autorizado"
    });
});
