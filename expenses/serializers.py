from rest_framework import serializers
from .models import Expense


class ExpenseSerializer(serializers.ModelSerializer):
    class Meta:
        model = Expense
        fields = ["id", "date", "category", "amount", "merchant", "note", "created_at"]
        # user is deliberately excluded from input fields -- it's set
        # server-side from request.user in the view, never trust the client
