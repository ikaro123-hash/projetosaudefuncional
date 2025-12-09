from django.urls import path
from records.views import (
    patient_dashboard,
    patient_prontuario,
    patient_agendar,
    patient_queue,
    patient_exams,
    cancelar_consulta,
)

app_name = "patients"

urlpatterns = [
    path("dashboard/", patient_dashboard, name="dashboard"),
    path("prontuario/", patient_prontuario, name="prontuario"),
    path("agendar/", patient_agendar, name="agendar"),
    path("fila/", patient_queue, name="fila"),
    path("exames/", patient_exams, name="exames"),
    path("consultas/<int:appointment_id>/cancelar/", cancelar_consulta, name="cancelar_consulta"),
]
