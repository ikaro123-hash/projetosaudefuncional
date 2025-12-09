from __future__ import annotations

from rest_framework import serializers
from .models import QueueItem, QueueStatus


class QueueItemSerializer(serializers.ModelSerializer):
    status_display = serializers.CharField(source="get_status_display", read_only=True)

    class Meta:
        model = QueueItem
        fields = ("id", "patient", "display_name", "unit", "specialty", "status", "status_display", "created_at")
        read_only_fields = ("id", "created_at")
