"""
Embeds ALL users' expenses, but tags each chunk with user_id in
metadata. Filtering by user happens at query time in chain.py --
this script doesn't need to run per-user, just re-run after any
data changes for any user.
"""

from django.core.management.base import BaseCommand
from langchain_core.documents import Document
from langchain_huggingface import HuggingFaceEmbeddings
from langchain_chroma import Chroma

from expenses.models import Expense


class Command(BaseCommand):
    help = "Embed all Expense rows (all users) into ChromaDB for RAG retrieval"

    def handle(self, *args, **options):
        expenses = Expense.objects.all()
        self.stdout.write(f"Found {expenses.count()} expenses to embed across all users.")

        documents = []
        for exp in expenses:
            text = (
                f"On {exp.date}, spent Rs.{exp.amount} on {exp.category} "
                f"at {exp.merchant}. Note: {exp.note}."
            )
            documents.append(
                Document(
                    page_content=text,
                    metadata={
                        "expense_id": exp.id,
                        "user_id": exp.user_id,  # critical -- used to filter per-user at query time
                        "date": str(exp.date),
                        "category": exp.category,
                        "amount": float(exp.amount),
                    },
                )
            )

        embeddings = HuggingFaceEmbeddings(model_name="sentence-transformers/all-MiniLM-L6-v2")

        Chroma.from_documents(
            documents=documents,
            embedding=embeddings,
            persist_directory="./rag/vectorstore",
            collection_name="expenses",
        )

        self.stdout.write(self.style.SUCCESS(f"Embedded {len(documents)} expenses into ChromaDB."))
