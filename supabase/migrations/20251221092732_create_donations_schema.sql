/*
  # Create Donations Schema for Helping Hand Foundation

  1. New Tables
    - `causes`
      - `id` (uuid, primary key) - Unique identifier for each cause
      - `title` (text) - Name of the cause (e.g., "Clean Water Initiative")
      - `description` (text) - Detailed description of the cause
      - `icon` (text) - Icon identifier for the cause
      - `goal_amount` (numeric) - Fundraising goal amount
      - `current_amount` (numeric) - Current amount raised
      - `created_at` (timestamptz) - Timestamp of creation
    
    - `donations`
      - `id` (uuid, primary key) - Unique identifier for each donation
      - `donor_name` (text) - Name of the donor
      - `donor_email` (text) - Email of the donor
      - `amount` (numeric) - Donation amount
      - `cause_id` (uuid) - Reference to the cause being supported
      - `message` (text) - Optional message from donor
      - `is_anonymous` (boolean) - Whether donation is anonymous
      - `created_at` (timestamptz) - Timestamp of donation

  2. Security
    - Enable RLS on both tables
    - Allow public read access to causes (for displaying on website)
    - Allow public insert access to donations (for accepting donations)
    - Restrict updates and deletes to authenticated users only
*/

-- Create causes table
CREATE TABLE IF NOT EXISTS causes (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  description text NOT NULL,
  icon text NOT NULL,
  goal_amount numeric(10, 2) DEFAULT 0,
  current_amount numeric(10, 2) DEFAULT 0,
  created_at timestamptz DEFAULT now()
);

-- Create donations table
CREATE TABLE IF NOT EXISTS donations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  donor_name text NOT NULL,
  donor_email text NOT NULL,
  amount numeric(10, 2) NOT NULL,
  cause_id uuid REFERENCES causes(id),
  message text DEFAULT '',
  is_anonymous boolean DEFAULT false,
  created_at timestamptz DEFAULT now()
);

-- Enable RLS
ALTER TABLE causes ENABLE ROW LEVEL SECURITY;
ALTER TABLE donations ENABLE ROW LEVEL SECURITY;

-- Policies for causes table
CREATE POLICY "Anyone can view causes"
  ON causes FOR SELECT
  TO anon
  USING (true);

CREATE POLICY "Authenticated users can insert causes"
  ON causes FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Authenticated users can update causes"
  ON causes FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Authenticated users can delete causes"
  ON causes FOR DELETE
  TO authenticated
  USING (true);

-- Policies for donations table
CREATE POLICY "Anyone can insert donations"
  ON donations FOR INSERT
  TO anon
  WITH CHECK (true);

CREATE POLICY "Anyone can view non-anonymous donations"
  ON donations FOR SELECT
  TO anon
  USING (is_anonymous = false);

CREATE POLICY "Authenticated users can view all donations"
  ON donations FOR SELECT
  TO authenticated
  USING (true);

-- Insert initial causes
INSERT INTO causes (title, description, icon, goal_amount, current_amount) VALUES
  ('War Relief', 'Providing emergency aid, shelter, and medical care to victims of war and conflict zones around the world.', 'shield', 500000, 127500),
  ('Clean Water Access', 'Building wells and water purification systems to provide clean drinking water to communities in need.', 'droplet', 300000, 189000),
  ('Storm & Disaster Relief', 'Rapid response and recovery support for communities affected by hurricanes, floods, and natural disasters.', 'cloud-rain', 400000, 245000),
  ('Support the Less Privileged', 'Education, healthcare, and economic opportunities for underprivileged children and families.', 'heart', 350000, 168000);
