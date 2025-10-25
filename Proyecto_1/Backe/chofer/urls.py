from django.urls import path, include
from rest_framework.routers import DefaultRouter
from . import views

router = DefaultRouter()
router.register(r'choferes', views.ChoferViewSet, basename='chofer')
router.register(r'vehiculos', views.VehiculoViewSet, basename='vehiculo')
router.register(r'rutas', views.RutaViewSet, basename='ruta')
router.register(r'hojas-ruta', views.HojaRutaViewSet, basename='hojaruta')

urlpatterns = [
    path('', include(router.urls)),
]