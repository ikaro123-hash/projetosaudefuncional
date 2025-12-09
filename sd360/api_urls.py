from __future__ import annotations

from django.urls import path, include
from rest_framework.routers import DefaultRouter
from rest_framework_simplejwt.views import TokenRefreshView

from accounts.api_views import (
    CustomTokenObtainPairView,
    UserViewSet,
    RegisterViewSet,
)
from records.api_views import (
    PatientViewSet,
    PepEntryViewSet,
    AppointmentViewSet,
)
from queues.api_views import QueueItemViewSet

router = DefaultRouter()
router.register(r"users", UserViewSet, basename="user")
router.register(r"auth/register", RegisterViewSet, basename="register")
router.register(r"patients", PatientViewSet, basename="patient")
router.register(r"pep-entries", PepEntryViewSet, basename="pep-entry")
router.register(r"appointments", AppointmentViewSet, basename="appointment")
router.register(r"queue", QueueItemViewSet, basename="queue")

urlpatterns = [
    path("", include(router.urls)),
    path("auth/login/", CustomTokenObtainPairView.as_view(), name="token_obtain_pair"),
    path("auth/refresh/", TokenRefreshView.as_view(), name="token_refresh"),
]
