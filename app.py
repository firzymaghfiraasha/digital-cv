import base64
from pathlib import Path
import streamlit as st
import streamlit.components.v1 as components

st.set_page_config(page_title="Firzy Maghfira Asha | My Digital CV", layout="wide")

# Sembunyikan header dan margin bawaan Streamlit agar CV tampil penuh
st.markdown("""
<style>
header, footer, #MainMenu {visibility: hidden;}
.block-container {padding: 0 !important; max-width: 100% !important;}
</style>
""", unsafe_allow_html=True)

base = Path(__file__).parent
html = (base / "index.html").read_text(encoding="utf-8")
css = (base / "style.css").read_text(encoding="utf-8")
js = (base / "script.js").read_text(encoding="utf-8")

# Foto diubah ke base64 supaya ikut terbawa di dalam halaman
foto = base / "images" / "foto-profil.jpeg"
if foto.exists():
    data = base64.b64encode(foto.read_bytes()).decode()
    html = html.replace("images/foto-profil.jpeg", f"data:image/jpeg;base64,{data}")

# CSS dan JS dimasukkan langsung ke dalam HTML
html = html.replace('<link rel="stylesheet" href="style.css">', f"<style>{css}</style>")
html = html.replace('<script src="script.js"></script>', f"<script>{js}</script>")

components.html(html, height=900, scrolling=True)