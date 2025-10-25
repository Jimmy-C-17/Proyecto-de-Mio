from django.contrib import admin

from .models import Chofer, Vehiculo, Ruta, HojaRuta

admin.site.register(Chofer)
admin.site.register(Vehiculo)
admin.site.register(Ruta)
admin.site.register(HojaRuta)