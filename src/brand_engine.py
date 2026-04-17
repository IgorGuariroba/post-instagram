import json
import os

class BrandEngine:
    def __init__(self, data_dir="data"):
        self.data_dir = data_dir
        if not os.path.exists(self.data_dir):
            os.makedirs(self.data_dir)
            
    def get_brand_path(self, brand_name):
        return os.path.join(self.data_dir, f"{brand_name.lower().replace(' ', '_')}.json")

    def save_brand(self, brand_data):
        """
        Salva os dados da marca em um arquivo JSON.
        brand_data: dict contendo nome, nicho, cores, tom_de_voz, observacoes.
        """
        brand_name = brand_data.get("nome", "default")
        file_path = self.get_brand_path(brand_name)
        with open(file_path, 'w', encoding='utf-8') as f:
            json.dump(brand_data, f, indent=4, ensure_ascii=False)
        return file_path

    def load_brand(self, brand_name):
        """
        Carrega os dados de uma marca específica.
        """
        file_path = self.get_brand_path(brand_name)
        if os.path.exists(file_path):
            with open(file_path, 'r', encoding='utf-8') as f:
                return json.load(f)
        return None

    def list_brands(self):
        """
        Lista todas as marcas cadastradas.
        """
        return [f.replace('.json', '').replace('_', ' ').capitalize() 
                for f in os.listdir(self.data_dir) if f.endswith('.json')]
