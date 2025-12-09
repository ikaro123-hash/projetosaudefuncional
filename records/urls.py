from django.urls import path
from .views import doctor_dashboard

app_name = "records"

urlpatterns = [
    # Dashboard do médico
    path("medico/", doctor_dashboard, name="doctor"),
]
