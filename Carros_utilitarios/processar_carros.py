import os

# Simula a criação do esqueleto dos dados
def gerar_js_data():
    pasta_assets = "./assets"
    arquivos = [f for f in os.listdir(pasta_assets) if f.endswith('.jpg')]
    
    print("// Copie e cole isso no seu script.js:")
    print("const carros = [")
    for img in arquivos:
        id_carro = img.replace(".jpg", "").replace("_", "-")
        nome_carro = img.replace(".jpg", "").replace("_", " ").title()
        
        print(f"    {{")
        print(f"        id: '{id_carro}',")
        print(f"        nome: '{nome_carro}',")
        print(f"        imagem: 'assets/{img}',")
        print(f"        descricao: 'Descrição automática gerada via Python.',")
        print(f"        detalhes: []")
        print(f"    }},")
    print("];")

if __name__ == "__main__":
    gerar_js_data()