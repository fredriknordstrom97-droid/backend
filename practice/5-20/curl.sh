#!/usr/bin/env bash

url=http://localhost:${PORT:-3000}/api

echo '--- GET /films'
curl -s "$url/films"
echo

echo '--- POST /films'
curl -s -X POST -H 'Content-Type: application/json' \
  -d '{"title":"Persona","year":1966,"rating":8.1,"director_id":3}' "$url/films"
echo

echo '--- GET /films/7'
curl -s "$url/films/7"
echo

echo '--- PUT /films/7'
curl -s -X PUT -H 'Content-Type: application/json' \
  -d '{"title":"Persona","year":1966,"rating":8.2,"director_id":3}' "$url/films/7"
echo

echo '--- DELETE /films/7'
curl -s -X DELETE "$url/films/7"
echo 

echo '--- GET /films/7'
curl -s "$url/films/7"
echo
