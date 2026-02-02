# Photo Gallery - Multilingual Photo Repository

A sleek, minimal photo gallery web application with multilingual support (English, German, Chinese) and interactive map view with clustering.

## Features

### Current Features (Frontend Interface)
- **Dual View Modes**
  - Grid view with photo cards
  - Interactive map view with marker clustering
  
- **Multilingual Support**
  - English, German (Deutsch), and Chinese (中文)
  - All photo titles and tags available in all three languages
  - Language switcher in header

- **Photo Display**
  - Responsive grid layout
  - Photo thumbnails with hover effects
  - Full-screen photo modal with detailed information
  - Tags, location, upload date, and privacy status

- **Map Features**
  - OpenStreetMap integration
  - Leaflet.js with marker clustering
  - Dynamic clustering based on zoom level
  - Photo popups on map markers
  - Auto-fit bounds to show all photos

- **Privacy Controls**
  - Public: visible to everyone
  - Limited: visible to selected users
  - Private: visible only to uploader

- **Filtering**
  - All photos
  - My photos
  - Filter by privacy level (public/limited/private)

- **Upload Interface**
  - Modal for uploading new photos
  - Image preview
  - Manual title and tag entry
  - Location input
  - Privacy selection

### Planned Features (Backend Required)
- Email-based photo submission
- Automatic tag translation (English → German, Chinese)
- User authentication and registration
- Photo storage (AWS S3 / Cloudflare R2)
- Database integration (PostgreSQL)
- AI-powered tagging (future enhancement)

## Technology Stack

### Frontend
- **React 18** - UI framework
- **Vite** - Build tool and dev server
- **Leaflet** - Map rendering
- **Leaflet.markercluster** - Map marker clustering
- **React-Leaflet** - React bindings for Leaflet
- **Lucide React** - Icon library
- **date-fns** - Date formatting

### Styling
- Custom CSS with CSS variables
- Minimal, clean design
- Fully responsive (mobile, tablet, desktop)
- Dark mode ready (variables prepared)

## Project Structure

```
photo-gallery/
├── src/
│   ├── components/
│   │   ├── Header.jsx          # Top navigation and language selector
│   │   ├── Header.css
│   │   ├── PhotoGrid.jsx       # Grid view with filtering
│   │   ├── PhotoGrid.css
│   │   ├── PhotoModal.jsx      # Full-screen photo viewer
│   │   ├── PhotoModal.css
│   │   ├── MapView.jsx         # Map view with clustering
│   │   ├── MapView.css
│   │   ├── UploadModal.jsx     # Photo upload interface
│   │   └── UploadModal.css
│   ├── data/
│   │   └── mockData.js         # Sample data for demonstration
│   ├── App.jsx                 # Main application component
│   ├── App.css
│   ├── main.jsx                # React entry point
│   └── index.css               # Global styles
├── index.html
├── vite.config.js
└── package.json
```

## Installation & Setup

### Prerequisites
- Node.js 16+ and npm

### Installation

1. Navigate to the project directory:
```bash
cd photo-gallery
```

2. Install dependencies:
```bash
npm install
```

3. Start development server:
```bash
npm run dev
```

4. Open browser to: `http://localhost:3000`

### Build for Production

```bash
npm run build
```

The built files will be in the `dist/` directory, ready for deployment.

## Deployment

The application is a static site and can be deployed to:
- **Vercel** (recommended for React)
- **Netlify**
- **AWS S3 + CloudFront**
- **Cloudflare Pages**
- **GitHub Pages**

### Quick Deploy to Vercel

1. Install Vercel CLI:
```bash
npm i -g vercel
```

2. Deploy:
```bash
vercel
```

## Next Steps: Backend Implementation

To make this a fully functional application, you'll need:

### 1. Backend API
- **Node.js/Express** or **Python/Flask**
- RESTful API endpoints:
  - `POST /api/photos` - Upload photo
  - `GET /api/photos` - List photos (with filters)
  - `GET /api/photos/:id` - Get single photo
  - `PUT /api/photos/:id` - Update photo
  - `DELETE /api/photos/:id` - Delete photo
  - `POST /api/auth/register` - User registration
  - `POST /api/auth/login` - User login

### 2. Database Schema (PostgreSQL)
```sql
-- Users table
CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  email VARCHAR(255) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  name VARCHAR(255),
  created_at TIMESTAMP DEFAULT NOW()
);

-- Photos table
CREATE TABLE photos (
  id SERIAL PRIMARY KEY,
  user_id INTEGER REFERENCES users(id),
  title_en TEXT NOT NULL,
  title_de TEXT,
  title_zh TEXT,
  tags_en TEXT[],
  tags_de TEXT[],
  tags_zh TEXT[],
  location_name VARCHAR(255),
  location_lat DECIMAL(10, 8),
  location_lng DECIMAL(11, 8),
  image_url TEXT NOT NULL,
  thumbnail_url TEXT,
  privacy VARCHAR(20) DEFAULT 'public',
  uploaded_at TIMESTAMP DEFAULT NOW()
);

-- Photo sharing table (for limited privacy)
CREATE TABLE photo_shares (
  id SERIAL PRIMARY KEY,
  photo_id INTEGER REFERENCES photos(id),
  shared_with_user_id INTEGER REFERENCES users(id),
  created_at TIMESTAMP DEFAULT NOW()
);
```

### 3. Email Processing
- Use **SendGrid** or **Mailgun** inbound email API
- Parse email attachments
- Extract location from EXIF data
- Queue for processing

### 4. Translation Service
- **Google Translate API** or **DeepL API**
- Translate titles and tags to German and Chinese
- Cache translations

### 5. File Storage
- **AWS S3**, **Cloudflare R2**, or **Azure Blob Storage**
- Store original images
- Generate thumbnails using Sharp or Pillow
- CDN for fast delivery

### 6. Environment Variables
```env
DATABASE_URL=postgresql://user:pass@localhost:5432/gallery
JWT_SECRET=your-secret-key
AWS_ACCESS_KEY_ID=your-key
AWS_SECRET_ACCESS_KEY=your-secret
AWS_BUCKET_NAME=your-bucket
TRANSLATION_API_KEY=your-api-key
EMAIL_API_KEY=your-email-key
```

## Customization

### Colors
Edit CSS variables in `src/index.css`:
```css
:root {
  --bg-primary: #ffffff;
  --bg-secondary: #f8f9fa;
  --text-primary: #212529;
  --accent: #0066cc;
  /* etc. */
}
```

### Map Styling
Change map tiles in `MapView.jsx`:
```javascript
// Dark mode example
url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
```

### Clustering Thresholds
Adjust in `MapView.jsx`:
```javascript
maxClusterRadius: 60,  // Change clustering distance
```

## Browser Support
- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile browsers (iOS Safari, Chrome Mobile)

## License
MIT

## Contact
For questions or support, contact the development team.
