from django.urls import path
from .views import ask_expenses

urlpatterns = [
    path("ask-expenses/", ask_expenses, name="ask-expenses"),
]
