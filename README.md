# 🕷️ Sitemap Crawler

A Node.js backend application that crawls website pages from sitemap.xml, extracts links, and provides APIs to query link relationships.

## 🚀 Features

- **Sitemap Parsing**: Automatically parses sitemap.xml to discover all pages
- **Link Extraction**: Extracts all links from each page using HTML parsing
- **Link Classification**: Classifies links as internal or external
- **Relationship Analysis**: Calculates incoming/outgoing link relationships
- **RESTful APIs**: Provides endpoints to query link data
- **MongoDB Storage**: Stores all data in MongoDB with proper indexing
- **Error Handling**: Robust error handling and logging
- **Batch Processing**: Processes pages in batches to avoid overwhelming servers

## 📋 Prerequisites

- Node.js (v16 or higher)
- MongoDB (local or cloud instance)
- npm or yarn

## 🛠️ Installation

1. **Clone the repository**

   ```bash
   git clone <repository-url>
   cd sitemap-crawler/backend
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Set up environment variables**
   Create a `.env` file in the backend directory:

   ```env
   MONGODB_URI=mongodb://localhost:27017/sitemap-crawler
   PORT=3000
   BASE_URL=https://www.edzy.ai
   ORIGIN=http://localhost:3000
   ```

4. **Start MongoDB**
   Make sure MongoDB is running on your system.

## 🚀 Usage

### Development Mode

```bash
npm run dev
```

### Production Mode

```bash
npm run build
npm start
```

### Standalone Crawler

```bash
npm run crawl
```

## 📊 API Endpoints

### 1. Get Incoming Links

**POST** `/api/incoming`

Get all pages that link to a specific URL.

**Request:**

```json
{
  "url": "https://www.edzy.ai/about"
}
```

**Response:**

```json
{
  "success": true,
  "data": {
    "url": "https://www.edzy.ai/about",
    "incomingLinks": [
      "https://www.edzy.ai/home",
      "https://www.edzy.ai/contact"
    ],
    "count": 2
  }
}
```

### 2. Get Outgoing Links

**POST** `/api/outgoing`

Get all links from a specific page, classified as internal or external.

**Request:**

```json
{
  "url": "https://www.edzy.ai/home"
}
```

**Response:**

```json
{
  "success": true,
  "data": {
    "url": "https://www.edzy.ai/home",
    "internalLinks": [
      "https://www.edzy.ai/about",
      "https://www.edzy.ai/contact"
    ],
    "externalLinks": ["https://facebook.com", "https://twitter.com"],
    "totalCount": 4
  }
}
```

### 3. Get Top Linked Pages

**POST** `/api/top`

Get the top N pages with the most incoming links.

**Request:**

```json
{
  "n": 5
}
```

**Response:**

```json
{
  "success": true,
  "data": [
    {
      "url": "https://www.edzy.ai/home",
      "incomingCount": 3
    },
    {
      "url": "https://www.edzy.ai/about",
      "incomingCount": 2
    }
  ]
}
```

### 4. Start Crawling

**POST** `/api/crawl`

Start the crawling process (runs in background).

**Request:**

```json
{
  "sitemapUrl": "https://www.edzy.ai/sitemap.xml"
}
```

**Response:**

```json
{
  "success": true,
  "message": "Crawling started successfully",
  "data": {
    "status": "started",
    "timestamp": "2024-01-01T00:00:00.000Z"
  }
}
```

### 5. Get Crawl Status

**GET** `/api/status`

Get current crawl statistics and status.

**Response:**

```json
{
  "success": true,
  "data": {
    "totalPages": 50,
    "processedPages": 48,
    "failedPages": 2,
    "totalLinks": 150,
    "lastUpdated": "2024-01-01T00:00:00.000Z"
  }
}
```

## 🗄️ Database Schema

Each page document in MongoDB contains:

```json
{
  "url": "https://www.edzy.ai/home",
  "outgoingLinks": ["https://www.edzy.ai/about", "https://facebook.com"],
  "incomingLinks": ["https://www.edzy.ai/contact", "https://www.edzy.ai/about"],
  "isProcessed": true,
  "errorMessage": null,
  "createdAt": "2024-01-01T00:00:00.000Z",
  "updatedAt": "2024-01-01T00:00:00.000Z"
}
```

## 🔧 Configuration

### Environment Variables

| Variable      | Description               | Default                                     |
| ------------- | ------------------------- | ------------------------------------------- |
| `MONGODB_URI` | MongoDB connection string | `mongodb://localhost:27017/sitemap-crawler` |
| `PORT`        | Server port               | `3000`                                      |
| `BASE_URL`    | Target website URL        | `https://www.edzy.ai`                       |
| `ORIGIN`      | CORS origin               | `http://localhost:3000`                     |

### Crawler Settings

The crawler includes several configurable settings:

- **Batch Size**: 5 pages processed concurrently
- **Request Timeout**: 10 seconds per page
- **User Agent**: `Sitemap-Crawler/1.0`
- **Delay Between Batches**: 1 second

## 🧪 Testing with Bruno

### Setup Bruno Collection

1. Create a new collection in Bruno
2. Set base URL to `http://localhost:3000`
3. Add the following requests:

#### Test Incoming Links

```
POST /api/incoming
Content-Type: application/json

{
  "url": "https://www.edzy.ai/about"
}
```

#### Test Outgoing Links

```
POST /api/outgoing
Content-Type: application/json

{
  "url": "https://www.edzy.ai/home"
}
```

#### Test Top Pages

```
POST /api/top
Content-Type: application/json

{
  "n": 5
}
```

#### Start Crawling

```
POST /api/crawl
Content-Type: application/json

{
  "sitemapUrl": "https://www.edzy.ai/sitemap.xml"
}
```

#### Check Status

```
GET /api/status
```

## 🚨 Error Handling

The application includes comprehensive error handling:

- **Invalid URLs**: Returns 400 with validation error
- **Page Not Found**: Returns 404 for unprocessed pages
- **Server Errors**: Returns 500 with error details
- **Database Errors**: Logged and handled gracefully
- **Network Timeouts**: 10-second timeout with retry logic

## 📈 Performance Features

- **Database Indexing**: Optimized queries with proper indexes
- **Batch Processing**: Concurrent processing of multiple pages
- **Memory Efficiency**: No storage of full HTML content
- **Rate Limiting**: Respectful crawling with delays
- **Incremental Updates**: Support for re-crawling without duplication

## 🔍 Monitoring and Logging

The application provides detailed logging:

- **Crawl Progress**: Real-time progress updates
- **Error Tracking**: Detailed error messages and stack traces
- **Performance Metrics**: Processing times and statistics
- **Database Operations**: Connection status and query logs

## 🛠️ Development

### Project Structure

```
src/
├── config/
│   └── database.ts          # MongoDB connection
├── controllers/
│   └── crawlerController.ts # API controllers
├── models/
│   └── Page.ts             # Mongoose schema
├── routes/
│   └── crawlerRoutes.ts    # Express routes
├── services/
│   ├── crawlerService.ts   # Core crawling logic
│   └── Express.ts          # Express setup
├── utils/
│   └── sitemapParser.ts    # XML sitemap parsing
├── crawl.ts                # Standalone crawler script
└── index.ts                # Application entry point
```

### Building

```bash
npm run build
```

### TypeScript Configuration

The project uses TypeScript with ES2022 modules and strict type checking.

## 📝 License

ISC License

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📞 Support

For issues and questions, please create an issue in the repository.
