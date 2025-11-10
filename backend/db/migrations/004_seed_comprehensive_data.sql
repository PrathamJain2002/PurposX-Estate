-- Comprehensive seed file for Property Comparison Module
-- This file ensures all columns are properly populated with realistic data

-- First, ensure tables exist (idempotent)
-- Properties table should already exist from migration 001

-- Clear and reseed properties table with comprehensive data
TRUNCATE TABLE properties RESTART IDENTITY CASCADE;

-- Insert diverse properties covering all property types and price ranges
INSERT INTO properties (
  title, 
  address, 
  price, 
  bedrooms, 
  bathrooms, 
  area_sqft, 
  property_type, 
  year_built, 
  parking_spots, 
  description, 
  amenities, 
  images, 
  location_lat, 
  location_lng
)
VALUES
  -- Premium/Luxury Tier ($800K+)
  (
    'Modern Luxury Villa with Pool',
    '123 Oak Street, Downtown District, NY 10001',
    1250000.00,
    5,
    4.5,
    4500,
    'Villa',
    2022,
    3,
    'Stunning modern villa with panoramic city views, premium finishes throughout, and smart home technology. Features an open-concept design with floor-to-ceiling windows, gourmet kitchen, and spa-like master suite.',
    ARRAY['Swimming Pool', 'Home Gym', 'Wine Cellar', 'Smart Home System', 'Security System', 'Landscaped Garden', '3-Car Garage', 'Home Theater'],
    ARRAY['https://example.com/images/villa1.jpg', 'https://example.com/images/villa2.jpg', 'https://example.com/images/villa3.jpg'],
    40.712776,
    -74.005974
  ),
  (
    'Beachfront Luxury Condo',
    '654 Ocean Drive, Coastal Area, NY 10002',
    980000.00,
    4,
    3.0,
    3200,
    'Condo',
    2021,
    2,
    'Premium beachfront condominium with direct ocean access. Features high-end finishes, private balcony with ocean views, and resort-style amenities including pool, gym, and concierge service.',
    ARRAY['Beach Access', 'Infinity Pool', 'State-of-the-Art Gym', '24/7 Concierge', 'Rooftop Deck', 'Valet Parking', 'Beach Club Access'],
    ARRAY['https://example.com/images/beach1.jpg', 'https://example.com/images/beach2.jpg'],
    40.689247,
    -74.044502
  ),
  (
    'Exclusive Penthouse Suite',
    '789 Skyline Tower, Financial District, NY 10004',
    1850000.00,
    3,
    3.5,
    3800,
    'Apartment',
    2023,
    2,
    'Exclusive penthouse with 360-degree city views. Ultra-modern design with premium appliances, private elevator access, and expansive terrace perfect for entertaining.',
    ARRAY['24/7 Concierge', 'Private Elevator', 'Rooftop Terrace', 'Valet Parking', 'Security System', 'Wine Storage', 'Home Automation'],
    ARRAY['https://example.com/images/penthouse1.jpg', 'https://example.com/images/penthouse2.jpg'],
    40.758896,
    -73.985130
  ),

  -- Mid-Range Tier ($400K - $800K)
  (
    'Spacious Family Townhouse',
    '321 Elm Street, Residential Zone, NY 10003',
    675000.00,
    5,
    4.0,
    3200,
    'Townhouse',
    2018,
    2,
    'Beautiful multi-level townhouse perfect for growing families. Features updated kitchen with granite counters, finished basement with home office, and private backyard with deck.',
    ARRAY['Private Garden', '2-Car Garage', 'Finished Basement', 'Deck', 'Storage Space', 'Home Office'],
    ARRAY['https://example.com/images/townhouse1.jpg', 'https://example.com/images/townhouse2.jpg'],
    40.728224,
    -73.994229
  ),
  (
    'Cozy Family Home',
    '456 Maple Avenue, Suburban Area, NY 10005',
    485000.00,
    4,
    2.5,
    2200,
    'House',
    2016,
    2,
    'Well-maintained family home in quiet, established neighborhood. Great schools nearby, large fenced yard, and recently updated HVAC system. Perfect for first-time buyers.',
    ARRAY['Fenced Garden', '2-Car Garage', 'Covered Patio', 'Storage Shed', 'Playground Area'],
    ARRAY['https://example.com/images/house1.jpg'],
    40.758896,
    -73.985130
  ),
  (
    'Modern Downtown Loft',
    '567 Industrial Way, Arts District, NY 10006',
    425000.00,
    2,
    2.0,
    1800,
    'Loft',
    2019,
    1,
    'Converted warehouse loft with high ceilings and exposed brick. Perfect for urban professionals and artists. Open floor plan with modern kitchen and industrial aesthetic.',
    ARRAY['High Ceilings', 'Exposed Brick', 'Open Layout', 'Parking Space', 'Art Studio Space'],
    ARRAY['https://example.com/images/loft1.jpg', 'https://example.com/images/loft2.jpg'],
    40.750504,
    -73.993439
  ),
  (
    'Eco-Friendly Modern Home',
    '333 Green Street, Eco District, NY 10007',
    625000.00,
    3,
    2.5,
    2400,
    'House',
    2020,
    2,
    'Energy-efficient home with solar panels, rainwater collection system, and sustainable materials. LEED certified with smart home features and low utility costs.',
    ARRAY['Solar Panels', 'Organic Garden', '2-Car Garage', 'Energy Efficient', 'Smart Home', 'Rainwater Collection'],
    ARRAY['https://example.com/images/eco1.jpg'],
    40.728224,
    -73.994229
  ),

  -- Affordable Tier ($200K - $400K)
  (
    'Charming Starter Home',
    '890 Pine Road, Family Neighborhood, NY 10008',
    325000.00,
    3,
    2.0,
    1650,
    'House',
    2010,
    1,
    'Affordable starter home with great potential. Move-in ready with recent updates to kitchen and bathrooms. Large backyard and quiet street location.',
    ARRAY['Garden', '1-Car Garage', 'Covered Patio', 'Storage'],
    ARRAY['https://example.com/images/starter1.jpg'],
    40.750504,
    -73.993439
  ),
  (
    'City Center Apartment',
    '234 Main Street, Downtown Core, NY 10009',
    295000.00,
    2,
    1.5,
    1200,
    'Apartment',
    2017,
    0,
    'Modern apartment in the heart of the city. Walkable to restaurants, shops, and public transportation. Perfect for young professionals or as rental investment.',
    ARRAY['Fitness Center', 'Concierge', 'Rooftop Lounge', 'Bike Storage', 'Package Room'],
    ARRAY['https://example.com/images/apt1.jpg'],
    40.712776,
    -74.005974
  ),
  (
    'Garden Duplex',
    '111 Cherry Lane, Quiet Suburb, NY 10010',
    395000.00,
    3,
    2.5,
    1950,
    'Duplex',
    2014,
    1,
    'Well-maintained duplex with private entrance and beautiful garden. Great investment property or perfect for extended family living. Recently renovated.',
    ARRAY['Private Garden', '1-Car Garage', 'Private Entrance', 'Storage Space', 'Deck'],
    ARRAY['https://example.com/images/duplex1.jpg'],
    40.728224,
    -73.994229
  ),
  (
    'Luxury Studio Apartment',
    '444 Urban Plaza, City Center, NY 10011',
    225000.00,
    1,
    1.0,
    850,
    'Apartment',
    2022,
    0,
    'Stylish studio apartment with premium finishes and modern design. Perfect for young professionals or as investment property. High-end appliances included.',
    ARRAY['Fitness Center', 'Concierge', 'Rooftop Deck', 'Bike Storage', 'Package Room', 'Co-Working Space'],
    ARRAY['https://example.com/images/studio1.jpg'],
    40.750504,
    -73.993439
  ),

  -- Unique/Specialty Properties
  (
    'Historic Victorian Home',
    '222 Heritage Boulevard, Historic District, NY 10012',
    750000.00,
    4,
    3.0,
    2800,
    'House',
    1895,
    2,
    'Beautifully restored Victorian home with original character and modern updates. Historic landmark with period details including stained glass, original hardwood, and wrap-around porch.',
    ARRAY['Historic Features', 'Garden', '2-Car Garage', 'Original Fireplace', 'Stained Glass Windows', 'Wrap-Around Porch'],
    ARRAY['https://example.com/images/victorian1.jpg', 'https://example.com/images/victorian2.jpg'],
    40.758896,
    -73.985130
  ),
  (
    'Ranch-Style Home',
    '555 Country Road, Rural Area, NY 10013',
    425000.00,
    3,
    2.0,
    2100,
    'House',
    2005,
    3,
    'Single-story ranch home on large lot. Perfect for those seeking single-level living with space for outdoor activities. Updated kitchen and spacious living areas.',
    ARRAY['Large Lot', '3-Car Garage', 'Workshop', 'Garden', 'Covered Patio', 'Storage Shed'],
    ARRAY['https://example.com/images/ranch1.jpg'],
    40.689247,
    -74.044502
  ),
  (
    'Waterfront Condo',
    '666 Harbor View, Marina District, NY 10014',
    875000.00,
    3,
    2.5,
    2600,
    'Condo',
    2019,
    1,
    'Beautiful waterfront condominium with marina access. Features updated kitchen, stunning water views from every room, and resort-style amenities.',
    ARRAY['Marina Access', 'Pool', 'Fitness Center', 'Concierge', 'Waterfront Views', 'Boat Slip Available'],
    ARRAY['https://example.com/images/waterfront1.jpg', 'https://example.com/images/waterfront2.jpg'],
    40.689247,
    -74.044502
  ),
  (
    'Contemporary Split-Level',
    '777 Hilltop Drive, Elevated Area, NY 10015',
    545000.00,
    4,
    3.0,
    2700,
    'House',
    2011,
    2,
    'Modern split-level home with unique architecture. Features open floor plan, multiple outdoor spaces, and updated throughout. Great for entertaining.',
    ARRAY['Garden', '2-Car Garage', 'Multi-Level Deck', 'Fireplace', 'Storage Space', 'Home Office'],
    ARRAY['https://example.com/images/split1.jpg'],
    40.758896,
    -73.985130
  ),
  (
    'Luxury High-Rise Apartment',
    '888 Tower Avenue, Business District, NY 10016',
    695000.00,
    2,
    2.0,
    1800,
    'Apartment',
    2020,
    1,
    'Sophisticated high-rise apartment with city views. Features premium finishes, modern appliances, and access to building amenities including pool and gym.',
    ARRAY['24/7 Concierge', 'Rooftop Pool', 'Fitness Center', 'Business Center', 'Valet Parking', 'Pet Spa'],
    ARRAY['https://example.com/images/highrise1.jpg'],
    40.750504,
    -73.993439
  );

-- Display summary of seeded data
SELECT 
  property_type,
  COUNT(*) as count,
  MIN(price) as min_price,
  MAX(price) as max_price,
  AVG(price)::DECIMAL(12,2) as avg_price,
  SUM(bedrooms) as total_bedrooms,
  SUM(area_sqft) as total_area
FROM properties
GROUP BY property_type
ORDER BY avg_price DESC;

-- Show total properties
SELECT COUNT(*) as total_properties_seeded FROM properties;

