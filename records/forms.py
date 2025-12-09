from __future__ import annotations

from datetime import date

from django import forms

from .models import Appointment, Patient, PepEntry, PepEntryType


class PepEntryForm(forms.ModelForm):
    patient = forms.ModelChoiceField(queryset=Patient.objects.all(), label="Paciente")
    entry_type = forms.ChoiceField(
        label="Tipo",
        choices=PepEntryType.choices,
        widget=forms.Select,
    )
    date = forms.DateField(
        label="Data",
        widget=forms.DateInput(attrs={"type": "date"}),
    )

    class Meta:
        model = PepEntry
        fields = ["patient", "entry_type", "date", "professional", "details"]
        widgets = {
            "professional": forms.TextInput(attrs={"placeholder": "Dr(a). Nome"}),
            "details": forms.Textarea(attrs={"rows": 3, "placeholder": "Descrição do atendimento"}),
        }

    def clean_date(self) -> date:
        value = self.cleaned_data["date"]
        if value > date.today():
            raise forms.ValidationError("A data não pode estar no futuro.")
        return value


class AppointmentForm(forms.ModelForm):
    UNIT_CHOICES = (
        ("UBS Centro", "UBS Centro"),
        ("UPA Zona Norte", "UPA Zona Norte"),
        ("Hospital Municipal", "Hospital Municipal"),
    )
    SPECIALTY_CHOICES = (
        ("Clínico Geral", "Clínico Geral"),
        ("Pediatria", "Pediatria"),
        ("Cardiologia", "Cardiologia"),
        ("Dermatologia", "Dermatologia"),
    )

    unit = forms.ChoiceField(choices=UNIT_CHOICES, label="Unidade")
    specialty = forms.ChoiceField(choices=SPECIALTY_CHOICES, label="Especialidade")
    date = forms.DateField(widget=forms.DateInput(attrs={"type": "date"}))
    time = forms.TimeField(widget=forms.TimeInput(attrs={"type": "time"}))

    class Meta:
        model = Appointment
        fields = ["unit", "specialty", "date", "time"]

    def clean_date(self) -> date:
        value = self.cleaned_data["date"]
        if value < date.today():
            raise forms.ValidationError("Escolha uma data futura.")
        return value
