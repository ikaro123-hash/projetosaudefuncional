from django.urls import path
from .views import attendant_dashboard, doctor_dashboard, call_patient

app_name = "queues"

urlpatterns = [
    path("atendente/", attendant_dashboard, name="attendant"),
    path("medico/", doctor_dashboard, name="doctor"),
    path("call/<int:pk>/", call_patient, name="call"),
]
