# Labirinto com DFS, BFS e A\*

Número da Lista: 32<br>
Conteúdo da Disciplina: Grafos<br>

## Video de apresentacao
https://www.youtube.com/watch?v=MZv-YvtVsEA

## Alunos

| Matrícula  | Aluno                  |
| ---------- | ---------------------- |
| 21/1061565 | Daniel Ferreira Nunes  |
| 21/1061707 | Felipe de Sousa Coelho |

## Sobre

Projeto de visualização de algoritmos de busca em grafos para resolução de labirintos.

Atualmente o sistema permite resolver o labirinto com:

- DFS
- BFS
- A\*

Além da busca, a interface também oferece:

- Seleção de tamanho do labirinto: 25x25, 50x50, 75x75 e 100x100
- Velocidade de animação ajustável de 1ms a 120ms (padrão 10ms)
- Cancelamento da busca durante a execução
- Exibição de tempo total de resolução ao final
- Aviso visual quando não existe caminho até a saída

## Screenshots

# Imagem 1 antes de criar o labirinto:

![alt text](./images/image.png)

# Imagem 2 depois de criar o labirinto:

![alt text](./images/image-1.png)

# Imagem 3 depois de resolver o labirinto:

![alt text](./images/image-2.png)

## Instalação

Linguagens: Javascript, HTML, CSS  

Framework: React

```bash
cd frontend
npm install
npm run dev
```

Acesse `http://localhost:5173` no navegador.

## Uso

1. Escolha o tamanho do labirinto (o padrão é 50x50).
2. Escolha o algoritmo: DFS, BFS ou A\*.
3. Ajuste a velocidade da animação, se desejar.
4. Clique em **Gerar Labirinto**.
5. Clique em **Buscar Saída** para iniciar a resolução.
6. Durante a execução, use **Cancelar Busca** para interromper.
7. Ao terminar, veja o caminho encontrado e o tempo total de resolução.
8. Clique em **Resetar** para limpar a visualização atual.
