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

import ChoferModal from '../components/ChoferModal';
import ConfirmationDialog from '../components/ConfirmationDialog';

function ChoferesPage() {
  const [choferes, setChoferes] = useState([]);
  const [openModal, setOpenModal] = useState(false); 
  const [choferAEditar, setChoferAEditar] = useState(null);

  const [snackbar, setSnackbar] = useState({
    open: false,
    message: '',
    severity: 'success'
  });

  const [openConfirmDialog, setOpenConfirmDialog] = useState(false);
  const [choferAEliminarId, setChoferAEliminarId] = useState(null);

  useEffect(() => {
    const fetchChoferes = () => {
      apiClient.get('/choferes/') 
        .then(response => {
          setChoferes(response.data);
        })
        .catch(error => {
          console.error('¡Hubo un error al obtener los choferes!', error);
        });
    };
    fetchChoferes();
  }, []); 

  const handleChoferCreated = (nuevoChofer) => {
    setChoferes([...choferes, nuevoChofer]);
  };

  const handleChoferUpdated = (choferActualizado) => {
    setChoferes(choferes.map(chofer => 
      chofer.id === choferActualizado.id ? choferActualizado : chofer
    ));
  };

  const handleOpenCreate = () => {
    setChoferAEditar(null);
    setOpenModal(true);
  };

  const handleOpenEdit = (chofer) => {
    setChoferAEditar(chofer); 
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

  const handleDelete = (idChofer) => {
    setChoferAEliminarId(idChofer);
    setOpenConfirmDialog(true);
  };
  const handleConfirmDelete = async () => {
    setOpenConfirmDialog(false);
    try {
      await apiClient.delete(`/choferes/${choferAEliminarId}/`);
      setChoferes(choferes.filter(chofer => chofer.id !== choferAEliminarId));
      handleNotify("¡Chofer eliminado exitosamente!", "success");

    } catch (error) {
      console.error("Error al eliminar el chofer:", error);
      if (error.response && error.response.status === 401) {
         handleNotify('Error: Tu sesión ha expirado. Inicia sesión de nuevo.', 'error');
      } else {
        handleNotify("Error al eliminar el chofer.", "error");
      }
    }
    setChoferAEliminarId(null);
  };

  return (
    <Container sx={{ mt: 4 }}>
      {/* ... (Título y Botón Nuevo Chofer) ... */}
      <Box 
        sx={{ 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center',
          mb: 2 
        }}
      >
        <Typography variant="h4" gutterBottom>
          Gestión de Choferes
        </Typography>
        <Button 
          variant="contained" 
          color="primary"
          onClick={handleOpenCreate}
        >
          Nuevo Chofer
        </Button>
      </Box>

      {/* ... (Tabla de Chóferes) ... */}
      <Paper>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Nombre</TableCell>
              <TableCell>Carnet</TableCell>
              <TableCell>Teléfono</TableCell>
              <TableCell>Estado</TableCell>
              <TableCell align="right">Acciones</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {choferes.map(chofer => (
              <TableRow key={chofer.id}> 
                <TableCell>{chofer.nombre}</TableCell>
                <TableCell>{chofer.carnet_identidad}</TableCell>
                <TableCell>{chofer.telefono}</TableCell>
                <TableCell>{chofer.estado}</TableCell>
                <TableCell align="right">
                  <IconButton 
                    color="primary"
                    onClick={() => handleOpenEdit(chofer)}
                  >
                    <EditIcon />
                  </IconButton>
                  <IconButton 
                    color="error"
                    onClick={() => handleDelete(chofer.id)} 
                  >
                    <DeleteIcon />
                  </IconButton>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Paper>

      {/* ... (Modal de Crear/Editar Chofer) ... */}
      <ChoferModal
        open={openModal}
        handleClose={() => setOpenModal(false)}
        onChoferCreated={handleChoferCreated}
        onChoferUpdated={handleChoferUpdated}
        choferAEditar={choferAEditar}
        onNotify={handleNotify} 
      />

      {/* --- 6. Aquí renderizamos el Diálogo de Confirmación --- */}
      <ConfirmationDialog
        open={openConfirmDialog}
        onClose={() => setOpenConfirmDialog(false)}
        onConfirm={handleConfirmDelete}
        title="Confirmar Eliminación"
        message="¿Estás seguro de que quieres eliminar este chofer? Esta acción no se puede deshacer."
      />

      {/* ... (Snackbar para notificaciones) ... */}
      <Snackbar
        open={snackbar.open}
        autoHideDuration={2000}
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

export default ChoferesPage;