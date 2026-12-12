# Assignment 1 Fredrik Nordström


## Good and bad decisions

One thing that I could have handled better is the way that some sql queries give their results in arrays. 
I realized quite late that it might have been good to handle this differently in the sql.js file depending on if the function gives one product/supplier or a list. Currently all my sql pool functions look like this:

```
const [row] = await pool.query("sql bla bla")
...
return row
```

This way, I get returned arrays with only one element in them. This means that in some places in routes and cli commands I have to add [0] to get the only element in the array I am handling.
It would have been cleaner to handle this better in the sql.js file, but it is not so bad that I think it is worth a big rewrite of code.

A good change I made was when writing the functions in the cli that shows product together with their suppliers. At first I wrote this in a very unreadable and unpractical way. 
I can't remember exactly but instead of having a sql-function specifically for getting a supplier from a products ID, I used the function that gets all suppliers together with the supplier-id of the product to print the name of the supplier. It resulted in a statement similar to the following (can't remember exactly):

```
return ${supplier[product[0].supplier.id].name}
``` 

## Structure of database

The following is a figure showing the overall structure of my database of climbing gear and suppliers of that gear.

![database](db.png "yes")
