# PurposX Estate - Property Comparison Module

A full-stack application for comparing multiple properties with interactive charts, share functionality, and save options.

## Features

- **Multiple Property Selection**: Select up to 5 properties for comparison
- **Interactive Charts**: Visual comparison using Chart.js (Bar charts, Radar charts)
- **Comparison Table**: Detailed side-by-side comparison of all property features
- **Share Functionality**: Generate shareable links for comparisons
- **Save Functionality**: Save comparisons with custom names for later viewing

## Tech Stack

### Frontend
- React.js 18.2.0
- Chart.js 4.4.0 with react-chartjs-2
- Axios for API calls

### Backend
- Node.js with Express
- PostgreSQL database
- RESTful API

## Project Structure

```
purposx-estate/
├── backend/
│   ├── db/
│   │   ├── connection.js
│   │   └── migrations/
│   │       ├── 001_create_properties_table.sql
│   │       ├── 002_create_comparisons_table.sql
│   │       └── 003_insert_sample_properties.sql
│   ├── routes/
│   │   ├── properties.js
│   │   └── comparisons.js
│   ├── .env.example
│   ├── package.json
│   └── server.js
├── frontend/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/
│   │   │   ├── CompareProperties.js
│   │   │   ├── PropertySelector.js
│   │   │   ├── ComparisonChart.js
│   │   │   ├── ComparisonTable.js
│   │   │   └── ShareSaveOptions.js
│   │   ├── App.js
│   │   ├── App.css
│   │   ├── index.js
│   │   └── index.css
│   └── package.json
├── package.json
└── README.md
```

## Setup Instructions

### Prerequisites
- Node.js (v14 or higher)
- PostgreSQL (v12 or higher)
- npm or yarn

### Installation

1. **Install root dependencies:**
   ```bash
   npm run install-all
   ```

2. **Set up PostgreSQL database:**
   - Create a database named `purposx_estate`
   - Update `backend/.env` with your database credentials (copy from `.env.example`)

3. **Run database migrations:**
   ```bash
   # Connect to PostgreSQL and run the migration files in order:
   psql -U postgres -d purposx_estate -f backend/db/migrations/001_create_properties_table.sql
   psql -U postgres -d purposx_estate -f backend/db/migrations/002_create_comparisons_table.sql
   psql -U postgres -d purposx_estate -f backend/db/migrations/003_insert_sample_properties.sql
   ```

4. **Configure environment variables:**
   ```bash
   cd backend
   cp .env.example .env
   # Edit .env with your database credentials
   ```

### Running the Application

**Development mode (runs both frontend and backend):**
```bash
npm run dev
```

**Or run separately:**

Backend:
```bash
npm run server
```

Frontend:
```bash
npm run client
```

The application will be available at:
- Frontend: http://localhost:3000
- Backend API: http://localhost:5000

## API Endpoints

### Properties
- `GET /api/properties` - Get all properties
- `GET /api/properties/:id` - Get property by ID
- `POST /api/properties/compare` - Get multiple properties by IDs

### Comparisons
- `POST /api/comparisons/save` - Save a comparison
- `GET /api/comparisons/share/:shareId` - Get shared comparison by share ID
- `GET /api/comparisons/saved` - Get all saved comparisons
- `DELETE /api/comparisons/:id` - Delete a saved comparison

## Usage

1. **Select Properties**: Click on property cards to select/deselect them (up to 5)
2. **View Comparison**: Once properties are selected, charts and comparison table will appear
3. **Share**: Click "Generate Share Link" to create a shareable URL
4. **Save**: Click "Save Comparison" and enter a name to save for later

## Database Schema

### Properties Table
- id (SERIAL PRIMARY KEY)
- title, address, price, bedrooms, bathrooms
- area_sqft, property_type, year_built
- parking_spots, description, amenities
- location_lat, location_lng
- created_at, updated_at

### Saved Comparisons Table
- id (SERIAL PRIMARY KEY)
- share_id (VARCHAR UNIQUE)
- name (VARCHAR)
- property_ids (INTEGER[])
- created_at, updated_at

## Future Enhancements

- User authentication
- Export comparison as PDF
- Email sharing
- Advanced filtering and search
- Property favorites
- Comparison history

## License

ISC

