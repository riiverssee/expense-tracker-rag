from django.urls import path
from .views import dashboard_insights

urlpatterns = [
    path("insights/", dashboard_insights, name="dashboard-insights"),
]
