from __future__ import annotations

from datetime import date, datetime, time

from django.core.management.base import BaseCommand

from records.models import Appointment, Patient, PepEntry, PepEntryType
from queues.models import QueueItem, QueueStatus


class Command(BaseCommand):
    help = "Popula o banco com dados de demonstração da Saúde Digital 360."

    def handle(self, *args, **options):
        patient, created = Patient.objects.get_or_create(
            cpf="11144477735",
            defaults={"name": "João Silva", "sus": "898001160978000"},
        )
        if created:
            self.stdout.write(self.style.SUCCESS("Paciente João Silva criado."))
        else:
            self.stdout.write("Paciente João Silva já existente.")

        PepEntry.objects.update_or_create(
            patient=patient,
            entry_type=PepEntryType.CONSULTAS,
            date=date(2025, 3, 12),
            professional="Dra. Ana Souza (Clínica)",
            defaults={
                "details": "Consulta por dor torácica leve. Eletro normal. Recomendado repouso.",
            },
        )
        PepEntry.objects.update_or_create(
            patient=patient,
            entry_type=PepEntryType.EXAMES,
            date=date(2025, 2, 5),
            professional="Lab Central",
            defaults={
                "details": "Hemograma completo normal. Colesterol total 190 mg/dL.",
            },
        )
        PepEntry.objects.update_or_create(
            patient=patient,
            entry_type=PepEntryType.PRESCRICOES,
            date=date(2025, 1, 22),
            professional="Dr. Paulo Lima",
            defaults={
                "details": "Losartana 50mg 1x/dia por 90 dias.",
            },
        )
        PepEntry.objects.update_or_create(
            patient=patient,
            entry_type=PepEntryType.PROCEDIMENTOS,
            date=date(2024, 7, 18),
            professional="UPA Centro",
            defaults={
                "details": "Curativo em ferimento superficial. Orientações de higiene.",
            },
        )

        Appointment.objects.update_or_create(
            patient=patient,
            unit="UBS Centro",
            specialty="Clínico Geral",
            date=date.today(),
            time=time(9, 0),
        )

        QueueItem.objects.update_or_create(
            patient=patient,
            unit="UBS Centro",
            specialty="Clínico Geral",
            defaults={
                "display_name": patient.name,
                "status": QueueStatus.WAITING,
                "created_at": datetime.now(),
            },
        )

        QueueItem.objects.update_or_create(
            patient=patient,
            unit="UPA Zona Norte",
            specialty="Pediatria",
            defaults={
                "display_name": "Maria Souza",
                "status": QueueStatus.WAITING,
                "created_at": datetime.now(),
            },
        )

        self.stdout.write(self.style.SUCCESS("Dados de demonstração inseridos."))
