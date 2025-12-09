from __future__ import annotations

from django.contrib.auth.decorators import login_required
from django.shortcuts import render, get_object_or_404, redirect
from django.contrib import messages

from records.models import Exam
from queues.models import QueueItem, Appointment


@login_required
def doctor_dashboard(request):
    doctor = request.user
    queue_items = QueueItem.objects.filter(doctor=doctor).order_by("created_at")

    return render(request, "records/doctor_dashboard.html", {
        "doctor": doctor,
        "queue": queue_items,
    })


# ========= PÁGINAS DO PACIENTE =========

@login_required
def patient_dashboard(request):
    patient = request.user
    appointments = Appointment.objects.filter(patient=patient).order_by("date")

    return render(request, "patients/dashboard.html", {
        "patient": patient,
        "appointments": appointments,
    })


@login_required
def patient_prontuario(request):
    patient = request.user
    exams = Exam.objects.filter(patient=patient)

    return render(request, "patients/prontuario.html", {
        "patient": patient,
        "exams": exams,
    })


@login_required
def patient_agendar(request):
    patient = request.user
    return render(request, "patients/agendar.html", {"patient": patient})


@login_required
def patient_queue(request):
    patient = request.user
    queue = QueueItem.objects.filter(patient=patient)

    return render(request, "patients/fila.html", {
        "patient": patient,
        "queue": queue,
    })


@login_required
def patient_exams(request):
    patient = request.user
    exams = Exam.objects.filter(patient=patient)

    return render(request, "patients/exames.html", {
        "patient": patient,
        "exams": exams,
    })




@login_required
def cancelar_consulta(request, appointment_id):
    from django.shortcuts import get_object_or_404, redirect
    from django.contrib import messages
    
    # Busca apenas a consulta do próprio paciente
    appt = get_object_or_404(
        Appointment,
        id=appointment_id,
        patient=request.user
    )

    appt.status = "cancelado"   # Ajuste: precisa existir esse campo
    appt.save()

    messages.success(request, "Consulta cancelada com sucesso!")
    return redirect("patients:dashboard")