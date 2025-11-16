# WARP.md

This file provides guidance to WARP (warp.dev) when working with code in this repository.

## Project Overview

A TypeScript library for scraping public Instagram profiles without authentication. Uses a mobile-first approach with smart delays and user agent rotation to collect Instagram post data via Instagram's API endpoints.

## Build & Development Commands

### Building
```pwsh
npm run build        # Compile TypeScript to dist/
npm run clean        # Remove dist/ directory
npm run prepare      # Clean and build (runs on npm install)
```

### Testing
```pwsh
npm test             # Run all tests with Jest
```

### Linting & Formatting
```pwsh
npm run lint         # Run ESLint on TypeScript files
npm run format       # Format code with Prettier
```

### Development
```pwsh
npm run debug        # Run debug.ts with ts-node for quick testing
```

### Publishing Workflow
```pwsh
npm run prepublishOnly  # Runs tests and lint before publishing
npm run preversion      # Runs lint before version bump
npm run postversion     # Push commits and tags after version bump
```

## Architecture

### Core Components

**InstagramScraper** (`src/scraper.ts`)
- Main class that orchestrates scraping operations
- Manages axios instance with mobile headers and random user agents
- Implements delay mechanism between requests (1-3s default)
- Two-step fetching: profile data then individual post media

**Data Flow**
1. `getPosts(username, limit)` → Fetches profile data from web_profile_info API
2. For each post → `processPost()` → `fetchPostMedia()` → Retrieves full media details
3. Returns `ScraperResponse` with processed posts or error information

**Error Handling** (`src/errors.ts`)
- Custom `ScrapeError` class with typed error codes
- Handles specific HTTP statuses: 429 (rate limit), 404 (not found), 403 (access denied), 500 (server)
- Network and timeout errors properly categorized

### Key Technical Details

**API Endpoints Used**
- Profile data: `https://www.instagram.com/api/v1/users/web_profile_info/?username={username}`
- Media info: `https://www.instagram.com/api/v1/media/{shortcode}/info/`

**Headers Strategy**
- Rotates mobile Instagram user agents from `MOBILE_USER_AGENTS` array
- Includes Instagram-specific headers: `X-IG-App-ID`, `X-ASBD-ID`, `X-IG-WWW-Claim`
- Sets mobile browser headers to mimic real Instagram app requests

**Media Processing**
- Handles three media types: single image, video (with thumbnail), carousel
- Videos: extracts video_url and thumbnail_url from video_versions and image_versions2
- Carousels: processes all items in carousel_media array

### Type System

**Core Types** (`src/types.ts`)
- `InstagramPost`: Complete post data with media_items array
- `MediaItem`: Individual media with type (image/video/thumbnail), dimensions
- `ScraperConfig`: Configurable delays, retries, timeout, rate limits
- `ScraperResponse`: Success/error union type with optional fields
- `ErrorCode`: Typed error codes for better error handling

### Testing

**Test Framework**: Jest with ts-jest preset
- Tests located in `tests/` directory matching `*.test.ts`
- Mocks axios for unit testing
- Coverage reports generated in `coverage/` directory

**Key Test Cases**
- Empty username validation
- Successful API response parsing
- Network error handling
- Profile not found scenarios
- JSON export functionality

## Configuration

**Default ScraperConfig** (`src/constants.ts`)
- maxRetries: 3
- minDelay: 1000ms
- maxDelay: 3000ms
- timeout: 10000ms
- rateLimitPerMinute: 30

Override these when instantiating `new InstagramScraper(config)`

## Important Notes

- This library operates on **public profiles only** - no authentication supported
- Instagram may change their API/HTML structure at any time, requiring updates
- Rate limiting is critical: built-in delays exist but external throttling may be needed
- Mobile user agents and Instagram headers are essential for API access
- The scraper makes multiple API calls per post (profile + individual media), plan accordingly
