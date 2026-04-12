# Labirinto DFS, BFS e A\* — Frontend

Interface web para visualização de algoritmos de busca em grafos aplicados à resolução de labirintos.

## Tecnologias

- React
- Vite
- JavaScript
- CSS

## Como executar

```bash
npm install
npm run dev
```

Acesse `http://localhost:5173` no navegador.

## Uso

1. Selecione o tamanho do labirinto: 25x25, 50x50, 75x75 ou 100x100.
2. Selecione o algoritmo: DFS, BFS ou A\*.
3. Ajuste a velocidade da animação (1ms a 120ms, padrão 10ms).
4. Clique em **Gerar Labirinto**.
5. Clique em **Buscar Saída** para executar a busca.
6. Durante a execução, o botão muda para **Cancelar Busca**.
7. Ao encontrar solução, o app mostra o menor caminho (quando aplicável) e o tempo da execução.
8. Quando não houver caminho, o app mostra aviso de falha no centro do labirinto.
