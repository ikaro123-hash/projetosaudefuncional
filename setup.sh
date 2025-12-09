#!/bin/bash
set -e

echo "====== Saúde Digital 360 - Setup ======"
echo "1. Installing dependencies..."
pip install -r requirements.txt

echo "2. Running Django migrations..."
python manage.py migrate

echo "3. Creating superuser..."
python manage.py createsuperuser --noinput --username admin --email admin@sd360.com || true

echo "4. Creating test users..."
python manage.py shell << EOF
from accounts.models import User

# Create test users
users = [
    {"username": "paciente", "password": "12345678", "role": "paciente", "first_name": "João", "last_name": "Silva"},
    {"username": "medico", "password": "12345678", "role": "medico", "first_name": "Dr. Paulo", "last_name": "Lima"},
    {"username": "atendente", "password": "12345678", "role": "atendente", "first_name": "Maria", "last_name": "Santos"},
]

for u in users:
    if not User.objects.filter(username=u["username"]).exists():
        user = User.objects.create_user(
            username=u["username"],
            password=u["password"],
            role=u["role"],
            first_name=u["first_name"],
            last_name=u["last_name"],
            email=f"{u['username']}@sd360.com",
            cpf="12345678901" if u["role"] == "paciente" else None,
        )
        print(f"✓ Created user: {u['username']}")
    else:
        print(f"✓ User already exists: {u['username']}")
EOF

echo "5. Creating seed data..."
python manage.py seed_demo || true

echo "====== Setup Complete! ======"
echo ""
echo "Test Credentials:"
echo "  Paciente: paciente / 12345678"
echo "  Médico: medico / 12345678"
echo "  Atendente: atendente / 12345678"
echo ""
echo "Next: Run 'pnpm dev' to start the development server"
