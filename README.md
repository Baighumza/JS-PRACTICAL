# URL Shortener Service

A simple URL shortening service built with Express.js and MongoDB.

## Features

- **POST /shorturl**: Create a shortened URL from a long URL
- **GET /:shortid**: Redirect to the original URL and track access count
- **PATCH /:shortid**: Update the long URL or access count

## Prerequisites

- Node.js (v14 or higher)
- MongoDB (running locally on default port 27017)

## Installation

1. Clone or download the project
2. Install dependencies:
   ```
   npm install
   ```
3. Make sure MongoDB is running locally

## Running the Server

```
npm start
```

The server will run on http://localhost:3000

## API Endpoints

### Create Short URL
**POST /shorturl**

Request body:
```json
{
  "longUrl": "https://www.example.com/very/long/url"
}
```

Response:
```json
{
  "shortUrl": "http://localhost:3000/abc12345",
  "shortId": "abc12345",
  "longUrl": "https://www.example.com/very/long/url"
}
```

### Access Short URL
**GET /:shortid**

Example: `GET http://localhost:3000/abc12345`

Redirects to the original URL and increments access count.

### Update URL
**PATCH /:shortid**

Request body (can include one or both fields):
```json
{
  "longUrl": "https://www.newurl.com",
  "accessCount": 10
}
```

Response:
```json
{
  "shortId": "abc12345",
  "longUrl": "https://www.newurl.com",
  "accessCount": 10
}
```

## Testing

You can use tools like Postman or curl to test the endpoints.

Example curl commands:

Create short URL:
```
curl -X POST http://localhost:3000/shorturl \
  -H "Content-Type: application/json" \
  -d '{"longUrl": "https://www.google.com"}'
```

Access short URL:
```
curl -L http://localhost:3000/your-short-id
```

Update URL:
```
curl -X PATCH http://localhost:3000/your-short-id \
  -H "Content-Type: application/json" \
  -d '{"longUrl": "https://www.updated.com"}'
```