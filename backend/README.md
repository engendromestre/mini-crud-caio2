### Inicia um projeto Node.js criando o artefato package.json
```
npm init -y
```
### Dependências
```
npm install cors dotenv express mysql2
```
- **cors:** middleware para habilitar o CORS (Cross-Origin Resource Sharing), permitindo que o backend aceite requisições de outros domínios.
- **dotenv:** biblioteca para carregar variáveis de ambiente do arquivo .env para process.env.
- **express:** framework minimalista para criar APIs e servidores HTTP no Node.js
- **mysql2:** cliente para conectar e executar queries no banco de dados MySQL ou MariaDB com suporte a Promises.
- **prisma:** ORM (Object-Relational Mapping) moderno para Node.js que facilita a escrita simples de SQL.
- Cria o arquivo de configuração do Prisma 
```
npx prisma init
```

- Após a configuração do arquivo schema.prisma, gerar o Prisma Client
```
npx prisma generate
```

- Gera a migração do Prisma
```
npx prisma migrate dev --name init
```

- **bcrypt:** lib para hashing seguro de senhas.
```
npm install bcrypt
```

- **JWT:** padrão mais usado hoje para autenticação
```
npm install jsonwebtoken
```

- **Cookie-Parser:** lib para manipular cookies
```
npm install cookie-parser
```

### Dev Dependências
```
npm install -D nodemon
```
- nodemon: ferramenta que inicia automaticamente o servidor Node.js sempre que um arquivo for alterado

package.json:
```
{
  "scripts": {
    "dev": "nodemon server.js"
  }
}
```