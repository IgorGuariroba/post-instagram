from fastapi import FastAPI, UploadFile, File, Form, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from typing import List, Optional
import os
import shutil
from src.brand_engine import BrandEngine
from src.marketing_engine import MarketingEngine
from src.image_engine import ImageEngine

app = FastAPI()

# Configuração de CORS para permitir requisições do frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Inicializa motores
brand_engine = BrandEngine()
marketing_engine = MarketingEngine()
image_engine = ImageEngine()

@app.post("/api/brand/save")
async def save_brand(
    nome: str = Form(...),
    nicho: str = Form(...),
    produto: str = Form(...),
    publico: str = Form(...),
    objetivo_geral: str = Form(...),
    observacoes: str = Form(...),
    cores_primaria: str = Form(...),
    cores_secundaria: str = Form(...),
    tom_de_voz: str = Form(""),
    valores: str = Form(""),
    files: List[UploadFile] = File(...)
):
    # Processar salvamento de arquivos
    brand_dir = os.path.join("assets/brands", nome.lower().replace(" ", "_"))
    os.makedirs(brand_dir, exist_ok=True)
    ref_paths = []
    
    for file in files:
        file_path = os.path.join(brand_dir, file.filename)
        with open(file_path, "wb") as buffer:
            shutil.copyfileobj(file.file, buffer)
        ref_paths.append(file_path)

    # Preparar e salvar dados
    brand_data = {
        "nome": nome,
        "nicho": nicho,
        "produto": produto,
        "publico": publico,
        "objetivo_geral": objetivo_geral,
        "observacoes": observacoes,
        "tom_de_voz": tom_de_voz,
        "valores": valores,
        "cores": [cores_primaria, cores_secundaria],
        "referencias": ref_paths
    }
    
    brand_engine.save_brand(brand_data)
    return {"message": "Marca salva com sucesso", "paths": ref_paths}

@app.get("/api/brands")
async def list_brands():
    return {"brands": brand_engine.list_brands()}

@app.post("/api/post/generate")
async def generate_post(marca: str, objetivo: str, metodo: str):
    brand_info = brand_engine.load_brand(marca)
    if not brand_info:
        raise HTTPException(status_code=404, detail="Marca não encontrada")
    
    legenda, img_prompt = marketing_engine.generate_post_content(brand_info, objetivo, metodo)
    img_path, error = image_engine.generate_image(img_prompt, brand_info)
    
    return {
        "legenda": legenda,
        "image_url": img_path,
        "error": error
    }

# Servir arquivos estáticos (imagens geradas e de referência)
os.makedirs("assets", exist_ok=True)
app.mount("/static", StaticFiles(directory="assets"), name="static")

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
