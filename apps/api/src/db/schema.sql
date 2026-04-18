-- Users table (synced from Clerk)
CREATE TABLE IF NOT EXISTS users (
  id VARCHAR(255) PRIMARY KEY,
  email VARCHAR(255) UNIQUE NOT NULL,
  name VARCHAR(255),
  trade VARCHAR(50) NOT NULL,
  service_radius_miles INT DEFAULT 25,
  rate_min INT,
  rate_max INT,
  license_number VARCHAR(255),
  verified_email VARCHAR(255),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Properties table
CREATE TABLE IF NOT EXISTS properties (
  id SERIAL PRIMARY KEY,
  user_id VARCHAR(255) REFERENCES users(id),
  address VARCHAR(255) NOT NULL,
  city VARCHAR(100),
  state VARCHAR(50),
  zip VARCHAR(10),
  latitude DECIMAL(10, 8),
  longitude DECIMAL(11, 8),
  homeowner_name VARCHAR(255),
  homeowner_email VARCHAR(255),
  homeowner_phone VARCHAR(20),
  street_view_image_url TEXT,
  satellite_image_url TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Leads table (properties with detected opportunities)
CREATE TABLE IF NOT EXISTS leads (
  id SERIAL PRIMARY KEY,
  property_id INT REFERENCES properties(id),
  user_id VARCHAR(255) REFERENCES users(id),
  trade VARCHAR(50),
  opportunity_detected BOOLEAN,
  confidence INT,
  reason TEXT,
  approach TEXT,
  status VARCHAR(50) DEFAULT 'pending',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Videos table (generated videos)
CREATE TABLE IF NOT EXISTS videos (
  id SERIAL PRIMARY KEY,
  lead_id INT REFERENCES leads(id),
  user_id VARCHAR(255) REFERENCES users(id),
  seedance_job_id VARCHAR(255),
  video_url TEXT,
  status VARCHAR(50) DEFAULT 'pending',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  completed_at TIMESTAMP
);

-- Pitches table (generated emails/pitches)
CREATE TABLE IF NOT EXISTS pitches (
  id SERIAL PRIMARY KEY,
  video_id INT REFERENCES videos(id),
  user_id VARCHAR(255) REFERENCES users(id),
  subject_line TEXT,
  email_body TEXT,
  quote_min INT,
  quote_max INT,
  timeline VARCHAR(100),
  call_to_action TEXT,
  status VARCHAR(50) DEFAULT 'draft',
  sent_at TIMESTAMP,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Email sends table
CREATE TABLE IF NOT EXISTS email_sends (
  id SERIAL PRIMARY KEY,
  pitch_id INT REFERENCES pitches(id),
  user_id VARCHAR(255) REFERENCES users(id),
  recipient_email VARCHAR(255),
  status VARCHAR(50) DEFAULT 'sent',
  opened_at TIMESTAMP,
  clicked_at TIMESTAMP,
  replied_at TIMESTAMP,
  sent_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create indexes
CREATE INDEX IF NOT EXISTS idx_properties_user_id ON properties(user_id);
CREATE INDEX IF NOT EXISTS idx_leads_user_id ON leads(user_id);
CREATE INDEX IF NOT EXISTS idx_leads_status ON leads(status);
CREATE INDEX IF NOT EXISTS idx_videos_user_id ON videos(user_id);
CREATE INDEX IF NOT EXISTS idx_videos_status ON videos(status);
CREATE INDEX IF NOT EXISTS idx_pitches_user_id ON pitches(user_id);
CREATE INDEX IF NOT EXISTS idx_email_sends_user_id ON email_sends(user_id);
