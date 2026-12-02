# Week 03

<!-- Your own reflection on the week, in English, about one A4 page. The points for the week are under "Weekly report"
on the week page in Canvas, and README.md in this folder tells you how to write it. Write your text below this comment;
pictures go in report/img/. -->

## Installation
The installation went well, I had no issues at all.

## Tables and keys
Foreign keys stop you from deleting entries in a database that are referenced in another table. Deletions like this would allow for references that don't go anywhere.
Doing anything without a WHERE in sql does the same thing to everything in the table mentioned.

## create.sql
For testing purposes, it is practical to have a file that creates a table and inserts the same things every time you run it. It starts with DROP TABLE because it needs to remove it before creating a new one.

## Asynchronous
In the first example, no action is taken to take into account that reading a file is an operation that takes time and needs to be handled asynchronously. Therefore, it starts something that takes time, and immediately goes to the next line of code which was supposed to be printed at the end. When you forget await in this case I think that the variable text becomes a promise object instead which then gives an error when it can't be parsed as JSON.

## Placeholders
0 OR 1=1 is a statement that is going to equal true for every row the query gets, and without using a placeholder this full string is going to be added to the query. With a placeholder, it makes sure that the whole input is treated as one value, so inputting string that aren't in the right format, in this case an ID, will give nothing.

## The terminal program
It is useful to have the SQL commands in its own place so that it can be used in different ways in our codebase.
THis is beneficial in the same way as dividing code into different routes as in the previous exercise.

## Today I learned
There are many parts of the code now so it can be a bit difficult to get an overview of what does what. Slowing down and thinking about all the steps and what is being done in all different files is good for understanding. 
