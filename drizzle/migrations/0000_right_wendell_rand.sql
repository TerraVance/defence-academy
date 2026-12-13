CREATE TYPE "public"."enquiry_status" AS ENUM('new', 'contacted', 'closed');--> statement-breakpoint
CREATE TABLE "academy_profile" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"hero_title" text NOT NULL,
	"hero_subtitle" text NOT NULL,
	"about" text NOT NULL,
	"phone" text DEFAULT '' NOT NULL,
	"email" text DEFAULT '' NOT NULL,
	"city" text DEFAULT '' NOT NULL,
	"proof_facts" jsonb DEFAULT '[]'::jsonb NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "courses" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"name" text NOT NULL,
	"duration" text DEFAULT '' NOT NULL,
	"eligibility" text DEFAULT '' NOT NULL,
	"fee_text" text DEFAULT '' NOT NULL,
	"outline" text DEFAULT '' NOT NULL,
	"next_batch" text DEFAULT '' NOT NULL,
	"sort_order" integer DEFAULT 0 NOT NULL,
	"published" boolean DEFAULT false NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "enquiries" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"name" text NOT NULL,
	"phone" text NOT NULL,
	"email" text NOT NULL,
	"course_id" uuid,
	"course_label" text NOT NULL,
	"message" text DEFAULT '' NOT NULL,
	"consent_at" timestamp with time zone NOT NULL,
	"status" "enquiry_status" DEFAULT 'new' NOT NULL,
	"ip_hash" text DEFAULT '' NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "enquiry_rate_limits" (
	"bucket_key" text PRIMARY KEY NOT NULL,
	"window_start" timestamp with time zone NOT NULL,
	"count" integer DEFAULT 0 NOT NULL
);
--> statement-breakpoint
CREATE TABLE "faculty" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"name" text NOT NULL,
	"role" text NOT NULL,
	"credential" text NOT NULL,
	"sort_order" integer DEFAULT 0 NOT NULL
);
--> statement-breakpoint
CREATE TABLE "faqs" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"question" text NOT NULL,
	"answer" text DEFAULT '' NOT NULL,
	"sort_order" integer DEFAULT 0 NOT NULL
);
--> statement-breakpoint
CREATE TABLE "testimonials" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"student_name" text NOT NULL,
	"exam" text NOT NULL,
	"quote" text NOT NULL,
	"sort_order" integer DEFAULT 0 NOT NULL
);
--> statement-breakpoint
CREATE TABLE "account" (
	"id" text PRIMARY KEY NOT NULL,
	"account_id" text NOT NULL,
	"provider_id" text NOT NULL,
	"user_id" text NOT NULL,
	"access_token" text,
	"refresh_token" text,
	"id_token" text,
	"access_token_expires_at" timestamp,
	"refresh_token_expires_at" timestamp,
	"scope" text,
	"password" text,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_at" timestamp NOT NULL
);
--> statement-breakpoint
CREATE TABLE "session" (
	"id" text PRIMARY KEY NOT NULL,
	"expires_at" timestamp NOT NULL,
	"token" text NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_at" timestamp NOT NULL,
	"ip_address" text,
	"user_agent" text,
	"user_id" text NOT NULL,
	CONSTRAINT "session_token_unique" UNIQUE("token")
);
--> statement-breakpoint
CREATE TABLE "user" (
	"id" text PRIMARY KEY NOT NULL,
	"name" text NOT NULL,
	"email" text NOT NULL,
	"email_verified" boolean DEFAULT false NOT NULL,
	"image" text,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_at" timestamp DEFAULT now() NOT NULL,
	CONSTRAINT "user_email_unique" UNIQUE("email")
);
--> statement-breakpoint
CREATE TABLE "verification" (
	"id" text PRIMARY KEY NOT NULL,
	"identifier" text NOT NULL,
	"value" text NOT NULL,
	"expires_at" timestamp NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
ALTER TABLE "enquiries" ADD CONSTRAINT "enquiries_course_id_courses_id_fk" FOREIGN KEY ("course_id") REFERENCES "public"."courses"("id") ON DELETE restrict ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "account" ADD CONSTRAINT "account_user_id_user_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."user"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "session" ADD CONSTRAINT "session_user_id_user_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."user"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "courses_published_sort_idx" ON "courses" USING btree ("published","sort_order");--> statement-breakpoint
CREATE INDEX "enquiries_created_idx" ON "enquiries" USING btree ("created_at" desc);--> statement-breakpoint
CREATE INDEX "enquiries_status_created_idx" ON "enquiries" USING btree ("status","created_at" desc);--> statement-breakpoint
CREATE INDEX "account_userId_idx" ON "account" USING btree ("user_id");--> statement-breakpoint
CREATE INDEX "session_userId_idx" ON "session" USING btree ("user_id");--> statement-breakpoint
CREATE INDEX "verification_identifier_idx" ON "verification" USING btree ("identifier");
--> statement-breakpoint
CREATE OR REPLACE FUNCTION submit_enquiry(
  p_name text,
  p_phone text,
  p_email text,
  p_course_id uuid,
  p_message text,
  p_ip_hash text,
  p_phone_key text,
  p_ip_key text
) RETURNS TABLE (outcome text, enquiry_id uuid)
LANGUAGE plpgsql
AS $$
DECLARE
  v_count integer;
  v_window timestamptz;
  v_label text;
  v_published boolean;
  v_id uuid;
BEGIN
  INSERT INTO enquiry_rate_limits (bucket_key, window_start, count)
  VALUES (p_phone_key, now(), 0)
  ON CONFLICT (bucket_key) DO NOTHING;

  SELECT count, window_start INTO v_count, v_window
  FROM enquiry_rate_limits
  WHERE bucket_key = p_phone_key
  FOR UPDATE;

  IF v_window + interval '1 hour' <= now() THEN
    v_count := 0;
  END IF;

  IF v_count >= 3 THEN
    outcome := 'rate_limited';
    enquiry_id := NULL;
    RETURN NEXT;
    RETURN;
  END IF;

  IF p_ip_key IS NOT NULL AND length(p_ip_key) > 0 THEN
    INSERT INTO enquiry_rate_limits (bucket_key, window_start, count)
    VALUES (p_ip_key, now(), 0)
    ON CONFLICT (bucket_key) DO NOTHING;

    SELECT count, window_start INTO v_count, v_window
    FROM enquiry_rate_limits
    WHERE bucket_key = p_ip_key
    FOR UPDATE;

    IF v_window + interval '1 hour' <= now() THEN
      v_count := 0;
    END IF;

    IF v_count >= 10 THEN
      outcome := 'rate_limited';
      enquiry_id := NULL;
      RETURN NEXT;
      RETURN;
    END IF;
  END IF;

  IF p_course_id IS NOT NULL THEN
    SELECT name, published INTO v_label, v_published
    FROM courses
    WHERE id = p_course_id;

    IF NOT FOUND OR v_published IS NOT TRUE THEN
      outcome := 'invalid_course';
      enquiry_id := NULL;
      RETURN NEXT;
      RETURN;
    END IF;
  ELSE
    v_label := 'Not sure yet';
  END IF;

  UPDATE enquiry_rate_limits
  SET
    window_start = CASE WHEN window_start + interval '1 hour' <= now() THEN now() ELSE window_start END,
    count = CASE WHEN window_start + interval '1 hour' <= now() THEN 1 ELSE count + 1 END
  WHERE bucket_key = p_phone_key;

  IF p_ip_key IS NOT NULL AND length(p_ip_key) > 0 THEN
    UPDATE enquiry_rate_limits
    SET
      window_start = CASE WHEN window_start + interval '1 hour' <= now() THEN now() ELSE window_start END,
      count = CASE WHEN window_start + interval '1 hour' <= now() THEN 1 ELSE count + 1 END
    WHERE bucket_key = p_ip_key;
  END IF;

  INSERT INTO enquiries (name, phone, email, course_id, course_label, message, consent_at, status, ip_hash)
  VALUES (p_name, p_phone, p_email, p_course_id, v_label, coalesce(p_message, ''), now(), 'new'::enquiry_status, coalesce(p_ip_hash, ''))
  RETURNING id INTO v_id;

  outcome := 'ok';
  enquiry_id := v_id;
  RETURN NEXT;
END;
$$;
