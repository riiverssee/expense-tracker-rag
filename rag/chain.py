"""
Builds retriever + LLM chain PER REQUEST, filtered to one user's data
via ChromaDB's metadata filter. This is what makes it multi-user safe --
without the filter, any user's question could retrieve another user's
expenses.
"""

from langchain_huggingface import HuggingFaceEmbeddings
from langchain_chroma import Chroma
from langchain_groq import ChatGroq
from langchain_core.prompts import ChatPromptTemplate
from langchain_core.runnables import RunnablePassthrough
from langchain_core.output_parsers import StrOutputParser
from langchain_core.documents import Document

_embeddings = HuggingFaceEmbeddings(model_name="sentence-transformers/all-MiniLM-L6-v2")

_vectorstore = Chroma(
    persist_directory="./rag/vectorstore",
    embedding_function=_embeddings,
    collection_name="expenses",
)

# _llm = ChatGroq(model="llama-3.1-8b-instant", temperature=0)
_llm = ChatGroq(model="openai/gpt-oss-20b", temperature=0)

_prompt = ChatPromptTemplate.from_template(
    """You are a personal finance assistant. Answer the question using ONLY
the expense records below. If the records don't contain the answer, say so.
Be specific with numbers.

Expense records:
{context}

Question: {question}

Answer:"""
)


def _format_docs(docs):
    return "\n".join(doc.page_content for doc in docs)


def get_answer(question: str, user_id: int) -> str:
    # Filter is rebuilt per call so it's always scoped to the calling user
    retriever = _vectorstore.as_retriever(
        search_kwargs={"k": 10, "filter": {"user_id": user_id}}
    )

    chain = (
        {"context": retriever | _format_docs, "question": RunnablePassthrough()}
        | _prompt
        | _llm
        | StrOutputParser()
    )
    return chain.invoke(question)

def embed_expense(expense):
    text = (
        f"On {expense.date}, spent Rs.{expense.amount} on {expense.category} "
        f"at {expense.merchant}. Note: {expense.note}."
    )
    doc = Document(
        page_content=text,
        metadata={
            "expense_id": expense.id,
            "user_id": expense.user_id,
            "date": str(expense.date),
            "category": expense.category,
            "amount": float(expense.amount),
        },
    )
    _vectorstore.add_documents([doc])