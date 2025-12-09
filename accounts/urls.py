from django.urls import path
from .views import login_view, logout_view, register_view

app_name = "accounts"

urlpatterns = [
    # Adicionando a rota vazia para o login_view
    path("", login_view, name="login_root"), 
    path("login/", login_view, name="login"),
    path("logout/", logout_view, name="logout"),
    path("register/", register_view, name="register"),
]