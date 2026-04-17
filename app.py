import streamlit as st
from src.brand_engine import BrandEngine
from src.marketing_engine import MarketingEngine
from src.image_engine import ImageEngine
from src.styles import apply_claude_theme
import os
from PIL import Image

st.set_page_config(page_title="Post Instagram AI", layout="wide")

# Aplica o Design System (Parchment, Terracotta, Serif)
apply_claude_theme()

# Gerenciamento de API Key pelo usuário
st.sidebar.title("⚙️ Configurações")
user_api_key = st.sidebar.text_input("Gemini API Key", type="password", help="Insira sua chave para habilitar a IA.")
st.sidebar.markdown("[🔗 Obter API Key Grátis](https://aistudio.google.com/app/apikey)")

if not user_api_key:
    st.sidebar.warning("⚠️ Insira sua API Key para começar.")

brand_engine = BrandEngine()
marketing_engine = MarketingEngine(api_key=user_api_key)
image_engine = ImageEngine(api_key=user_api_key)

def main():
    st.title("🚀 Automatizador de Posts - Instagram")
    
    menu = ["Criar Novo Post", "Configurar Marca", "Histórico"]
    choice = st.sidebar.selectbox("Menu", menu)
    
    if choice == "Configurar Marca":
        st.header("🎯 Assistente de Estratégia de Marca")
        
        # Inicializa o estado do passo se não existir
        if 'step' not in st.session_state:
            st.session_state.step = 1
        if 'temp_brand_data' not in st.session_state:
            st.session_state.temp_brand_data = {}

        # Barra de Progresso
        progresso = st.session_state.step / 4
        st.progress(progresso)
        st.write(f"Passo {st.session_state.step} de 4")

        # PASSO 1: DNA E MERCADO
        if st.session_state.step == 1:
            st.subheader("🧬 Passo 1: DNA e Mercado")
            st.info("Defina a base lógica do seu negócio.")
            
            nome = st.text_input("Nome da Marca/Empresa", value=st.session_state.temp_brand_data.get('nome', ''))
            nicho = st.text_input("Nicho de Mercado", value=st.session_state.temp_brand_data.get('nicho', ''), help="Ex: Backend Dev, Fintech, Estética")
            produto = st.text_input("Produto ou Serviço Principal", value=st.session_state.temp_brand_data.get('produto', ''), help="O que você realmente vende/entrega?")
            publico = st.text_input("Público-Alvo", value=st.session_state.temp_brand_data.get('publico', ''), help="Quem é a pessoa que vai salvar seu post?")
            
            if st.button("Próximo ➡️"):
                if nome and nicho and produto and publico:
                    st.session_state.temp_brand_data.update({"nome": nome, "nicho": nicho, "produto": produto, "publico": publico})
                    st.session_state.step = 2
                    st.rerun()
                else:
                    st.error("Por favor, preencha todos os campos para continuar.")

        # PASSO 2: MODELO DE NEGÓCIO E ESTRATÉGIA
        elif st.session_state.step == 2:
            st.subheader("🧠 Passo 2: Estratégia e Conversão")
            st.info("Como o Instagram ajuda o seu modelo de negócio a lucrar?")
            
            objetivo_geral = st.selectbox("Qual seu objetivo principal no Instagram?", 
                                        ["Gerar Autoridade Técnica", "Vender Produtos/Serviços", "Educar o Mercado", "Construir Comunidade"],
                                        index=0)
            
            observacoes = st.text_area("Proposta de Valor (Problema que você resolve)", 
                                     value=st.session_state.temp_brand_data.get('observacoes', ''),
                                     help="Ex: 'Reduzo o custo de infraestrutura em 30%' ou 'Faço iniciantes entenderem arquitetura de software'")
            
            valores = st.text_input("3 Valores/Pilares da Marca", 
                                  value=st.session_state.temp_brand_data.get('valores', ''),
                                  help="Ex: Rigor, Transparência, Velocidade")

            col1, col2 = st.columns(2)
            with col1:
                if st.button("⬅️ Anterior"):
                    st.session_state.step = 1
                    st.rerun()
            with col2:
                if st.button("Próximo ➡️"):
                    if observacoes:
                        st.session_state.temp_brand_data.update({
                            "objetivo_geral": objetivo_geral,
                            "observacoes": observacoes,
                            "valores": valores
                        })
                        st.session_state.step = 3
                        st.rerun()
                    else:
                        st.error("Descreva sua proposta de valor para continuar.")

        # PASSO 3: PSICOLOGIA DO DESIGN
        elif st.session_state.step == 3:
            st.subheader("🎨 Passo 3: Identidade e Contraste")
            st.info("Design é hierarquia. Use cores que guiem o olho do usuário para o GANCHO.")
            
            col_c1, col_c2 = st.columns(2)
            with col_c1:
                cor_primaria = st.color_picker("Cor de Destaque (Gancho)", st.session_state.temp_brand_data.get('cores', ['#000000', '#FFFFFF'])[0])
            with col_c2:
                cor_secundaria = st.color_picker("Cor de Respiro (Fundo)", st.session_state.temp_brand_data.get('cores', ['#000000', '#FFFFFF'])[1])
            
            tom_de_voz = st.selectbox("Tom de Voz", 
                                    ["Profissional/Sóbrio", "Autoritário/Especialista", "Amigável/Educativo", "Nativo/Autêntico (Raw)"],
                                    index=0)
            
            col1, col2 = st.columns(2)
            with col1:
                if st.button("⬅️ Anterior"):
                    st.session_state.step = 2
                    st.rerun()
            with col2:
                if st.button("Próximo ➡️"):
                    st.session_state.temp_brand_data.update({
                        "cores": [cor_primaria, cor_secundaria],
                        "tom_de_voz": tom_de_voz
                    })
                    st.session_state.step = 4
                    st.rerun()

        # PASSO 4: TREINAMENTO E FINALIZAÇÃO
        elif st.session_state.step == 4:
            st.subheader("🖼️ Passo 4: Ativos e Treinamento")
            st.info("Suba entre **3 e 10 imagens** que representam seu design. A IA precisa desse volume para identificar padrões sistêmicos.")
            
            uploaded_files = st.file_uploader("Upload de Designs de Referência (Mín 3, Máx 10)", 
                                            type=["png", "jpg", "jpeg"], 
                                            accept_multiple_files=True)
            
            if uploaded_files:
                num_files = len(uploaded_files)
                if num_files < 3:
                    st.warning(f"Você selecionou {num_files} imagem(ns). Recomendamos pelo menos 3 para um treinamento de qualidade.")
                elif num_files > 10:
                    st.error(f"Limite excedido! Você selecionou {num_files} imagens. Por favor, mantenha até 10 para garantir o foco no estilo.")

            col1, col2 = st.columns(2)
            with col1:
                if st.button("⬅️ Anterior"):
                    st.session_state.step = 3
                    st.rerun()
            with col2:
                # O botão só habilita se estiver dentro do limite, ou mostra aviso
                bloquear = len(uploaded_files) < 3 or len(uploaded_files) > 10 if uploaded_files else True
                
                if st.button("Finalizar e Treinar IA 🚀", disabled=bloquear):
                    with st.spinner("Analisando seu estilo visual e consolidando estratégia..."):
                        # Lógica de salvamento final
                        nome_marca = st.session_state.temp_brand_data['nome']
                        brand_dir = os.path.join("assets/brands", nome_marca.lower().replace(" ", "_"))
                        os.makedirs(brand_dir, exist_ok=True)
                        
                        ref_paths = []
                        if uploaded_files:
                            for uploaded_file in uploaded_files:
                                path = os.path.join(brand_dir, uploaded_file.name)
                                with open(path, "wb") as f:
                                    f.write(uploaded_file.getbuffer())
                                ref_paths.append(path)

                        guia_estilo = marketing_engine.analyze_brand_style(ref_paths)
                        
                        final_data = st.session_state.temp_brand_data
                        final_data.update({
                            "referencias": ref_paths,
                            "guia_estilo": guia_estilo
                        })
                        
                        brand_engine.save_brand(final_data)
                        
                        st.success(f"Configuração da '{nome_marca}' concluída com sucesso!")
                        st.balloons()
                        
                        # Resetar o wizard
                        st.session_state.step = 1
                        st.session_state.temp_brand_data = {}
                        if st.button("Voltar ao Início"):
                            st.rerun()

    elif choice == "Criar Novo Post":
        st.header("📝 Gerar Novo Conteúdo")
        
        marcas = brand_engine.list_brands()
        if not marcas:
            st.warning("Nenhuma marca configurada. Vá em 'Configurar Marca' primeiro.")
        else:
            marca_selecionada = st.selectbox("Selecione a Marca", marcas)
            brand_info = brand_engine.load_brand(marca_selecionada)
            
            st.info(f"Gerando para: {brand_info['nome']} ({brand_info['nicho']})")
            
            objetivo = st.text_input("Qual o objetivo deste post? (Ex: Promoção de Verão, Dica Técnica)")
            metodo = st.selectbox("Estratégia de Marketing", ["AIDA (Atenção, Interesse, Desejo, Ação)", "PAS (Problema, Agitação, Solução)", "Educativo/Dica"])
            
            if st.button("Gerar Estratégia e Criativo"):
                with st.spinner("O Gemini está pensando na estratégia..."):
                    legenda, img_prompt = marketing_engine.generate_post_content(brand_info, objetivo, metodo)
                
                st.subheader("📋 Legenda Sugerida")
                st.write(legenda)
                
                st.subheader("🎨 Prompt da Imagem (IA)")
                st.code(img_prompt)
                
                with st.spinner("Gerando a imagem com Nano Banana..."):
                    img_path, error = image_engine.generate_image(img_prompt, brand_info)
                    
                    if error:
                        st.error(error)
                    elif img_path:
                        st.success("Imagem gerada com sucesso!")
                        image = Image.open(img_path)
                        st.image(image, caption="Post Gerado", use_column_width=True)
                        
                        # Botão para baixar a imagem
                        with open(img_path, "rb") as file:
                            st.download_button(
                                label="Baixar Imagem",
                                data=file,
                                file_name=os.path.basename(img_path),
                                mime="image/png"
                            )

    elif choice == "Histórico":
        st.header("📅 Posts Gerados Anteriormente")
        st.info("O histórico de posts aparecerá aqui em breve.")

if __name__ == "__main__":
    main()
