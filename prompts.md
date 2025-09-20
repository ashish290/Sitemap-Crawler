# 🤖 LLM Prompts Used in Sitemap Crawler Project

This document contains all the prompts and instructions used to build this sitemap crawler project.

## 📋 Original Project Requirements Prompt

````
# 🕷️ Sitemap Crawler Project - Complete LLM Prompt

## Task Description
I need you to help me build a **Sitemap Crawler** for a website (Edzy.ai). This is a Node.js backend application that crawls website pages, extracts links, and provides APIs to query link relationships.

## 🎯 Project Requirements

### Core Functionality
1. **Crawl website pages** from sitemap.xml
2. **Extract all links** from each page (using HTML parsing)
3. **Classify links** as internal (same domain) or external
4. **Calculate relationships** between pages (incoming/outgoing links)
5. **Provide APIs** to query this data

### Technical Stack
- **Backend**: Node.js + Express
- **Database**: MongoDB with Mongoose
- **Libraries**:
  - `axios` → Fetch HTML pages
  - `cheerio` → Parse HTML and extract links
  - `xml2js` → Parse sitemap.xml
- **Testing**: Bruno (instead of Postman)

## 📋 Specific Requirements

### 1. Database Schema (MongoDB)
Each page document should store:
```json
{
  "url": "https://www.edzy.ai/home",
  "outgoingLinks": ["https://www.edzy.ai/about", "https://facebook.com"],
  "incomingLinks": ["https://www.edzy.ai/contact", "https://www.edzy.ai/about"],
  "isProcessed": true,
  "errorMessage": null,
  "createdAt": "timestamp",
  "updatedAt": "timestamp"
}
````

### 2. Required APIs (3 POST endpoints)

**API 1: Get Incoming Links**

```http
POST /api/incoming
Content-Type: application/json

Request: { "url": "https://www.edzy.ai/about" }
Response: {
  "success": true,
  "data": {
    "url": "https://www.edzy.ai/about",
    "incomingLinks": ["https://www.edzy.ai/home", "https://www.edzy.ai/contact"],
    "count": 2
  }
}
```

**API 2: Get Outgoing Links**

```http
POST /api/outgoing
Content-Type: application/json

Request: { "url": "https://www.edzy.ai/home" }
Response: {
  "success": true,
  "data": {
    "url": "https://www.edzy.ai/home",
    "internalLinks": ["https://www.edzy.ai/about"],
    "externalLinks": ["https://facebook.com"],
    "totalCount": 2
  }
}
```

**API 3: Get Top N Linked Pages**

```http
POST /api/top
Content-Type: application/json

Request: { "n": 5 }
Response: {
  "success": true,
  "data": [
    { "url": "https://www.edzy.ai/home", "incomingCount": 3 },
    { "url": "https://www.edzy.ai/about", "incomingCount": 2 }
  ]
}
```

### 3. Crawler Logic Flow

1. **Parse sitemap** → Read `https://www.edzy.ai/sitemap.xml` to get all page URLs
2. **Crawl each page**:
   - Fetch HTML using axios
   - Parse with cheerio to find all `<a href="...">` tags
   - Extract and normalize all links
   - Save to MongoDB as outgoingLinks
3. **Calculate incoming links**:
   - For each page's outgoingLinks, update the target page's incomingLinks
   - Only count internal links for incoming relationships
4. **Serve APIs** to query this data

## 🏗️ Project Structure Required

```
sitemap-crawler/
├── src/
│   ├── config/
│   │   └── db.js              # MongoDB connection
│   ├── models/
│   │   └── Page.js            # Mongoose schema
│   ├── services/
│   │   └── crawlerService.js  # Core crawling logic
│   ├── controllers/
│   │   └── crawlerController.js # API logic
│   ├── routes/
│   │   └── crawlerRoutes.js   # Express routes
│   ├── utils/
│   │   └── sitemapParser.js   # XML sitemap parsing
│   ├── app.js                 # Express app setup
│   ├── server.js              # Entry point
│   └── crawl.js               # Standalone crawler script
├── package.json
├── .env
└── prompts.md                 # Store all LLM prompts used
```

