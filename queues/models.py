from __future__ import annotations

from django.db import models
from accounts.models import User

class Appointment(models.Model):
    # Campos com valores padrão para evitar erros de migração
    unit = models.CharField(max_length=100, default="Unidade Básica")
    specialty = models.CharField(max_length=100, default="Clínico Geral")
    date = models.DateField(default="2025-01-01") 
    time = models.TimeField(default="08:00")
    
    # Seus campos existentes
    patient = models.ForeignKey(User, on_delete=models.CASCADE, null=True, blank=True)
    doctor = models.ForeignKey(
        User, 
        on_delete=models.CASCADE, 
        related_name="queue_doctor_appointments",
        null=True, blank=True
    )
    status = models.CharField(max_length=20, default="pendente")

    def __str__(self):
        return f"{self.specialty} em {self.unit} ({self.date})"








class QueueItem(models.Model):
    STATUS_CHOICES = (
        ("aguardando", "Aguardando"),
        ("chamado", "Chamado"),
        ("atendido", "Atendido"),
    )

    patient = models.ForeignKey(
        User,
        on_delete=models.CASCADE,
        related_name="queue_patient_items"
    )
    doctor = models.ForeignKey(
        User,
        on_delete=models.CASCADE,
        related_name="queue_doctor_items"
    )
    appointment = models.ForeignKey(
        Appointment,
        on_delete=models.SET_NULL,
        null=True,
        blank=True
    )

    created_at = models.DateTimeField(auto_now_add=True)
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default="aguardando")

    def __str__(self):
        return f"Fila: {self.patient.name} → {self.doctor.name}"
