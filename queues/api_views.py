from __future__ import annotations

from rest_framework import viewsets, status
from rest_framework.decorators import action
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response

from .models import QueueItem, QueueStatus
from .serializers import QueueItemSerializer


class QueueItemViewSet(viewsets.ModelViewSet):
    queryset = QueueItem.objects.all()
    serializer_class = QueueItemSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        user = self.request.user
        if user.is_atendente():
            return QueueItem.objects.all().order_by("created_at")
        if user.is_paciente():
            try:
                from accounts.models import User
                patient = User.objects.get(cpf=user.cpf)
                return QueueItem.objects.filter(patient=patient).order_by("created_at")
            except Exception:
                return QueueItem.objects.none()
        return QueueItem.objects.none()

    @action(detail=False, methods=["get"], permission_classes=[IsAuthenticated])
    def current(self, request):
        queue = self.get_queryset()
        serializer = QueueItemSerializer(queue, many=True)
        return Response(serializer.data)

    @action(detail=True, methods=["patch"], permission_classes=[IsAuthenticated])
    def update_status(self, request, pk=None):
        queue_item = self.get_object()
        new_status = request.data.get("status")
        if new_status not in dict(QueueStatus.choices):
            return Response(
                {"error": "Status inválido"},
                status=status.HTTP_400_BAD_REQUEST,
            )
        queue_item.status = new_status
        queue_item.save()
        serializer = QueueItemSerializer(queue_item)
        return Response(serializer.data)
