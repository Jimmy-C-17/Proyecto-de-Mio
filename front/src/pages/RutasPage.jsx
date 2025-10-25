import React, { useState, useEffect } from 'react';
import axios from 'axios';

import {
  Container, Typography, Paper, Table, TableBody,
  TableCell, TableHead, TableRow
} from '@mui/material';

function RutasPage() {
  const [rutas, setRutas] = useState([]);

  useEffect(() => {
    axios.get('http://127.0.0.1:8000/api/rutas/')
      .then(response => {
        setRutas(response.data);
      })
      .catch(error => {
        console.error('¡Hubo un error al obtener las rutas!', error);
      });
  }, []);

  return (
    <Container sx={{ mt: 4 }}>
      <Typography variant="h4" gutterBottom>
        Gestión de Rutas
      </Typography>

      <Paper>
        <Table>
          <TableHead>
            {/* ¡Cambiamos las columnas! */}
            <TableRow>
              <TableCell>Nombre</TableCell>
              <TableCell>Descripción</TableCell>
              <TableCell>Tarifa</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {/* ¡Mapeamos la lista de rutas! */}
            {rutas.map(ruta => (
              <TableRow key={ruta.id}> 
                <TableCell>{ruta.nombre}</TableCell>
                <TableCell>{ruta.descripcion}</TableCell>
                <TableCell>{ruta.tarifa}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Paper>
    </Container>
  );
}

export default RutasPage;