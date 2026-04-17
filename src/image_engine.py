import google.generativeai as genai
import os
import uuid
from PIL import Image
from dotenv import load_dotenv

load_dotenv()

class ImageEngine:
    def __init__(self, output_dir="assets/generated", api_key=None):
        self.api_key = api_key or os.getenv("GEMINI_API_KEY")
        self.output_dir = output_dir
        if not os.path.exists(self.output_dir):
            os.makedirs(self.output_dir)
        
        if self.api_key:
            genai.configure(api_key=self.api_key)
            self.model_name = 'gemini-3-pro-image-preview'
            self.model = genai.GenerativeModel(self.model_name)
        else:
            self.model = None

    def generate_image(self, prompt, brand_info=None):
        """
        Gera imagem usando Prompt de Texto + Referências Visuais da Marca.
        """
        if not self.model:
            return None, "Erro: GEMINI_API_KEY não configurada."

        # Construção do conteúdo multimodal
        content = []
        
        # 1. Adicionar imagens de referência se existirem
        if brand_info and brand_info.get('referencias'):
            for img_path in brand_info['referencias'][:3]: # Usamos as 3 primeiras referências para contexto
                if os.path.exists(img_path):
                    try:
                        content.append(Image.open(img_path))
                    except:
                        continue
        
        # 2. Adicionar o prompt de texto
        final_prompt = prompt
        if brand_info:
            cores = ", ".join(brand_info['cores'])
            # Injeção do Design System da Claude (Anthropic)
            claude_style = (
                "Mandatory Aesthetic: Claude/Anthropic Design System. "
                "Base: Parchment background (#f5f4ed), evocative of premium paper. "
                "Palette: Exclusively warm-toned neutrals. No cool blue-grays. "
                f"Incorporate these brand colors: {cores}. "
                "Style: Organic, editorial, hand-drawn vector illustrations. "
                "Vibe: Warm, unhurried, quietly intellectual, and human-centric. "
                "Typography: Use serif fonts for headlines with elegant spacing."
            )
            final_prompt = f"{claude_style}\n\nBased on the visual style of the attached images, generate a new image for this concept: {prompt}."
        
        content.append(final_prompt)

        try:
            # Chamada multimodal com texto e imagens
            response = self.model.generate_content(
                content,
                generation_config={
                    "response_modalities": ["IMAGE"]
                }
            )
            
            if response.candidates:
                for part in response.candidates[0].content.parts:
                    data = None
                    if hasattr(part, 'inline_data') and part.inline_data:
                        data = part.inline_data.data
                    elif hasattr(part, 'blob') and part.blob:
                        data = part.blob.data
                    
                    if data:
                        filename = f"post_{uuid.uuid4().hex[:8]}.png"
                        filepath = os.path.join(self.output_dir, filename)
                        with open(filepath, 'wb') as f:
                            f.write(data)
                        return filepath, None

            return None, f"O modelo {self.model_name} não retornou a imagem. Verifique se as imagens de referência são compatíveis."
            
        except Exception as e:
            return None, f"Erro na Geração Multimodal ({self.model_name}): {str(e)}"
