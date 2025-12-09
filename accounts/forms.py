from __future__ import annotations

from django import forms
from django.core.exceptions import ValidationError
from accounts.models import User
from django.contrib.auth.forms import UserCreationForm

def only_digits(value: str) -> str:
    return "".join(ch for ch in value if ch.isdigit())


def validate_cpf(value: str) -> None:
    digits = only_digits(value)
    if len(digits) != 11 or digits == digits[0] * 11:
        raise ValidationError("CPF inválido.")


class LoginForm(forms.Form):
    username = forms.CharField(
        label="E-mail ou Nome",
        widget=forms.TextInput(attrs={'class': 'form-control', 'placeholder': 'E-mail ou Nome de usuário'})
    )
    password = forms.CharField(
        label="Senha",
        widget=forms.PasswordInput(attrs={'class': 'form-control', 'placeholder': 'Sua senha'})
    )
    

class UserRegistrationForm(UserCreationForm):
    class Meta:
        model = User
        # Campos que o usuário deve preencher
        fields = ("email", "name", "role", "cpf")

    def __init__(self, *args, **kwargs):
        super().__init__(*args, **kwargs)
        # Adiciona a classe 'input' para combinar com seu CSS
        for field in self.fields.values():
            field.widget.attrs.update({'class': 'input'})