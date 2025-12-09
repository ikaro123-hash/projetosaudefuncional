from __future__ import annotations

from rest_framework import serializers
from .models import Patient, PepEntry, Appointment, PepEntryType


class PatientSerializer(serializers.ModelSerializer):
    class Meta:
        model = Patient
        fields = ("id", "cpf", "name", "sus", "created_at")
        read_only_fields = ("id", "created_at")


class PatientDetailSerializer(serializers.ModelSerializer):
    class Meta:
        model = Patient
        fields = ("id", "cpf", "name", "sus", "created_at")
        read_only_fields = ("id", "created_at")


class PepEntrySerializer(serializers.ModelSerializer):
    entry_type_display = serializers.CharField(source="get_entry_type_display", read_only=True)

    class Meta:
        model = PepEntry
        fields = ("id", "patient", "entry_type", "entry_type_display", "date", "professional", "details", "created_at")
        read_only_fields = ("id", "created_at")


class AppointmentSerializer(serializers.ModelSerializer):
    class Meta:
        model = Appointment
        fields = ("id", "patient", "unit", "specialty", "date", "time", "created_at")
        read_only_fields = ("id", "created_at")
