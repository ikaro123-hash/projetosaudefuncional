from pyexpat.errors import messages
from django.db import models
from accounts.models import User
from django.shortcuts import redirect, get_object_or_404
from django.contrib.auth.decorators import login_required



class Appointment(models.Model):

    STATUS_CHOICES = [
        ("pendente", "Pendente"),
        ("confirmado", "Confirmado"),
        ("concluido", "Concluído"),
        ("cancelado", "Cancelado"), 
    ]

    patient = models.ForeignKey(
        User,
        on_delete=models.CASCADE,
        related_name="appointments",
    )

    unit = models.CharField(max_length=120)          # Unidade de saúde
    specialty = models.CharField(max_length=120)     # Especialidade médica
    date = models.DateField()                        # Data
    time = models.TimeField()                        # Horário
    status = models.CharField(
        max_length=20,
        choices=STATUS_CHOICES,
        default="pendente"
    )

    def __str__(self):
        return f"{self.specialty} - {self.patient.name}"
    

@login_required
def cancelar_consulta(request, appointment_id):
    appt = get_object_or_404(Appointment, id=appointment_id, patient=request.user)
    appt.status = "cancelado"
    appt.save()
    messages.success(request, "Consulta cancelada com sucesso!")
    return redirect("patients:agendar")