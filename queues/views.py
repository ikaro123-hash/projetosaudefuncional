from __future__ import annotations

from django.contrib.auth.decorators import login_required
from django.shortcuts import get_object_or_404, redirect, render

from queues.models import QueueItem, Appointment
from .forms import QueueFilterForm

@login_required
def attendant_dashboard(request):
    context = {
        "queue": QueueItem.objects.filter(status="aguardando"),
        "queue_count": QueueItem.objects.filter(status="aguardando").count(),
        "attended_count": QueueItem.objects.filter(status="atendido").count(),
    }
    return render(request, "queues/attendant.html", context)


@login_required
def doctor_dashboard(request):
    doctor = request.user
    queue = QueueItem.objects.filter(doctor=doctor).order_by("created_at")

    filter_form = QueueFilterForm(request.GET)


    if filter_form.is_valid():
        
        status_selected = filter_form.cleaned_data.get("status")
        if status_selected:
            queue = queue.filter(status=status_selected)

    return render(request, "queues/doctor_dashboard.html", {
        "doctor": doctor,
        "queue": queue,
        "filter_form": filter_form 
    })


    
@login_required
def call_patient(request, pk):
    item = get_object_or_404(QueueItem, pk=pk)
    item.status = "chamado"
    item.save()

    return redirect("queues:doctor")
