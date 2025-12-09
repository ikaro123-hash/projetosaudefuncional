#!/usr/bin/env python
"""
Development setup script for Saúde Digital 360.
Run: python setup_dev.py
"""
import os
import sys
import django
from pathlib import Path

# Setup Django
os.environ.setdefault("DJANGO_SETTINGS_MODULE", "sd360.settings")
sys.path.insert(0, str(Path(__file__).parent))

django.setup()

from django.core.management import call_command
from accounts.models import User
from records.models import Patient, PepEntry, PepEntryType, Appointment
from queues.models import QueueItem, QueueStatus
from datetime import date, time

def main():
    print("=" * 60)
    print("Saúde Digital 360 - Development Setup")
    print("=" * 60)

    # 1. Run migrations
    print("\n1️⃣  Running migrations...")
    try:
        call_command("migrate", verbosity=0)
        print("   ✓ Migrations completed")
    except Exception as e:
        print(f"   ✗ Migration error: {e}")

    # 2. Create test users
    print("\n2️⃣  Creating test users...")
    test_users = [
        {"username": "paciente", "password": "12345678", "role": "paciente", "first_name": "João", "last_name": "Silva", "cpf": "11144477735"},
        {"username": "medico", "password": "12345678", "role": "medico", "first_name": "Dr. Paulo", "last_name": "Lima", "crm": "123456/SP"},
        {"username": "atendente", "password": "12345678", "role": "atendente", "first_name": "Maria", "last_name": "Santos"},
    ]

    for u in test_users:
        if not User.objects.filter(username=u["username"]).exists():
            user = User.objects.create_user(
                username=u["username"],
                password=u["password"],
                role=u["role"],
                first_name=u["first_name"],
                last_name=u["last_name"],
                email=f"{u['username']}@sd360.com",
                cpf=u.get("cpf"),
                crm=u.get("crm"),
            )
            print(f"   ✓ Created user: {u['username']}")
        else:
            print(f"   ✓ User already exists: {u['username']}")

    # 3. Create demo patient and data
    print("\n3️⃣  Creating demo data...")
    patient, created = Patient.objects.get_or_create(
        cpf="11144477735",
        defaults={"name": "João Silva", "sus": "898001160978000"},
    )
    if created:
        print(f"   ✓ Created patient: {patient.name}")
    else:
        print(f"   ✓ Patient already exists: {patient.name}")

    # Create PEP entries
    pep_entries = [
        {
            "entry_type": PepEntryType.CONSULTAS,
            "date": date(2025, 3, 12),
            "professional": "Dra. Ana Souza (Clínica)",
            "details": "Consulta por dor torácica leve. Eletro normal. Recomendado repouso.",
        },
        {
            "entry_type": PepEntryType.EXAMES,
            "date": date(2025, 2, 5),
            "professional": "Lab Central",
            "details": "Hemograma completo normal. Colesterol total 190 mg/dL.",
        },
        {
            "entry_type": PepEntryType.PRESCRICOES,
            "date": date(2025, 1, 22),
            "professional": "Dr. Paulo Lima",
            "details": "Losartana 50mg 1x/dia por 90 dias.",
        },
        {
            "entry_type": PepEntryType.PROCEDIMENTOS,
            "date": date(2024, 7, 18),
            "professional": "UPA Centro",
            "details": "Curativo em ferimento superficial. Orientações de higiene.",
        },
    ]

    for pep_data in pep_entries:
        if not PepEntry.objects.filter(
            patient=patient,
            entry_type=pep_data["entry_type"],
            date=pep_data["date"]
        ).exists():
            PepEntry.objects.create(patient=patient, **pep_data)
            print(f"   ✓ Created {pep_data['entry_type']}")
        else:
            print(f"   ✓ {pep_data['entry_type']} already exists")

    # Create appointment
    if not Appointment.objects.filter(patient=patient, date=date.today()).exists():
        Appointment.objects.create(
            patient=patient,
            unit="UBS Centro",
            specialty="Clínico Geral",
            date=date.today(),
            time=time(9, 0),
        )
        print(f"   ✓ Created appointment for today")
    else:
        print(f"   ✓ Appointment already exists for today")

    # Create queue items
    if not QueueItem.objects.filter(patient=patient, unit="UBS Centro").exists():
        QueueItem.objects.create(
            patient=patient,
            display_name=patient.name,
            unit="UBS Centro",
            specialty="Clínico Geral",
            status=QueueStatus.WAITING,
        )
        print(f"   ✓ Created queue item for UBS Centro")
    else:
        print(f"   ✓ Queue item already exists for UBS Centro")

    print("\n" + "=" * 60)
    print("✅ Setup Complete!")
    print("=" * 60)
    print("\n📝 Test Credentials:")
    print("   Paciente: paciente / 12345678")
    print("   Médico: medico / 12345678")
    print("   Atendente: atendente / 12345678")
    print("\n🚀 Next steps:")
    print("   1. Run: pnpm dev")
    print("   2. Open: http://localhost:8080")
    print("   3. Login with any of the test credentials above")
    print("=" * 60)

if __name__ == "__main__":
    main()
