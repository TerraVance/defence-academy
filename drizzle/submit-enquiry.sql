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
