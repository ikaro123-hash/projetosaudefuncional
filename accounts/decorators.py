from functools import wraps
from django.http import HttpRequest, HttpResponse
from django.shortcuts import redirect
from django.contrib import messages

def role_required(role: str):
    """
    Garante que o usuário está autenticado e possui o papel correto.
    """
    def decorator(view_func):
        @wraps(view_func)
        def _wrapped_view(request: HttpRequest, *args, **kwargs) -> HttpResponse:
            # Verifica se o usuário está logado
            if not request.user.is_authenticated:
                messages.error(request, "Você precisa estar logado.")
                return redirect("accounts:login")
            
            # Verifica se o usuário tem o papel correto
            if getattr(request.user, "role", None) != role:
                messages.error(request, "Acesso negado.")
                return redirect("accounts:dashboard")
            
            return view_func(request, *args, **kwargs)
        
        return _wrapped_view
    return decorator
