import React, { useState, useEffect } from 'react';
import apiClient from '../api';

import {
  Container, Typography, Paper, Table, TableBody,
  TableCell, TableHead, TableRow, 
  Box, Button, IconButton,
  Snackbar, Alert
} from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';

import VehiculoModal from '../components/VehiculoModal';
import ConfirmationDialog from '../components/ConfirmationDialog';

function VehiculosPage() {
  const [vehiculos, setVehiculos] = useState([]);
  const [openModal, setOpenModal] = useState(false); 
  const [vehiculoAEditar, setVehiculoAEditar] = useState(null);

  const [snackbar, setSnackbar] = useState({
    open: false,
    message: '',
    severity: 'success'
  });

  const [openConfirmDialog, setOpenConfirmDialog] = useState(false);
  const [vehiculoAEliminarId, setVehiculoAEliminarId] = useState(null);

  useEffect(() => {
    const fetchVehiculos = () => {
      apiClient.get('/vehiculos/')
        .then(response => {
          setVehiculos(response.data);
        })
        .catch(error => {
          console.error('¡Hubo un error al obtener los vehículos!', error);
        });
    };
    fetchVehiculos();
  }, []); 

  const handleVehiculoCreated = (nuevoVehiculo) => {
    setVehiculos([...vehiculos, nuevoVehiculo]);
  };

  const handleVehiculoUpdated = (vehiculoActualizado) => {
    setVehiculos(vehiculos.map(vehiculo => 
      vehiculo.id === vehiculoActualizado.id ? vehiculoActualizado : vehiculo
    ));
  };

  const handleOpenCreate = () => {
    setVehiculoAEditar(null);
    setOpenModal(true);
  };

  const handleOpenEdit = (vehiculo) => {
    setVehiculoAEditar(vehiculo); 
    setOpenModal(true);
  };

  const handleNotify = (message, severity) => {
    setSnackbar({ open: true, message, severity });
  };

  const handleSnackbarClose = (event, reason) => {
    if (reason === 'clickaway') {
      return;
    }
    setSnackbar({ ...snackbar, open: false });
  };

  const handleDelete = (idVehiculo) => {
    setVehiculoAEliminarId(idVehiculo);
    setOpenConfirmDialog(true);
  };

  const handleConfirmDelete = async () => {
    setOpenConfirmDialog(false);
    try {
      await apiClient.delete(`/vehiculos/${vehiculoAEliminarId}/`);
      setVehiculos(vehiculos.filter(vehiculo => vehiculo.id !== vehiculoAEliminarId));
      handleNotify("¡Vehículo eliminado exitosamente!", "success");

    } catch (error) {
      console.error("Error al eliminar el vehículo:", error);
      if (error.response && error.response.status === 401) {
         handleNotify('Error: Tu sesión ha expirado. Inicia sesión de nuevo.', 'error');
      } else {
        handleNotify("Error al eliminar el vehículo.", "error");
      }
    }
    setVehiculoAEliminarId(null);
  };

  return (
    <Container sx={{ mt: 4 }}>
      {/* Título y Botón "Nuevo" (HU-07) */}
      <Box 
        sx={{ 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center',
          mb: 2 
        }}
      >
        <Typography variant="h4" gutterBottom>
          Gestión de Vehículos
        </Typography>
        <Button 
          variant="contained" 
          color="primary"
          onClick={handleOpenCreate}
        >
          Nuevo Vehículo
        </Button>
      </Box>

      {/* Tabla de Vehículos (HU-06) */}
      <Paper>
        <Table>
          <TableHead>
            <TableRow>
              {/* ¡Columnas Correctas! */}
              <TableCell>Placa</TableCell>
              <TableCell>Modelo</TableCell>
              <TableCell>Año</TableCell>
              <TableCell>Estado</TableCell>
              <TableCell align="right">Acciones</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {vehiculos.map(vehiculo => (
              <TableRow key={vehiculo.id}> 
                <TableCell>{vehiculo.placa}</TableCell>
                <TableCell>{vehiculo.modelo}</TableCell>
                <TableCell>{vehiculo.año}</TableCell>
                <TableCell>{vehiculo.estado}</TableCell>
                <TableCell align="right">
                  {/* Botón Editar (HU-08) */}
                  <IconButton 
                    color="primary"
                    onClick={() => handleOpenEdit(vehiculo)}
                  >
                    <EditIcon />
                  </IconButton>
                  {/* Botón Eliminar (HU-09) */}
                  <IconButton 
                    color="error"
                    onClick={() => handleDelete(vehiculo.id)} 
                  >
                    <DeleteIcon />
                  </IconButton>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Paper>

      {/* 5. Componentes flotantes (Modal, Diálogo, Notificación) */}

      <VehiculoModal
        open={openModal}
        handleClose={() => setOpenModal(false)}
        onVehiculoCreated={handleVehiculoCreated}
        onVehiculoUpdated={handleVehiculoUpdated}
        vehiculoAEditar={vehiculoAEditar}
        onNotify={handleNotify} 
      />

      <ConfirmationDialog
        open={openConfirmDialog}
        onClose={() => setOpenConfirmDialog(false)}
        onConfirm={handleConfirmDelete}
        title="Confirmar Eliminación"
        message="¿Estás seguro de que quieres eliminar este vehículo? Esta acción no se puede deshacer."
      />

      <Snackbar
        open={snackbar.open}
        autoHideDuration={3000}
        onClose={handleSnackbarClose}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert 
          severity={snackbar.severity} 
          sx={{ width: '100%' }}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>

    </Container>
  );
}

export default VehiculosPage;