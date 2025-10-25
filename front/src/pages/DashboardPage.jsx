import React from 'react';
import { Container, Typography, Paper, Box } from '@mui/material';

function DashboardPage() {
  return (
    <Container>
      <Paper 
        sx={{ 
          p: 4,
          mt: 4,
          backgroundColor: '#f5f5f5'
        }}
      >
        <Typography variant="h4" component="h1" gutterBottom>
          Bienvenido al Sistema de Gestión
        </Typography>
        <Typography variant="body1">
          Selecciona una opción del menú lateral para comenzar a trabajar.
        </Typography>
      </Paper>
    </Container>
  );
}

export default DashboardPage;