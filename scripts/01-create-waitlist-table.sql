-- Create waitlist table
CREATE TABLE IF NOT EXISTS waitlist (
  id SERIAL PRIMARY KEY,
  name_of_participant VARCHAR(255),
  company VARCHAR(255),
  position VARCHAR(255),
  email VARCHAR(255) UNIQUE NOT NULL,
  contact_number VARCHAR(255),
  t_shirt_size VARCHAR(255),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create index on email for faster lookups
CREATE INDEX IF NOT EXISTS idx_waitlist_email ON waitlist(email);
