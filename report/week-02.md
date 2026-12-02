# Week 02

<!-- Your own reflection on the week, in English, about one A4 page. The points for the week are under "Weekly report"
on the week page in Canvas, and README.md in this folder tells you how to write it. Write your text below this comment;
pictures go in report/img/. -->

## Express instead of http
Express eliminates the need for the if-statement , the function declaration and return, and the writehead line compared to using http. Linking to routes is also done in only two lines with express, but I don't know if http has something similar to compare with.

## Routes
Route parameters are for deciding what you want to see, and queries are for deciding how you want to see it. Putting routes in separate files is makes for clean files, the app.js file only contains the code directly related to creating the app and gives a clean overview of what routes are avaliable. And then each route file contains things only related to it. It allows for easy refactoring aswell.

## Health route
I assume that a health route is used for finding problems and errors caused by the interaction between the app and the devices running the app. Problems caused by for example server traffic or things like that would not be found by just looking at the code you have written.

## Tests
You can check that the answers follow a certain pattern or that it contains certain strings. Regular expressions can be used for advanced and exact pattern checking.

## The todo api
It was interesting to write the tests myself. Not to difficult when you have similar other tests to look at. The id needs to be turned into a number because it is used as an index in the function getTask(). I don't see any way around this. Also, it is probably less error prone because it is reasonable to assume that a single number will behave like a javascript number and not like a string.

## Today I learned
How you can make modular code with express. Separating code into different files and connecting them by using routes and importing and exporting functions and so on.
