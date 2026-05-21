from fastapi import FastAPI
from app.routes import auth, institution, credential, verification, student, admin

app = FastAPI()

app.include_router(auth.router, prefix="/auth")
app.include_router(institution.router, prefix="/institution")
app.include_router(credential.router, prefix="/credential")
app.include_router(verification.router, prefix="/verification")
app.include_router(student.router, prefix="/student")
app.include_router(admin.router, prefix="/admin")


@app.get("/")
def home():
    return {"message": "Verichain Nexus API running"}
