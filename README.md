# URL Shortener - Express.js

A simple URL Shortener built with Express.js that allows users to create custom or auto-generated short URLs and redirect to the original links.

## Features

* Create shortened URLs
* Custom short codes support
* Automatically generate short codes
* Persistent storage using JSON file
* Redirect shortened URLs to original destinations
* Simple and lightweight Express.js application

## Tech Stack

* Node.js
* Express.js
* JavaScript (ES Modules)
* File System (`fs/promises`)

## Project Structure

```text
URL_Shortner-ExpressJS/
│
├── data/
│   └── links.json
│
├── public/
│
├── views/
│   └── index.html
│
├── app.js
├── package.json
└── README.md
```

## Installation

### Clone the Repository

```bash
git clone https://github.com/anaskhan34/URL_Shortner-ExpressJS.git
```

### Navigate to Project Directory

```bash
cd URL_Shortner-ExpressJS
```

### Install Dependencies

```bash
npm install
```

## Run the Application

Start the server:

```bash
npm start
```

or

```bash
node app.js
```

The application will be available at:

```text
http://localhost:3000
```

## Usage

### Create a Short URL

Enter:

* Original URL
* Optional custom short code

Example:

```text
Original URL:
https://www.google.com

Custom Code:
google
```

Generated Short URL:

```text
http://localhost:3000/google
```

### Redirect

Visiting:

```text
http://localhost:3000/google
```

will redirect to:

```text
https://www.google.com
```

## Data Storage

All URL mappings are stored in:

```text
data/links.json
```

Example:

```json
{
  "google": "https://www.google.com",
  "github": "https://github.com"
}
```

