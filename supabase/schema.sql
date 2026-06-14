-- Himawari Database Schema
-- Run in Supabase SQL Editor

-- Extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ============================================================
-- ENUMS
-- ============================================================

CREATE TYPE photo_category AS ENUM ('daily', 'date', 'food', 'travel', 'sunflower', 'screenshots');
CREATE TYPE garden_source_type AS ENUM ('diary', 'photo', 'message', 'mood');
CREATE TYPE little_one_gender AS ENUM ('boy', 'girl');
CREATE TYPE event_trigger_type AS ENUM ('age', 'trait', 'photo', 'diary', 'season', 'holiday');

-- ============================================================
-- PROFILES (extends auth.users)
-- ============================================================

CREATE TABLE public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT NOT NULL,
  display_name TEXT NOT NULL,
  avatar_url TEXT,
  couple_id UUID,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_profiles_couple_id ON public.profiles(couple_id);
CREATE INDEX idx_profiles_email ON public.profiles(email);

-- ============================================================
-- COUPLES
-- ============================================================

CREATE TABLE public.couples (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  invite_code TEXT NOT NULL UNIQUE,
  relationship_start_date DATE NOT NULL DEFAULT CURRENT_DATE,
  user1_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  user2_id UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  CONSTRAINT couples_max_two_users CHECK (user2_id IS NULL OR user2_id != user1_id)
);

ALTER TABLE public.profiles
  ADD CONSTRAINT fk_profiles_couple
  FOREIGN KEY (couple_id) REFERENCES public.couples(id) ON DELETE SET NULL;

CREATE INDEX idx_couples_user1 ON public.couples(user1_id);
CREATE INDEX idx_couples_user2 ON public.couples(user2_id);
CREATE INDEX idx_couples_invite_code ON public.couples(invite_code);

-- ============================================================
-- MOOD RECORDS
-- ============================================================

