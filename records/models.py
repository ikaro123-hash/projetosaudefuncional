from __future__ import annotations

from django.db import models
from accounts.models import User


class Exam(models.Model):
    STATUS_CHOICES = (
        ("pendente", "Pendente"),
        ("concluido", "Concluído"),
    )

    tipo = models.CharField(max_length=120)
    data = models.DateField()
    status = models.CharField(max_length=20, choices=STATUS_CHOICES)
    arquivo = models.FileField(upload_to="exames/", null=True, blank=True)

    patient = models.ForeignKey(User, on_delete=models.CASCADE, related_name="exames")

    def __str__(self):
        return f"{self.tipo} - {self.patient.name}"

class PEPRecord(models.Model):
    ENTRY_TYPES = (
        ('consulta', 'Consulta de Rotina'),
        ('exame', 'Análise de Exame'),
        ('emergencia', 'Atendimento de Emergência'),
    )
    
    patient = models.ForeignKey(User, on_delete=models.CASCADE, related_name="pep_entries")
    date = models.DateTimeField(auto_now_add=True)
    entry_type = models.CharField(max_length=20, choices=ENTRY_TYPES)
    professional = models.CharField(max_length=150) # Nome do médico que atendeu
    details = models.TextField()

    def __str__(self):
        return f"{self.patient.name} - {self.entry_type} - {self.date}"