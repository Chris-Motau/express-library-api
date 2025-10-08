# TITLE
Express Library API.

# ABOUT THE APP
* The application processes books and authors for libraries. The app is able to add new books and authors, can search books by title, author, or yaer, can correct/update book and author details and delete historical records.

# TECHNOLOGIES USED
This app was built using:
TOOLS:
* Node JS 
* VS Code
LANGUAGES:
* Typescript

# INSTALLATION/SETUP
* clone repository -git clone https://github.com/Chris-Motau/express-library-api.git
* navigate to (cd express-library-api)
* git checkout dev
* install dependencies(npm install)
* run (npm run dev) to start server.

# API ENDPOINTS
# Authors:
* To add(POST) and get all(GET) authors use api endpoint-http://localhost:9000/v1/authors.
* To get(GET) authors by id use api endpoint-http://localhost:9000/v1/authors/id.
* To DELETE and update(PUT) authors use api endpoint-http://localhost:9000/v1/authors/id

# Books:
* To add(POST) and get all(GET) books use api endpoint-http://localhost:9000/v1/books.
* To get(GET) books by id use api endpoint-http://localhost:9000/v1/books/id.
* To DELETE and update(PUT) books use api endpoint-http://localhost:9000/v1/books/id
* To get books by author use api endpoint-http://localhost:9000/v1/authors/id/books