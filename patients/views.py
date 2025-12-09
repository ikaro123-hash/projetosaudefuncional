from django.shortcuts import render, redirect, get_object_or_404
from django.contrib.auth.decorators import login_required
from django.contrib import messages

from records.models import Exam, PEPRecord  # Certifique-se de ter o PEPRecord no records/models.py
from queues.models import QueueItem, Appointment
from queues.forms import AppointmentForm

@login_required
@login_required
def patient_dashboard(request):
    patient = request.user
    
    # DEBUG NO TERMINAL: Veja se o ID bate com o que você criou no Shell
    print(f"DEBUG: Usuário logado: {patient.email} | ID: {patient.id}")

    recent_pep = PEPRecord.objects.filter(patient=patient).order_by('-date')[:3]
    
    # DEBUG NO TERMINAL: Quantos registros o Django achou no banco?
    print(f"DEBUG: Registros encontrados no banco: {recent_pep.count()}")

    context = {
        "patient": patient,
        "appointments": Appointment.objects.filter(patient=patient).order_by('date')[:3],
        "recent_pep": recent_pep
    }
    return render(request, "patients/dashboard.html", context)
@login_required
def prontuario(request):
    """Exibe o prontuário eletrônico completo do paciente logado."""
    patient = request.user
    
    if patient.role != "paciente":
        return redirect("login")
        
    entries = PEPRecord.objects.filter(patient=patient).order_by('-date')
    
    return render(request, "patients/prontuario.html", {
        "patient": patient,
        "entries": entries
    })

@login_required
def exames(request):
    """Exibe a lista de exames e resultados."""
    patient = request.user

    if patient.role != "paciente":
        return redirect("login")

    # Corrigido: buscando campo 'data' conforme seu HTML anterior
    exams = Exam.objects.filter(patient=patient).order_by("-data")

    return render(request, "patients/exames.html", {"exams": exams})

@login_required
def fila(request):
    """Mostra a fila de atendimento em tempo real."""
    # Busca itens onde o status não é 'finalizado'
    queue = QueueItem.objects.exclude(status="finalizado").order_by("created_at")
    return render(request, "patients/fila.html", {"queue": queue})

@login_required
def agendar(request):
    patient = request.user

    if patient.role != "paciente":
        return redirect("accounts:login")

    if request.method == "POST":
        form = AppointmentForm(request.POST)
        if form.is_valid():
            appointment = form.save(commit=False)
            appointment.patient = patient
            appointment.status = "pendente"
            appointment.save()
            messages.success(request, "Consulta agendada com sucesso!")
            return redirect('patients:agendar')
        else:
            messages.error(request, "Erro ao agendar. Verifique os dados.")
    else:
        form = AppointmentForm()

    appointments = Appointment.objects.filter(patient=patient).order_by("-date", "-time")

    return render(request, "patients/agendar.html", {
        "form": form,
        "appointments": appointments,
        "patient": patient,
    })



