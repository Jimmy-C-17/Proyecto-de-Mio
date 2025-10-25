import React, { useState, useEffect } from 'react';
import apiClient from '../api';

import {
  Modal, Box, Typography, TextField, Button,
  Select, MenuItem, FormControl, InputLabel
} from '@mui/material';

const style = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: 400,
  bgcolor: 'background.paper',
  border: '2px solid #000',
  boxShadow: 24,
  p: 4,
};

function ChoferModal({ 
  open, 
  handleClose, 
  onChoferCreated, 
  onChoferUpdated, 
  choferAEditar,
  onNotify 
}) {
  const [nombre, setNombre] = useState('');
  const [carnet, setCarnet] = useState('');
  const [telefono, setTelefono] = useState('');
  const [estado, setEstado] = useState('Activo');

  useEffect(() => {
    if (choferAEditar) {
      setNombre(choferAEditar.nombre);
      setCarnet(choferAEditar.carnet_identidad);
      setTelefono(choferAEditar.telefono);
      setEstado(choferAEditar.estado);
    } else {
      limpiarFormulario();
    }
  }, [choferAEditar, open]); 

  const limpiarFormulario = () => {
    setNombre('');
    setCarnet('');
    setTelefono('');
    setEstado('Activo');
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    const datosChofer = {
      nombre: nombre,
      carnet_identidad: carnet,
      telefono: telefono,
      estado: estado,
    };

    try {
      if (choferAEditar) {

        const response = await apiClient.put(
          `/choferes/${choferAEditar.id}/`,
          datosChofer
        );
        onNotify('¡Chofer actualizado exitosamente!', 'success'); 
        onChoferUpdated(response.data);
      } else {
        const response = await apiClient.post('/choferes/', datosChofer);
        onNotify('¡Chofer creado exitosamente!', 'success'); 
        onChoferCreated(response.data);
      }

      handleClose();
      limpiarFormulario();

    } catch (error) {
      console.error('Error en la operación:', error.response?.data || error.message);

      if (error.response && error.response.status === 400) {
        let errorMsg = 'El carnet de identidad ya existe.';
        onNotify(errorMsg, 'error'); 
      } else if (error.response && error.response.status === 401) {
         onNotify('Error: Tu sesión ha expirado. Inicia sesión de nuevo.', 'error'); 
      } else {
        onNotify('Ocurrió un error inesperado.', 'error'); 
      }
    }
  };

  return (
    <Modal open={open} onClose={handleClose} aria-labelledby="modal-title">
      <Box sx={style} component="form" onSubmit={handleSubmit}>
        <Typography id="modal-title" variant="h6" component="h2">
          {choferAEditar ? 'Editar Chofer' : 'Registrar Nuevo Chofer'}
        </Typography>

        <TextField
          label="Nombre Completo"
          variant="outlined"
          margin="normal"
          required
          fullWidth
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
        />

        <TextField
          label="Carnet de Identidad"
          variant="outlined"
          margin="normal"
          required
          fullWidth
          value={carnet}
          onChange={(e) => setCarnet(e.target.value)}
          disabled={!!choferAEditar} 
        />

        <TextField
          label="Teléfono"
          variant="outlined"
          margin="normal"
          required
          fullWidth
          value={telefono}
          onChange={(e) => setTelefono(e.target.value)}
        />

        <FormControl fullWidth margin="normal">
          <InputLabel id="estado-label">Estado</InputLabel>
          <Select
            labelId="estado-label"
            value={estado}
            label="Estado"
            onChange={(e) => setEstado(e.target.value)}
          >
            <MenuItem value="Activo">Activo</MenuItem>
            <MenuItem value="Inactivo">Inactivo</MenuItem>
          </Select>
        </FormControl>

        <Box sx={{ mt: 2, display: 'flex', justifyContent: 'flex-end' }}>
          <Button onClick={handleClose} sx={{ mr: 1 }}>Cancelar</Button>
          <Button type="submit" variant="contained">Guardar</Button>
        </Box>

      </Box>
    </Modal>
  );
}

export default ChoferModal;