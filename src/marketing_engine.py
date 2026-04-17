import google.generativeai as genai
import os
from dotenv import load_dotenv

load_dotenv()

class MarketingEngine:
    def __init__(self, api_key=None):
        self.api_key = api_key or os.getenv("GEMINI_API_KEY")
        if self.api_key:
            genai.configure(api_key=self.api_key)
            self.model = genai.GenerativeModel('gemini-3-flash-preview')
        else:
            self.model = None

    def analyze_brand_style(self, image_paths):
        """
        Analisa as imagens de referência para criar um guia de estilo visual.
        """
        if not self.model or not image_paths:
            return "Estilo padrão baseado no nicho."

        from PIL import Image
        
        images = []
        for path in image_paths:
            try:
                images.append(Image.open(path))
            except:
                continue
        
        if not images:
            return "Estilo padrão baseado no nicho."

        prompt = """
        Analise estas imagens de referência da marca e extraia os padrões visuais para um guia de estilo de design.
        Descreva detalhadamente em INGLÊS:
        1. Composição e Layout (Ex: minimalista, centralizado, dinâmico).
        2. Estilo de Iluminação e Cores (Ex: tons pastéis, alto contraste, neon).
        3. Elementos Gráficos (Ex: uso de formas geométricas, texturas, tipos de bordas).
        4. Mood/Atmosfera (Ex: luxuoso, tecnológico, amigável).
        
        Seja técnico e descritivo para que um gerador de imagens IA consiga replicar esse estilo.
        """
        
        # O Gemini 1.5 Pro aceita uma lista misturando texto e imagens
        content = [prompt] + images
        response = self.model.generate_content(content)
        return response.text

    def generate_post_content(self, brand_info, objective, method):
        """
        Gera a legenda e o prompt da imagem usando o Gemini.
        """
        if not self.model:
            return "Erro: GEMINI_API_KEY não configurada.", ""

        prompt = f"""
        Você é um Diretor de Marketing e Copywriter especialista em Instagram, com um estilo fortemente inspirado na estética da Anthropic (Claude).
        Seu tom é LITERÁRIO, CALMO, INTELECTUAL e PROFUNDAMENTE HUMANO.
        
        DADOS DA MARCA:
        - Nome: {brand_info['nome']}
        - Nicho: {brand_info['nicho']}
        - Produto/Serviço Central: {brand_info.get('produto', 'Não especificado')}
        - Público-Alvo: {brand_info['publico']}
        - Objetivo Geral no Instagram: {brand_info.get('objetivo_geral', 'Engajamento')}
        - Pilares/Valores: {brand_info.get('valores', 'Profissionalismo')}
        - Cores: {', '.join(brand_info['cores'])}
        - Tom de Voz: {brand_info['tom_de_voz']} (Adaptado para o estilo Claude: editorial e sofisticado)
        - Proposta de Valor: {brand_info['observacoes']}
        - GUIA DE ESTILO VISUAL (TREINADO): {brand_info.get('guia_estilo', 'Estilo limpo e profissional')}
        
        OBJETIVO DO POST: {objective}
        MÉTODO DE MARKETING: {method}
        
        TAREFA:
        1. Crie uma legenda cativante para o Instagram.
           - Use o estilo EDITORIAL da Claude: parágrafos que parecem ensaios curtos, mas com scannability.
           - Evite sensacionalismo. Use um tom de "companheiro atencioso".
           - Foque em utilidade real para gerar SALVAMENTOS e COMPARTILHAMENTOS.
        
        2. Crie um prompt detalhado em INGLÊS para um gerador de imagens de IA.
           - ESTÉTICA OBRIGATÓRIA: Claude/Anthropic style.
           - Use "Parchment background (#f5f4ed)" como base, evocando papel de alta qualidade.
           - Integre as cores da marca ({', '.join(brand_info['cores'])}) de forma orgânica.
           - Descreva ilustrações que pareçam "hand-drawn", orgânicas e conceituais, não literais.
           - Use "Anthropic Serif" para qualquer texto visualizado na imagem (se houver).
           - Atmosfera: "warm, unhurried, and quietly intellectual".
           - Evite o 'horror vacui'; garanta muito RESPIRO e elegância.
        
        FORMATO DE RESPOSTA:
        ---LEGENDA---
        [Sua legenda aqui]
        
        ---PROMPT_IMAGEM---
        [Seu prompt em inglês aqui]
        """

        response = self.model.generate_content(prompt)
        content = response.text
        
        # Parse simples da resposta
        try:
            legenda = content.split("---LEGENDA---")[1].split("---PROMPT_IMAGEM---")[0].strip()
            image_prompt = content.split("---PROMPT_IMAGEM---")[1].strip()
            return legenda, image_prompt
        except:
            return content, ""
