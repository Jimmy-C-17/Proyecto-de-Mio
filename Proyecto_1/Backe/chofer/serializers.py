from rest_framework import serializers
from .models import Chofer, Vehiculo, Ruta, HojaRuta

class ChoferSerializer(serializers.ModelSerializer):
    class Meta:
        model = Chofer
        fields = ['id', 'nombre', 'carnet_identidad', 'telefono', 'estado']
        lookup_field = 'carnet_identidad'

class VehiculoSerializer(serializers.ModelSerializer):
    class Meta:
        model = Vehiculo
        fields = ['id', 'placa', 'modelo', 'año', 'estado']
        lookup_field = 'placa'


class RutaSerializer(serializers.ModelSerializer):
    class Meta:
        model = Ruta
        fields = ['id', 'nombre', 'descripcion']
        lookup_field = 'nombre'

class HojaRutaSerializer(serializers.ModelSerializer):
    class Meta:
        model = HojaRuta
        fields = ['id', 'fecha_recorrido', 'chofer', 'vehiculo', 'ruta']
class HojaRutaListSerializer(serializers.ModelSerializer):
    chofer = serializers.StringRelatedField() 
    vehiculo = serializers.StringRelatedField()
    ruta = serializers.StringRelatedField()

    class Meta:
        model = HojaRuta
        fields = ['id', 'fecha_recorrido', 'chofer', 'vehiculo', 'ruta']