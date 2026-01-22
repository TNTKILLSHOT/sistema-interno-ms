
# SM Orçamentos Pro — Filial (Zero Instalação / Multiusuário)
- Sem Docker, sem serviços, sem IP. 
- Dados isolados em `data_filial\kv.json` (pode ficar em pasta de rede para multiusuário).

## Como gerar o .exe
1) Coloque a pasta em qualquer PC com Node.js.
2) Clique com o botão direito em `build_app.bat` → **Executar como administrador**.
3) O executável estará em `dist\` com o nome do produto **SM Orçamentos Pro — Filial**.

## Deploy sugerido no servidor
```
\\SERVIDOR\SM_Orcamentos\
  Filial\
    app\   (exe + renderer + build_app.bat)
    data_filial\  (kv.json gerado na primeira execução)
```
Crie atalhos para o `.exe` para os funcionários. Pronto.

## Backup
Copie a pasta `data_filial\`.

## Observação
Essa versão mantém sua UI e lógica **idênticas** aos HTMLs enviados. Apenas o armazenamento foi trocado por um arquivo compartilhado JSON com trava de escrita.
