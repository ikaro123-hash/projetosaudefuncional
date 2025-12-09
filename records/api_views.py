from __future__ import annotations

from rest_framework import viewsets, status
from rest_framework.decorators import action
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response

from .models import Patient, PepEntry, Appointment
from .serializers import PatientSerializer, PatientDetailSerializer, PepEntrySerializer, AppointmentSerializer


class PatientViewSet(viewsets.ModelViewSet):
    queryset = Patient.objects.all()
    serializer_class = PatientSerializer
    permission_classes = [IsAuthenticated]

    def get_serializer_class(self):
        if self.action == "retrieve":
            return PatientDetailSerializer
        return PatientSerializer

    @action(detail=False, methods=["get"], permission_classes=[IsAuthenticated])
    def me(self, request):
        try:
            cpf = request.user.cpf
            patient = Patient.objects.get(cpf=cpf)
            serializer = PatientDetailSerializer(patient)
            return Response(serializer.data)
        except Patient.DoesNotExist:
            return Response(
                {"error": "Paciente não encontrado"},
                status=status.HTTP_404_NOT_FOUND,
            )


class PepEntryViewSet(viewsets.ModelViewSet):
    queryset = PepEntry.objects.all()
    serializer_class = PepEntrySerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        user = self.request.user
        if user.is_medico():
            return PepEntry.objects.all()
        if user.is_paciente():
            try:
                patient = Patient.objects.get(cpf=user.cpf)
                return PepEntry.objects.filter(patient=patient)
            except Patient.DoesNotExist:
                return PepEntry.objects.none()
        return PepEntry.objects.none()

    @action(detail=False, methods=["get"], permission_classes=[IsAuthenticated])
    def by_patient(self, request):
        patient_id = request.query_params.get("patient_id")
        if not patient_id:
            return Response(
                {"error": "patient_id é obrigatório"},
                status=status.HTTP_400_BAD_REQUEST,
            )
        entries = PepEntry.objects.filter(patient_id=patient_id)
        serializer = PepEntrySerializer(entries, many=True)
        return Response(serializer.data)


class AppointmentViewSet(viewsets.ModelViewSet):
    queryset = Appointment.objects.all()
    serializer_class = AppointmentSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        user = self.request.user
        if user.is_paciente():
            try:
                patient = Patient.objects.get(cpf=user.cpf)
                return Appointment.objects.filter(patient=patient)
            except Patient.DoesNotExist:
                return Appointment.objects.none()
        return Appointment.objects.all()

    @action(detail=False, methods=["get"], permission_classes=[IsAuthenticated])
    def by_patient(self, request):
        patient_id = request.query_params.get("patient_id")
        if not patient_id:
            return Response(
                {"error": "patient_id é obrigatório"},
                status=status.HTTP_400_BAD_REQUEST,
            )
        appointments = Appointment.objects.filter(patient_id=patient_id)
        serializer = AppointmentSerializer(appointments, many=True)
        return Response(serializer.data)
