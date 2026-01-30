-- Add payment-related columns to bookings table
ALTER TABLE public.bookings
ADD COLUMN payment_status text DEFAULT 'pending',
ADD COLUMN payment_id text,
ADD COLUMN razorpay_order_id text,
ADD COLUMN amount numeric NOT NULL DEFAULT 0,
ADD COLUMN currency text DEFAULT 'INR';