Regras de negocio:

- Deve receber o arquivo de imagem e PDF (Upload)
- Deve ser feito um processamento assincrono.
- Deve Extrair (Metadados).
- Deve ser o arquivo persistido.

Regras não funcionais:

- O Storage deve ser o S3.
- O Processamento deve ser em uma fila (RabbitMQ).
- O Arquivo deve ser comprimido.
- O Banco de dados deve ser o SQL server.
