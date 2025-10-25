import React from 'react';
import { Outlet, Link as RouterLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

import {
  Box, Drawer, List,
  ListItem, ListItemButton, ListItemIcon, ListItemText,
  CssBaseline, Divider, Toolbar 
} from '@mui/material';

import DashboardIcon from '@mui/icons-material/Dashboard'; 
import PeopleIcon from '@mui/icons-material/People';
import DirectionsCarIcon from '@mui/icons-material/DirectionsCar';
import RouteIcon from '@mui/icons-material/Route';
import DescriptionIcon from '@mui/icons-material/Description'; 
import LogoutIcon from '@mui/icons-material/Logout'; 

const drawerWidth = 240;

function MainLayout() {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };
  const menuItems = [
    { 
      text: 'Inicio',
      icon: <DashboardIcon />, 
      path: '/dashboard' 
    },
    { 
      text: 'Choferes', 
      icon: <PeopleIcon />, 
      path: '/choferes' 
    },
    { 
      text: 'Vehículos', 
      icon: <DirectionsCarIcon />, 
      path: '/vehiculos' 
    },
    { 
      text: 'Rutas', 
      icon: <RouteIcon />, 
      path: '/rutas' 
    },
    { 
      text: 'Hojas de Ruta', 
      icon: <DescriptionIcon />, 
      path: '/hojas-ruta' 
    },
  ];

  const drawerContent = (
    <Box 
      sx={{ 
        display: 'flex', 
        flexDirection: 'column', 
        justifyContent: 'space-between',
        height: '100%'
      }}
    >
      {/* Parte Superior: Links de Navegación */}
      <div>
        {/* Este Toolbar crea el espacio vacío arriba */}
        <Toolbar /> 
        <Divider />
        <List>
          {menuItems.map((item) => (
            <ListItem key={item.text} disablePadding>
              <ListItemButton component={RouterLink} to={item.path}>
                <ListItemIcon>
                  {item.icon}
                </ListItemIcon>
                <ListItemText primary={item.text} />
              </ListItemButton>
            </ListItem>
          ))}
        </List>
      </div>

      {/* Parte Inferior: Botón de Logout (¡Movido aquí!) */}
      <div>
        <Divider />
        <List>
          <ListItem disablePadding>
            <ListItemButton onClick={handleLogout}>
              <ListItemIcon>
                <LogoutIcon />
              </ListItemIcon>
              <ListItemText primary="Cerrar sesión" />
            </ListItemButton>
          </ListItem>
        </List>
      </div>
    </Box>
  );

  return (
    <Box sx={{ display: 'flex' }}>
      <CssBaseline />

      {/* --- ¡YA NO HAY AppBar AQUÍ! --- */}

      {/* Menú Lateral (Drawer) */}
      <Drawer
        sx={{
          width: drawerWidth,
          flexShrink: 0,
          '& .MuiDrawer-paper': {
            width: drawerWidth,
            boxSizing: 'border-box',
          },
        }}
        variant="permanent"
        anchor="left"
      >
        {drawerContent} {/* Usamos el nuevo contenido flex */}
      </Drawer>

      {/* Contenido Principal */}
      <Box
        component="main"
        sx={{ 
          flexGrow: 1, 
          bgcolor: 'background.default', 
          p: 3,
        }}
      >
        {/* ¡Añadimos un Toolbar aquí para empujar el contenido hacia abajo */}
        {/* (Para que no quede oculto por el "aire") */}
        <Toolbar /> 
        <Outlet /> {/* Aquí se renderiza la página */}
      </Box>
    </Box>
  );
}

export default MainLayout;