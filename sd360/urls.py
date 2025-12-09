from django.contrib import admin
from django.urls import include, path
from django.contrib.auth import views as auth_views # Importe as views de auth

urlpatterns = [
    # 1. Página inicial é o Login
    path("", auth_views.LoginView.as_view(template_name="registration/login.html"), name="login"),
    
    # 2. Rota de Logout (Importante para sair do painel!)
    path("logout/", auth_views.LogoutView.as_view(), name="logout"),

    # 3. Apps do sistema
    path("admin/", admin.site.urls),
    path("accounts/", include("accounts.urls")),
    path("patients/", include("patients.urls")),
    path("records/", include("records.urls")),
    path("queues/", include("queues.urls")),
]