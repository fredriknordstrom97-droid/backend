Use mariadb 11.8.6, client 15.2

Create database a1 yourself, then run:

```
>mariadb -u <username> -p<password> a1 -t <assignment/a1/db/create.sql
```

Now you can test the cli by opening it and manually entering commands with:

```
>node --env-file=assignment/a1/.env assignment/a1/cli.js
```

Or test several prewritten cli commands with:

```
>npm run a1:cli --silent < assignment/a1/commands.txt
```

You can start the server with:

```
>npm run a1
```

And then test the app routes: 

```
>curl -i http://localhost:3000/api/products
>curl -i http://localhost:3000/api/products/3
>curl -i http://localhost:3000/api/products/2/supplier
>curl -i http://localhost:3000/api/suppliers
```
