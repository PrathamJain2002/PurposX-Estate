-- Clear existing sample data (optional - comment out if you want to keep existing data)
-- TRUNCATE TABLE properties RESTART IDENTITY CASCADE;

-- Insert comprehensive sample properties for comparison testing
INSERT INTO properties (title, address, price, bedrooms, bathrooms, area_sqft, property_type, year_built, parking_spots, description, amenities, images, location_lat, location_lng)
VALUES
  -- Luxury Properties
  ('Modern Luxury Villa', '123 Oak Street, Downtown District', 1250000, 5, 4.5, 4500, 'Villa', 2022, 3, 'Stunning modern villa with panoramic city views, premium finishes, and smart home technology throughout. Features an open-concept design with floor-to-ceiling windows.', ARRAY['Swimming Pool', 'Home Gym', 'Wine Cellar', 'Smart Home', 'Security System', 'Garden', 'Garage'], ARRAY['villa1.jpg', 'villa2.jpg'], 40.7128, -74.0060),
  
  ('Beachfront Luxury Condo', '654 Ocean Drive, Coastal Area', 980000, 4, 3.0, 3200, 'Condo', 2021, 2, 'Premium beachfront condominium with direct ocean access. Features high-end finishes, private balcony, and resort-style amenities.', ARRAY['Beach Access', 'Pool', 'Gym', 'Concierge', 'Rooftop Deck', 'Parking'], ARRAY['beach1.jpg', 'beach2.jpg'], 40.6892, -74.0445),
  
  ('Penthouse Suite', '789 Skyline Tower, Financial District', 1850000, 3, 3.5, 3800, 'Apartment', 2023, 2, 'Exclusive penthouse with 360-degree city views. Ultra-modern design with premium appliances and private terrace.', ARRAY['Concierge', 'Gym', 'Rooftop', 'Valet Parking', 'Security', 'Elevator'], ARRAY['penthouse1.jpg'], 40.7580, -73.9855),
  
  -- Mid-Range Properties
  ('Spacious Family Townhouse', '321 Elm Street, Residential Zone', 675000, 5, 4.0, 3200, 'Townhouse', 2018, 2, 'Beautiful multi-level townhouse perfect for families. Features updated kitchen, finished basement, and private backyard.', ARRAY['Garden', 'Garage', 'Basement', 'Deck', 'Storage'], ARRAY['townhouse1.jpg'], 40.7282, -73.9942),
  
  ('Cozy Family Home', '456 Maple Avenue, Suburban Area', 485000, 4, 2.5, 2200, 'House', 2016, 2, 'Well-maintained family home in quiet neighborhood. Great schools nearby, large yard, and updated HVAC system.', ARRAY['Garden', 'Garage', 'Patio', 'Storage Shed'], ARRAY['house1.jpg'], 40.7580, -73.9855),
  
  ('Modern Downtown Loft', '567 Industrial Way, Arts District', 425000, 2, 2.0, 1800, 'Loft', 2019, 1, 'Converted warehouse loft with high ceilings and exposed brick. Perfect for urban professionals and artists.', ARRAY['High Ceilings', 'Exposed Brick', 'Open Layout', 'Parking'], ARRAY['loft1.jpg'], 40.7505, -73.9934),
  
  -- Affordable Properties
  ('Charming Starter Home', '890 Pine Road, Family Neighborhood', 325000, 3, 2.0, 1650, 'House', 2010, 1, 'Affordable starter home with great potential. Move-in ready with recent updates to kitchen and bathrooms.', ARRAY['Garden', 'Garage', 'Patio'], ARRAY['starter1.jpg'], 40.7505, -73.9934),
  
  ('City Center Apartment', '234 Main Street, Downtown Core', 295000, 2, 1.5, 1200, 'Apartment', 2017, 0, 'Modern apartment in the heart of the city. Walkable to restaurants, shops, and public transportation.', ARRAY['Gym', 'Concierge', 'Rooftop', 'Bike Storage'], ARRAY['apt1.jpg'], 40.7128, -74.0060),
  
  ('Garden Duplex', '111 Cherry Lane, Quiet Suburb', 395000, 3, 2.5, 1950, 'Duplex', 2014, 1, 'Well-maintained duplex with private entrance and garden. Great investment property or family home.', ARRAY['Garden', 'Garage', 'Private Entrance', 'Storage'], ARRAY['duplex1.jpg'], 40.7282, -73.9942),
  
  -- Unique Properties
  ('Historic Victorian Home', '222 Heritage Boulevard, Historic District', 750000, 4, 3.0, 2800, 'House', 1895, 2, 'Beautifully restored Victorian home with original character and modern updates. Historic landmark with period details.', ARRAY['Garden', 'Garage', 'Original Features', 'Fireplace', 'Stained Glass'], ARRAY['victorian1.jpg'], 40.7580, -73.9855),
  
  ('Eco-Friendly Modern Home', '333 Green Street, Eco District', 625000, 3, 2.5, 2400, 'House', 2020, 2, 'Energy-efficient home with solar panels, rainwater collection, and sustainable materials. LEED certified.', ARRAY['Solar Panels', 'Garden', 'Garage', 'Energy Efficient', 'Smart Home'], ARRAY['eco1.jpg'], 40.7282, -73.9942),
  
  ('Luxury Studio Apartment', '444 Urban Plaza, City Center', 225000, 1, 1.0, 850, 'Apartment', 2022, 0, 'Stylish studio apartment with premium finishes. Perfect for young professionals or as investment property.', ARRAY['Gym', 'Concierge', 'Rooftop', 'Bike Storage', 'Package Room'], ARRAY['studio1.jpg'], 40.7505, -73.9934),
  
  -- Additional Variety
  ('Ranch-Style Home', '555 Country Road, Rural Area', 425000, 3, 2.0, 2100, 'House', 2005, 3, 'Single-story ranch home on large lot. Perfect for those seeking single-level living with space for outdoor activities.', ARRAY['Large Lot', 'Garage', 'Workshop', 'Garden', 'Patio'], ARRAY['ranch1.jpg'], 40.6892, -74.0445),
  
  ('Waterfront Condo', '666 Harbor View, Marina District', 875000, 3, 2.5, 2600, 'Condo', 2019, 1, 'Beautiful waterfront condominium with marina access. Features updated kitchen and stunning water views.', ARRAY['Marina Access', 'Pool', 'Gym', 'Concierge', 'Waterfront'], ARRAY['waterfront1.jpg'], 40.6892, -74.0445),
  
  ('Contemporary Split-Level', '777 Hilltop Drive, Elevated Area', 545000, 4, 3.0, 2700, 'House', 2011, 2, 'Modern split-level home with unique architecture. Features open floor plan and multiple outdoor spaces.', ARRAY['Garden', 'Garage', 'Deck', 'Fireplace', 'Storage'], ARRAY['split1.jpg'], 40.7580, -73.9855)
ON CONFLICT DO NOTHING;

-- Verify the insert
SELECT COUNT(*) as total_properties FROM properties;
