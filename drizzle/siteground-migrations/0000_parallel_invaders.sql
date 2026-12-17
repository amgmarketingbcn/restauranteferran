CREATE TABLE "reservation_requests" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"name" text NOT NULL,
	"email" text NOT NULL,
	"phone" text NOT NULL,
	"visit_date" date NOT NULL,
	"visit_time" text NOT NULL,
	"guests" integer NOT NULL,
	"allergies" text,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "reservation_requests_guests_check" CHECK ("reservation_requests"."guests" between 1 and 12),
	CONSTRAINT "reservation_requests_visit_time_check" CHECK ("reservation_requests"."visit_time" ~ '^([01]\d|2[0-3]):[0-5]\d$')
);