CREATE TABLE public.mood_records (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  couple_id UUID NOT NULL REFERENCES public.couples(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  mood TEXT NOT NULL,
  emoji TEXT NOT NULL DEFAULT '😊',
  record_date DATE NOT NULL DEFAULT CURRENT_DATE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (couple_id, user_id, record_date)
);

CREATE INDEX idx_mood_records_couple_date ON public.mood_records(couple_id, record_date DESC);

-- ============================================================
-- DIARIES
-- ============================================================

CREATE TABLE public.diaries (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  couple_id UUID NOT NULL REFERENCES public.couples(id) ON DELETE CASCADE,
  author_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  content TEXT NOT NULL DEFAULT '',
  tags TEXT[] NOT NULL DEFAULT '{}',
  diary_date DATE NOT NULL DEFAULT CURRENT_DATE,
  image_urls TEXT[] NOT NULL DEFAULT '{}',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_diaries_couple_date ON public.diaries(couple_id, diary_date DESC);
CREATE INDEX idx_diaries_author ON public.diaries(author_id);
CREATE INDEX idx_diaries_tags ON public.diaries USING GIN(tags);

-- ============================================================
-- PHOTOS
-- ============================================================

CREATE TABLE public.photos (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  couple_id UUID NOT NULL REFERENCES public.couples(id) ON DELETE CASCADE,
  uploader_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  storage_path TEXT NOT NULL,
  caption TEXT NOT NULL DEFAULT '',
  category photo_category NOT NULL DEFAULT 'daily',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_photos_couple_created ON public.photos(couple_id, created_at DESC);
CREATE INDEX idx_photos_category ON public.photos(couple_id, category);

-- ============================================================
-- MESSAGES
-- ============================================================

CREATE TABLE public.messages (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  couple_id UUID NOT NULL REFERENCES public.couples(id) ON DELETE CASCADE,
  sender_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  content TEXT NOT NULL,
  color TEXT DEFAULT '#FFF0B3',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_messages_couple_created ON public.messages(couple_id, created_at DESC);

-- ============================================================
-- ANNIVERSARIES
-- ============================================================

CREATE TABLE public.anniversaries (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  couple_id UUID NOT NULL REFERENCES public.couples(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  anniversary_date DATE NOT NULL,
  is_auto BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_anniversaries_couple ON public.anniversaries(couple_id, anniversary_date);

-- ============================================================
-- GARDEN STATS
-- ============================================================

CREATE TABLE public.garden_stats (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  couple_id UUID NOT NULL REFERENCES public.couples(id) ON DELETE CASCADE,
  source_type garden_source_type NOT NULL,
  source_id UUID NOT NULL,
  position_x REAL NOT NULL DEFAULT 50,
  position_y REAL NOT NULL DEFAULT 50,
  bloomed_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (couple_id, source_type, source_id)
);

CREATE INDEX idx_garden_stats_couple ON public.garden_stats(couple_id, bloomed_at DESC);

-- ============================================================
-- MEMORIES
-- ============================================================

CREATE TABLE public.memories (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  couple_id UUID NOT NULL REFERENCES public.couples(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  description TEXT,
  memory_date DATE NOT NULL,
  memory_type TEXT NOT NULL DEFAULT 'milestone',
  related_photo_ids UUID[] NOT NULL DEFAULT '{}',
  related_diary_ids UUID[] NOT NULL DEFAULT '{}',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_memories_couple_date ON public.memories(couple_id, memory_date DESC);

-- ============================================================
-- LITTLE ONE (reserved for future)
-- ============================================================

CREATE TABLE public.little_one (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  couple_id UUID NOT NULL UNIQUE REFERENCES public.couples(id) ON DELETE CASCADE,
  gender little_one_gender,
  birth_date DATE,
  unlock_date DATE NOT NULL DEFAULT '2026-10-23',
  age_progress REAL NOT NULL DEFAULT 0,
  happiness REAL NOT NULL DEFAULT 50,
  is_unlocked BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE public.little_one_traits (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  little_one_id UUID NOT NULL UNIQUE REFERENCES public.little_one(id) ON DELETE CASCADE,
  curiosity INT NOT NULL DEFAULT 50,
  kindness INT NOT NULL DEFAULT 50,
  creativity INT NOT NULL DEFAULT 50,
  courage INT NOT NULL DEFAULT 50,
  social INT NOT NULL DEFAULT 50
);

CREATE TABLE public.little_one_growth (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  little_one_id UUID NOT NULL REFERENCES public.little_one(id) ON DELETE CASCADE,
  age_progress REAL NOT NULL,
  happiness_snapshot REAL NOT NULL,
  recorded_date DATE NOT NULL DEFAULT CURRENT_DATE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_little_one_growth ON public.little_one_growth(little_one_id, recorded_date DESC);

CREATE TABLE public.little_one_events (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  little_one_id UUID NOT NULL REFERENCES public.little_one(id) ON DELETE CASCADE,
  narrative TEXT NOT NULL,
  trigger_type event_trigger_type NOT NULL DEFAULT 'age',
  context JSONB NOT NULL DEFAULT '{}',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_little_one_events ON public.little_one_events(little_one_id, created_at DESC);

-- ============================================================
-- HOLIDAY EVENTS
-- ============================================================

CREATE TABLE public.holiday_events (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  couple_id UUID NOT NULL REFERENCES public.couples(id) ON DELETE CASCADE,
  holiday_name TEXT NOT NULL,
  holiday_name_ko TEXT,
  holiday_date DATE NOT NULL,
  banner_shown BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_holiday_events_couple ON public.holiday_events(couple_id, holiday_date);

-- ============================================================
-- HELPER FUNCTIONS
-- ============================================================

CREATE OR REPLACE FUNCTION public.get_user_couple_id()
RETURNS UUID
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT couple_id FROM public.profiles WHERE id = auth.uid();
$$;

CREATE OR REPLACE FUNCTION public.handle_updated_at()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$;

CREATE TRIGGER profiles_updated_at
  BEFORE UPDATE ON public.profiles
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

CREATE TRIGGER diaries_updated_at
  BEFORE UPDATE ON public.diaries
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

-- Auto-create profile on signup
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  INSERT INTO public.profiles (id, email, display_name)
  VALUES (
    NEW.id,
    NEW.email,
    COALESCE(NEW.raw_user_meta_data->>'display_name', split_part(NEW.email, '@', 1))
  );
  RETURN NEW;
END;
$$;

CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- Generate invite code
CREATE OR REPLACE FUNCTION public.generate_invite_code()
RETURNS TEXT
LANGUAGE plpgsql
AS $$
DECLARE
  code TEXT;
  exists_already BOOLEAN;
BEGIN
  LOOP
    code := upper(substr(md5(random()::text), 1, 8));
    SELECT EXISTS(SELECT 1 FROM public.couples WHERE invite_code = code) INTO exists_already;
    EXIT WHEN NOT exists_already;
  END LOOP;
  RETURN code;
END;
$$;

-- ============================================================
-- ROW LEVEL SECURITY
-- ============================================================

ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.couples ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.mood_records ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.diaries ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.photos ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.anniversaries ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.garden_stats ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.memories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.little_one ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.little_one_traits ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.little_one_growth ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.little_one_events ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.holiday_events ENABLE ROW LEVEL SECURITY;

-- Profiles
CREATE POLICY "Users can view own profile"
  ON public.profiles FOR SELECT
  USING (id = auth.uid() OR couple_id = public.get_user_couple_id());

CREATE POLICY "Users can update own profile"
  ON public.profiles FOR UPDATE
  USING (id = auth.uid());

-- Couples
CREATE POLICY "Couple members can view their couple"
  ON public.couples FOR SELECT
  USING (id = public.get_user_couple_id() OR user1_id = auth.uid() OR user2_id = auth.uid());

CREATE POLICY "Users can create couple"
  ON public.couples FOR INSERT
  WITH CHECK (user1_id = auth.uid());

CREATE POLICY "User1 can update couple"
  ON public.couples FOR UPDATE
  USING (user1_id = auth.uid() OR user2_id = auth.uid());

-- Mood records
CREATE POLICY "Couple members manage moods"
  ON public.mood_records FOR ALL
  USING (couple_id = public.get_user_couple_id())
  WITH CHECK (couple_id = public.get_user_couple_id());

-- Diaries
CREATE POLICY "Couple members manage diaries"
  ON public.diaries FOR ALL
  USING (couple_id = public.get_user_couple_id())
  WITH CHECK (couple_id = public.get_user_couple_id());

-- Photos
CREATE POLICY "Couple members manage photos"
  ON public.photos FOR ALL
  USING (couple_id = public.get_user_couple_id())
  WITH CHECK (couple_id = public.get_user_couple_id());

-- Messages
CREATE POLICY "Couple members manage messages"
  ON public.messages FOR ALL
  USING (couple_id = public.get_user_couple_id())
  WITH CHECK (couple_id = public.get_user_couple_id());

-- Anniversaries
CREATE POLICY "Couple members manage anniversaries"
  ON public.anniversaries FOR ALL
  USING (couple_id = public.get_user_couple_id())
  WITH CHECK (couple_id = public.get_user_couple_id());

-- Garden stats
CREATE POLICY "Couple members view garden"
  ON public.garden_stats FOR ALL
  USING (couple_id = public.get_user_couple_id())
  WITH CHECK (couple_id = public.get_user_couple_id());

-- Memories
CREATE POLICY "Couple members manage memories"
  ON public.memories FOR ALL
  USING (couple_id = public.get_user_couple_id())
  WITH CHECK (couple_id = public.get_user_couple_id());

-- Little One tables (reserved)
CREATE POLICY "Couple members view little_one"
  ON public.little_one FOR SELECT
  USING (couple_id = public.get_user_couple_id());

CREATE POLICY "Couple members view little_one_traits"
  ON public.little_one_traits FOR SELECT
  USING (little_one_id IN (SELECT id FROM public.little_one WHERE couple_id = public.get_user_couple_id()));

CREATE POLICY "Couple members view little_one_growth"
  ON public.little_one_growth FOR SELECT
  USING (little_one_id IN (SELECT id FROM public.little_one WHERE couple_id = public.get_user_couple_id()));

CREATE POLICY "Couple members view little_one_events"
  ON public.little_one_events FOR SELECT
  USING (little_one_id IN (SELECT id FROM public.little_one WHERE couple_id = public.get_user_couple_id()));

-- Holiday events
CREATE POLICY "Couple members view holidays"
  ON public.holiday_events FOR ALL
  USING (couple_id = public.get_user_couple_id())
  WITH CHECK (couple_id = public.get_user_couple_id());

-- ============================================================
-- STORAGE BUCKETS (run separately in dashboard or via API)
-- ============================================================
-- INSERT INTO storage.buckets (id, name, public) VALUES ('photos', 'photos', false);
-- INSERT INTO storage.buckets (id, name, public) VALUES ('diary-images', 'diary-images', false);
