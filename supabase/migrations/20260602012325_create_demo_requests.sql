/*
  # Create demo_requests table

  ## Purpose
  Stores demo request form submissions from the SurgicalFinder AI landing page.

  ## New Tables
  - `demo_requests`
    - `id` (uuid, primary key)
    - `first_name` (text) - Requester's first name
    - `last_name` (text) - Requester's last name
    - `email` (text) - Business email address
    - `phone` (text, optional) - Phone number
    - `organization` (text) - Hospital or healthcare organization name
    - `role` (text) - Job title / role
    - `facility_size` (text) - Size category of the facility
    - `message` (text, optional) - Additional notes or questions
    - `created_at` (timestamptz) - Submission timestamp

  ## Security
  - RLS enabled — table is locked by default
  - Public INSERT policy: anyone can submit a demo request (public-facing form)
  - Authenticated SELECT/UPDATE/DELETE: only authenticated users (admins) can read and manage requests
*/

CREATE TABLE IF NOT EXISTS demo_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  first_name text NOT NULL,
  last_name text NOT NULL,
  email text NOT NULL,
  phone text DEFAULT '',
  organization text NOT NULL,
  role text NOT NULL,
  facility_size text NOT NULL,
  message text DEFAULT '',
  created_at timestamptz DEFAULT now()
);

ALTER TABLE demo_requests ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can submit a demo request"
  ON demo_requests
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

CREATE POLICY "Authenticated users can view demo requests"
  ON demo_requests
  FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Authenticated users can update demo requests"
  ON demo_requests
  FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Authenticated users can delete demo requests"
  ON demo_requests
  FOR DELETE
  TO authenticated
  USING (true);
