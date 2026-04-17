def apply_claude_theme():
    import streamlit as st
    
    claude_css = """
    <style>
        /* Importando fontes */
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500&display=swap');
        
        /* 
           CLAUDE DESIGN SYSTEM - ANTHROPIC INSPIRED
           Background: Parchment (#f5f4ed)
           Primary Text: Near Black (#141413)
        */

        .stApp {
            background-color: #f5f4ed;
            color: #141413;
            font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
            line-height: 1.60;
        }

        /* Typography Hierarchy - DESIGN.md Section 3 */
        h1 {
            font-family: 'Georgia', serif !important;
            font-size: 64px !important;
            font-weight: 500 !important;
            line-height: 1.10 !important;
            color: #141413 !important;
            margin-bottom: 1.5rem !important;
        }

        h2 {
            font-family: 'Georgia', serif !important;
            font-size: 36px !important;
            font-weight: 500 !important;
            line-height: 1.30 !important;
            color: #141413 !important;
        }

        h3 {
            font-family: 'Georgia', serif !important;
            font-size: 25px !important;
            font-weight: 500 !important;
            line-height: 1.20 !important;
            color: #141413 !important;
        }

        /* Body text styling */
        p, span, label {
            font-family: 'Inter', sans-serif !important;
            font-size: 16px !important;
            line-height: 1.60 !important;
            color: #5e5d59 !important; /* Olive Gray for secondary body */
        }

        strong {
            color: #141413 !important;
            font-weight: 500 !important;
        }

        /* Sidebar Customizada - Ivory Background */
        [data-testid="stSidebar"] {
            background-color: #faf9f5 !important;
            border-right: 1px solid #e8e6dc;
        }

        /* Botões Estilo Terracotta (Primary CTA) */
        div.stButton > button {
            background-color: #c96442 !important;
            color: #faf9f5 !important;
            border-radius: 12px !important;
            border: none !important;
            padding: 8px 20px !important;
            font-weight: 500 !important;
            font-family: 'Inter', sans-serif !important;
            transition: all 0.2s ease;
            /* Ring Shadow System - DESIGN.md Section 6 */
            box-shadow: #c96442 0px 0px 0px 0px, #c96442 0px 0px 0px 1px !important;
        }
        
        div.stButton > button:hover {
            background-color: #d97757 !important; /* Coral Accent */
            box-shadow: rgba(0,0,0,0.05) 0px 4px 24px !important; /* Whisper Shadow */
            transform: translateY(-1px);
        }

        /* Inputs e TextAreas - White Surface */
        .stTextInput input, .stTextArea textarea, .stSelectbox div[data-baseweb="select"] {
            background-color: #ffffff !important;
            border-radius: 12px !important;
            border: 1px solid #e8e6dc !important;
            color: #141413 !important;
            font-family: 'Inter', sans-serif !important;
            padding: 10px 12px !important;
        }

        .stTextInput input:focus {
            border-color: #3898ec !important; /* Focus Blue */
            box-shadow: 0px 0px 0px 2px rgba(56, 152, 236, 0.2) !important;
        }

        /* Cards e Alert Containers - Ivory */
        .stAlert {
            background-color: #faf9f5 !important;
            border: 1px solid #f0eee6 !important;
            border-radius: 16px !important;
            box-shadow: rgba(0,0,0,0.05) 0px 4px 24px !important;
        }
        
        /* Links - Terracotta */
        a {
            color: #c96442 !important;
            text-decoration: none;
            font-weight: 500;
            transition: color 0.2s;
        }
        
        a:hover {
            color: #d97757 !important;
            text-decoration: underline;
        }

        /* Progress Bar - Terracotta */
        .stProgress > div > div > div > div {
            background-color: #c96442 !important;
        }

        /* Custom Card Class for potential use in markdown */
        .claude-card {
            background-color: #faf9f5;
            border: 1px solid #f0eee6;
            border-radius: 12px;
            padding: 24px;
            margin-bottom: 16px;
        }

        /* Hide Streamlit components */
        #MainMenu {visibility: hidden;}
        footer {visibility: hidden;}
        
        /* Spacing and Pacing */
        .block-container {
            padding-top: 4rem !important;
            padding-bottom: 4rem !important;
            max-width: 1200px !important;
        }
    </style>
    """
    st.markdown(claude_css, unsafe_allow_html=True)
