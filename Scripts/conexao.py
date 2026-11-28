import os
from dotenv import load_dotenv
from pymongo import MongoClient

load_dotenv()                      # lê o .env e coloca as variáveis no ambiente
uri = os.getenv("MONGO_URI")     # o nome tem que ser igual ao do seu .env

client = MongoClient(uri)
client.admin.command("ping")       # teste: se não der erro, conectou
print("Conectado!")

db = client["meu_banco"]
colecao = db["minha_colecao"]
print(colecao.count_documents({}))