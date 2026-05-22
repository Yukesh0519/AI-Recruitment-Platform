from sentence_transformers import (
    SentenceTransformer
)

import chromadb

model = SentenceTransformer(
    "all-MiniLM-L6-v2"
)

client = chromadb.PersistentClient(
    path="chroma_db"
)

collection = client.get_or_create_collection(
    name="resumes"
)

def store_resume_embedding(
    filepath,
    resume_text
):

    existing = collection.get(
        ids=[filepath]
    )

    if existing["ids"]:

        collection.delete(
            ids=[filepath]
        )

    embedding = model.encode(
        resume_text
    ).tolist()

    collection.add(

        ids=[filepath],

        documents=[resume_text],

        embeddings=[embedding],

        metadatas=[{

            "filepath": filepath
        }]
    )

def search_resumes(query):

    query_embedding = model.encode(
        query
    ).tolist()

    results = collection.query(

        query_embeddings=[
            query_embedding
        ],

        n_results=10
    )

    return results

def get_total_resumes():

    data = collection.get()

    return len(data["ids"])

def debug_collection():

    data = collection.get()

    return data