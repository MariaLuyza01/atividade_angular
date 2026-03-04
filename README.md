O que é rota dinâmica?
É uma rota que recebe um valor variável na URL, como um ID. Ela permite que a mesma página mostre dados diferentes dependendo do ID.

O que é paramMap?
É um recurso do Angular usado para pegar os parâmetros da URL.Eu usei para capturar o ID do usuário e buscar os dados corretos.

Onde você usou Observable e por quê?
Usei no serviço com o HttpClient para buscar dados da API.Ele é necessário porque a requisição demora um tempo, então o Observable espera a resposta e entrega os dados quando chegam, sem travar a tela.