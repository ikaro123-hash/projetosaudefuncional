from __future__ import annotations
from django.contrib import messages
from django.contrib.auth import authenticate, login, logout
from django.http import HttpRequest, HttpResponse
from django.shortcuts import redirect, render
from .forms import UserRegistrationForm, LoginForm



ROLE_REDIRECTS = {
    "paciente": "patients:dashboard",
    "medico": "records:doctor",
    "atendente": "queues:attendant",
}

def login_view(request: HttpRequest) -> HttpResponse:
    # Verifica se o usuário já está logado para redirecionar direto
    if request.user.is_authenticated:
        role = request.user.role
        return redirect(ROLE_REDIRECTS.get(role, "patients:dashboard"))

    form = LoginForm(request.POST or None)

    if request.method == "POST":
        if form.is_valid():
            login_input = form.cleaned_data["username"]
            password = form.cleaned_data["password"]

            user = authenticate(request, username=login_input, password=password)

            if user is None:
                messages.error(request, "Dados de acesso inválidos.")
            else:
                login(request, user)
                return redirect(ROLE_REDIRECTS.get(user.role, "patients:dashboard"))

    return render(request, "accounts/login.html", {"form": form})

# ADICIONE ESTA FUNÇÃO QUE ESTAVA FALTANDO:
def logout_view(request: HttpRequest) -> HttpResponse:
    logout(request)
    return redirect("accounts:login")
def register_view(request):
    if request.method == "POST":
        form = UserRegistrationForm(request.POST)
        if form.is_valid():
            user = form.save()
            login(request, user) # Loga automaticamente
            messages.success(request, f"Bem-vindo, {user.name}!")
            
            # Redireciona baseado no que o usuário escolheu no formulário
            return redirect(ROLE_REDIRECTS.get(user.role, "login"))
    else:
        form = UserRegistrationForm()
    
    return render(request, "accounts/register.html", {"form": form})