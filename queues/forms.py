from __future__ import annotations

from django import forms
from .models import Appointment

class QueueFilterForm(forms.Form):
    status = forms.ChoiceField(
        label="Filtrar por Status", 
        required=False,
        widget=forms.Select(attrs={'class': 'input-select'}) # Adicione uma classe CSS aqui
    )


class AppointmentForm(forms.ModelForm):
    class Meta:
        model = Appointment
        fields = ["unit", "specialty", "date", "time"]