## 🎯 Key Implementation Details

### Link Processing Rules

- **Normalize URLs**: Convert relative URLs to absolute using URL constructor
- **Filter invalid links**: Skip `#`, `javascript:`, empty hrefs
- **Deduplicate**: Use Set to remove duplicate links
- **Classify**: Internal = same hostname, External = different hostname

### Error Handling Requirements

- **Timeout handling**: 10-second timeout for HTTP requests
- **Failed page crawling**: Save error message but continue with other pages
- **Invalid URLs**: Skip malformed links gracefully
- **Rate limiting**: Handle if website blocks too many requests

### Scalability Features

- **Batch processing**: Use Promise.allSettled for concurrent crawling
- **Database indexing**: Add indexes on url and incomingLinks fields
- **Memory efficiency**: Don't store full HTML content unless needed
- **Incremental updates**: Support re-crawling without duplicating data

## 🔧 Environment Configuration

```bash
MONGODB_URI=mongodb://localhost:27017/sitemap-crawler
PORT=3000
BASE_URL=https://www.edzy.ai
```

## 📊 Expected Output

After running the crawler, I should be able to:

1. **Query any page** → Get its incoming/outgoing links
2. **Find popular pages** → Pages with most incoming links
3. **Analyze link structure** → Internal vs external link distribution
4. **Handle errors gracefully** → Failed crawls don't break the system

## 🚨 Important Notes

- Use **ES6 modules** (import/export) not CommonJS
- Include **proper error responses** in all APIs
- Add **logging** for debugging (console.log crawling progress)
- Make it **production-ready** with proper validation
- **Document all prompts** used in prompts.md file

## 🎊 Deliverables Needed

1. Complete working codebase with all files
2. Setup/installation instructions
3. API testing examples for Bruno
4. Database schema explanation
5. Error handling demonstration

Please provide the complete implementation with all files, proper error handling, and make it ready to run immediately after npm install.

```

## 🔄 Implementation Process

The project was built following this systematic approach:

1. **Project Analysis**: Examined existing structure and dependencies
2. **Configuration Updates**: Updated package.json for ES6 modules and TypeScript
3. **Database Setup**: Created MongoDB connection and Page model
4. **Core Services**: Implemented sitemap parser and crawler service
5. **API Layer**: Built controllers and routes for all endpoints
6. **Testing Setup**: Created Bruno collection for API testing
7. **Documentation**: Comprehensive README and setup instructions

## 🛠️ Key Technical Decisions

### ES6 Modules
- Updated package.json to use `"type": "module"`
- Modified TypeScript config for ES2022 modules
- Used `.js` extensions in import statements for compiled output

### Error Handling Strategy
- Comprehensive try-catch blocks in all async functions
- Graceful degradation for failed page crawls
- Detailed error logging and user-friendly error messages
- HTTP status codes following REST conventions

### Database Design
- Single Page model with all required fields
- Proper indexing for query performance
- Upsert operations to handle re-crawling
- Separate calculation of incoming links for efficiency

### Crawling Strategy
- Batch processing to avoid overwhelming target server
- Respectful delays between batches
- Timeout handling for slow responses
- Concurrent processing within batches for speed

## 📝 Additional Prompts Used

### TypeScript Configuration
```

Update TypeScript configuration to support ES6 modules with proper module resolution and target ES2022

```

### Error Handling Enhancement
```

Add comprehensive error handling throughout the application with proper HTTP status codes and user-friendly error messages

```

### API Documentation
```

Create comprehensive API documentation with examples for all endpoints including request/response formats and error cases

```

### Bruno Collection
```

Create a Bruno collection file with all API endpoints for testing, including both success and error cases

```

## 🎯 Final Deliverables

✅ Complete working codebase with all files
✅ Setup/installation instructions in README.md
✅ Bruno collection for API testing
✅ Database schema with proper indexing
✅ Comprehensive error handling
✅ Production-ready configuration
✅ ES6 modules implementation
✅ TypeScript with strict type checking
✅ Detailed logging and monitoring
✅ Standalone crawler script
✅ API documentation with examples

The project is now ready for immediate use after running `npm install` and starting MongoDB.
```
