import React, { useState, useEffect } from 'react';
import axios from 'axios';

import {
  Container, Typography, Paper, Table, TableBody,
  TableCell, TableHead, TableRow
} from '@mui/material';

function HojaRutaPage() {
  const [hojasRuta, setHojasRuta] = useState([]);

  useEffect(() => {
    axios.get('http://127.0.0.1:8000/api/hojarutas/')
      .then(response => {
        setHojasRuta(response.data);
      })
      .catch(error => {
        console.error('¡Hubo un error al obtener las hojas de ruta!', error);
      });
  }, []);

  return (
    <Container sx={{ mt: 4 }}>
      <Typography variant="h4" gutterBottom>
        Gestión de Hojas de Ruta
      </Typography>

      <Paper>
        <Table>
          <TableHead>
            {/* ¡Cambiamos las columnas! */}
            <TableRow>
              <TableCell>Fecha</TableCell>
              <TableCell>Hora Salida</TableCell>
              <TableCell>Hora Llegada</TableCell>
              {/* Estos son 'id' por ahora, luego los mejoraremos */}
              <TableCell>Ruta (ID)</TableCell> 
              <TableCell>Chofer (ID)</TableCell>
              <TableCell>Vehículo (ID)</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {/* ¡Mapeamos la lista! */}
            {hojasRuta.map(hoja => (
              <TableRow key={hoja.id}> 
                <TableCell>{hoja.fecha}</TableCell>
                <TableCell>{hoja.hora_salida}</TableCell>
                <TableCell>{hoja.hora_llegada}</TableCell>
                {/* Mostramos los IDs de las relaciones */}
                <TableCell>{hoja.ruta}</TableCell>
                <TableCell>{hoja.chofer}</TableCell>
                <TableCell>{hoja.vehiculo}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Paper>
    </Container>
  );
}

export default HojaRutaPage;