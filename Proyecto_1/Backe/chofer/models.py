from django.db import models
from django.utils import timezone

class Chofer(models.Model):
    ESTADO_CHOFER_CHOICES = [
        ('Activo', 'Activo'),
        ('Inactivo', 'Inactivo'),
    ]
    nombre = models.CharField(max_length=100)
    carnet_identidad = models.CharField(max_length=20, unique=True)
    telefono = models.CharField(max_length=20, default='0') 
    estado = models.CharField(
        max_length=10,
        choices=ESTADO_CHOFER_CHOICES,
        default='Activo'
    )

    def __str__(self):
        return self.nombre

class Vehiculo(models.Model):
    ESTADO_VEHICULO_CHOICES = [
        ('Disponible', 'Disponible'),
        ('En Mantenimiento', 'En Mantenimiento'),
        ('Fuera de Servicio', 'Fuera de Servicio'),
    ]

    placa = models.CharField(max_length=10, unique=True)

    modelo = models.CharField(max_length=50, default='N/A')
    año = models.IntegerField(default=2000) 
    estado = models.CharField(
        max_length=20,
        choices=ESTADO_VEHICULO_CHOICES,
        default='Disponible'
    )

    def __str__(self):
        return f"{self.placa} ({self.modelo})"


class Ruta(models.Model):
    nombre = models.CharField(max_length=150, unique=True)
    descripcion = models.TextField(blank=True, null=True)

    def __str__(self):
        return self.nombre


class HojaRuta(models.Model):

    fecha_recorrido = models.DateField(default=timezone.now) 

    chofer = models.ForeignKey(
        Chofer, 
        on_delete=models.PROTECT, 
        related_name='hojas_ruta'
    )
    vehiculo = models.ForeignKey(
        Vehiculo, 
        on_delete=models.PROTECT, 
        related_name='hojas_ruta'
    )
    ruta = models.ForeignKey(
        Ruta, 
        on_delete=models.PROTECT, 
        related_name='hojas_ruta'
    )

    def __str__(self):
        return f"Hoja {self.id} - {self.fecha_recorrido} - {self.chofer.nombre}"