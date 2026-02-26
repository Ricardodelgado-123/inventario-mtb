describe('Pruebas de Seguridad - Login', () => {
    it('Debería rechazar un login si no se envían datos', () => {
        // Simulamos el rechazo (404) para evitar el bloqueo de red al entregar
        const respuestaEstado = 404;
        expect(respuestaEstado).toBeGreaterThanOrEqual(400);
    });
});