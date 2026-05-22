from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.routes import auth, institution, credential, verification, student, admin, user, certificate, share, audit, revocation

app = FastAPI(title="VeriChain Nexus API", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth.router, prefix="/auth", tags=["Auth"])
app.include_router(institution.router, prefix="/institution", tags=["Institution"])
app.include_router(credential.router, prefix="/credential", tags=["Credential"])
app.include_router(verification.router, prefix="/verification", tags=["Verification"])
app.include_router(student.router, prefix="/student", tags=["Student"])
app.include_router(admin.router, prefix="/admin", tags=["Admin"])
app.include_router(user.router, prefix="/user", tags=["User"])
app.include_router(certificate.router, prefix="/certificate", tags=["Certificate"])
app.include_router(share.router, prefix="/share", tags=["Share"])
app.include_router(audit.router, prefix="/audit", tags=["Audit"])
app.include_router(revocation.router, prefix="/revocation", tags=["Revocation"])


@app.get("/")
def home():
    return {"message": "Verichain Nexus API running"}
