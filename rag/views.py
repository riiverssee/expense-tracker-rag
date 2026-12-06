from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from rest_framework import status
import traceback


from .chain import get_answer


@api_view(["POST"])
@permission_classes([IsAuthenticated])
def ask_expenses(request):
    question = request.data.get("question", "").strip()
    if not question:
        return Response({"error": "question is required"}, status=status.HTTP_400_BAD_REQUEST)
    
    try:
        answer = get_answer(question, user_id=request.user.id)

    except Exception as e:
        print("RAG ERROR:", str(e))
        traceback.print_exc()

        return Response(
            {"error": f"RAG chain failed: {str(e)}"},
            status=status.HTTP_500_INTERNAL_SERVER_ERROR
          )
    # try:
    #     answer = get_answer(question, user_id=request.user.id)
    # except Exception as e:
    #     return Response({"error": f"RAG chain failed: {str(e)}"}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)
      

    return Response({"question": question, "answer": answer})
