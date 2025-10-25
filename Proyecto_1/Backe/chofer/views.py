from rest_framework import viewsets, permissions, status
from rest_framework.response import Response

from .models import Chofer, Vehiculo, Ruta, HojaRuta
from .serializers import (
    ChoferSerializer, 
    VehiculoSerializer, 
    RutaSerializer, 
    HojaRutaSerializer,
    HojaRutaListSerializer
)

class ChoferViewSet(viewsets.ModelViewSet):
    queryset = Chofer.objects.all()
    serializer_class = ChoferSerializer

class VehiculoViewSet(viewsets.ModelViewSet):
    queryset = Vehiculo.objects.all()
    serializer_class = VehiculoSerializer

class RutaViewSet(viewsets.ModelViewSet):
    queryset = Ruta.objects.all()
    serializer_class = RutaSerializer

class HojaRutaViewSet(viewsets.ModelViewSet):
    queryset = HojaRuta.objects.all().order_by('-fecha_recorrido')

    def get_serializer_class(self):
        if self.action == 'list':
            return HojaRutaListSerializer
        return HojaRutaSerializer