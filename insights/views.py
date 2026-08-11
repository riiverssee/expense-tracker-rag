from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from django.db.models import Sum
from django.db.models.functions import TruncMonth

from expenses.models import Expense


@api_view(["GET"])
@permission_classes([IsAuthenticated])
def dashboard_insights(request):
    base = Expense.objects.filter(user=request.user)

    by_category = list(
        base.values("category").annotate(total=Sum("amount")).order_by("-total")
    )

    by_month = list(
        base.annotate(month=TruncMonth("date"))
        .values("month")
        .annotate(total=Sum("amount"))
        .order_by("month")
    )
    for row in by_month:
        row["month"] = row["month"].strftime("%Y-%m")

    top_merchants = list(
        base.values("merchant").annotate(total=Sum("amount")).order_by("-total")[:5]
    )

    return Response({
        "by_category": by_category,
        "by_month": by_month,
        "top_merchants": top_merchants,
    })
