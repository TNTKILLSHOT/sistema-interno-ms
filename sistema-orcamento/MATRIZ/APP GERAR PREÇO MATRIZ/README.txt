
# SM Orçamentos Pro — Matriz (Zero Instalação / Multiusuário)
- Sem Docker, sem serviços, sem IP.
- Dados isolados em `data_matriz\kv.json` (pode ficar em pasta de rede).

## Como gerar o .exe
1) Coloque a pasta em qualquer PC com Node.js.
2) Clique com o botão direito em `build_app.bat` → **Executar como administrador**.
3) O executável estará em `dist\` com o nome do produto **SM Orçamentos Pro — Matriz**.

## Deploy sugerido no servidor
```
\\SERVIDOR\SM_Orcamentos\
  Matriz\
    app\   (exe + renderer + build_app.bat)
    data_matriz\  (kv.json gerado na primeira execução)
```
Crie atalhos para o `.exe` para os funcionários.

## Backup
Copie a pasta `data_matriz\`.
