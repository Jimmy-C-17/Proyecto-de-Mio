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

function VehiculoModal({ 
  open, 
  handleClose, 
  onVehiculoCreated, 
  onVehiculoUpdated, 
  vehiculoAEditar,
  onNotify 
}) {

  const [placa, setPlaca] = useState('');
  const [modelo, setModelo] = useState('');
  const [año, setAño] = useState('');
  const [estado, setEstado] = useState('Disponible');

  useEffect(() => {
    if (vehiculoAEditar) {
      setPlaca(vehiculoAEditar.placa);
      setModelo(vehiculoAEditar.modelo);
      setAño(vehiculoAEditar.año);
      setEstado(vehiculoAEditar.estado);
    } else {
      limpiarFormulario();
    }
  }, [vehiculoAEditar, open]); 

  const limpiarFormulario = () => {
    setPlaca('');
    setModelo('');
    setAño('');
    setEstado('Disponible');
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    const datosVehiculo = {
      placa: placa,
      modelo: modelo,
      año: año,
      estado: estado,
    };

    try {
      if (vehiculoAEditar) {
        const response = await apiClient.put(
          `/vehiculos/${vehiculoAEditar.id}/`,
          datosVehiculo
        );
        onNotify('¡Vehículo actualizado exitosamente!', 'success');
        onVehiculoUpdated(response.data);

      } else {
        const response = await apiClient.post('/vehiculos/', datosVehiculo); 
        onNotify('¡Vehículo creado exitosamente!', 'success');
        onVehiculoCreated(response.data);
      }

      handleClose();
      limpiarFormulario();

    } catch (error) {
      console.error('Error en la operación:', error.response?.data || error.message);
      if (error.response && error.response.status === 400) {
        let errorMsg = 'Error al guardar. ';
        if (error.response.data.placa) {
          errorMsg += 'La placa ya existe.';
        }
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
          {vehiculoAEditar ? 'Editar Vehículo' : 'Registrar Nuevo Vehículo'}
        </Typography>

        {/* --- 3. Campos del Formulario Actualizados --- */}

        <TextField
          label="Placa"
          variant="outlined"
          margin="normal"
          required
          fullWidth
          value={placa}
          onChange={(e) => setPlaca(e.target.value)}
          
          disabled={!!vehiculoAEditar} 
        />

        <TextField
          label="Modelo"
          variant="outlined"
          margin="normal"
          required
          fullWidth
          value={modelo}
          onChange={(e) => setModelo(e.target.value)}
        />

        <TextField
          label="Año"
          variant="outlined"
          margin="normal"
          type="number"
          required
          fullWidth
          value={año}
          onChange={(e) => setAño(e.target.value)}
        />

        {/* 4. Opciones de Estado Actualizadas */}
        <FormControl fullWidth margin="normal">
          <InputLabel id="estado-label">Estado</InputLabel>
          <Select
            labelId="estado-label"
            value={estado}
            label="Estado"
            onChange={(e) => setEstado(e.target.value)}
          >
            <MenuItem value="Disponible">Disponible</MenuItem>
            <MenuItem value="En Mantenimiento">En Mantenimiento</MenuItem>
            <MenuItem value="Fuera de Servicio">Fuera de Servicio</MenuItem>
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

export default VehiculoModal;