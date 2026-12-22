import {CarModel} from '../data/cars';
import {supabase} from './supabase';

export type InquirySource = 'inquire_section' | 'shortlist_drawer';
export type PersistedInquiryTopic = 'Feedback' | 'Shortlist Inquiry';

export interface PersistedInquiry {
  id: string;
  reference_code: string;
  source: InquirySource;
  topic: PersistedInquiryTopic;
  full_name: string;
  email: string;
  subject_ref: string;
  vehicle_ids: string[];
  message: string;
  status: string;
  created_at: string;
}

export async function fetchShortlistIds(userId: string): Promise<string[]> {
  if (!supabase) return [];
  const {data, error} = await supabase
    .from('shortlist_items')
    .select('car_id')
    .eq('user_id', userId)
    .order('created_at', {ascending: false});

  if (error) {
    throw new Error(error.message);
  }

  return (data ?? []).map((row) => String(row.car_id));
}

export async function upsertShortlistCar(
  userId: string,
  car: CarModel,
): Promise<void> {
  if (!supabase) return;
  const {error} = await supabase.from('shortlist_items').upsert(
    {
      user_id: userId,
      car_id: car.id,
      brand: car.brand,
      model: car.model,
      year: car.year,
      paint_name: car.paintName,
      paint_hex: car.paintHex,
      price_usd: car.priceUsd,
      image: car.image,
    },
    {onConflict: 'user_id,car_id'},
  );

  if (error) {
    throw new Error(error.message);
  }
}

export async function deleteShortlistCar(
  userId: string,
  carId: string,
): Promise<void> {
  if (!supabase) return;
  const {error} = await supabase
    .from('shortlist_items')
    .delete()
    .eq('user_id', userId)
    .eq('car_id', carId);

  if (error) {
    throw new Error(error.message);
  }
}

export async function clearUserShortlist(userId: string): Promise<void> {
  if (!supabase) return;
  const {error} = await supabase
    .from('shortlist_items')
    .delete()
    .eq('user_id', userId);

  if (error) {
    throw new Error(error.message);
  }
}

export async function syncLocalShortlistToSupabase(
  userId: string,
  localCars: CarModel[],
): Promise<string[]> {
  if (!supabase) return localCars.map((c) => c.id);

  if (localCars.length > 0) {
    const rows = localCars.slice(0, 50).map((car) => ({
      user_id: userId,
      car_id: car.id,
      brand: car.brand,
      model: car.model,
      year: car.year,
      paint_name: car.paintName,
      paint_hex: car.paintHex,
      price_usd: car.priceUsd,
      image: car.image,
    }));

    const {error} = await supabase
      .from('shortlist_items')
      .upsert(rows, {onConflict: 'user_id,car_id'});

    if (error) {
      throw new Error(error.message);
    }
  }

  return fetchShortlistIds(userId);
}

export interface CreateInquiryInput {
  userId: string | null;
  source: InquirySource;
  topic: PersistedInquiryTopic;
  fullName: string;
  email: string;
  subjectRef?: string;
  vehicleIds?: string[];
  message: string;
}

export async function createInquiry(
  input: CreateInquiryInput,
): Promise<{referenceCode: string; persistedInSupabase: boolean}> {
  if (!supabase) {
    throw new Error(
      'Message was not sent to Supabase because VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY are not configured in the environment yet.',
    );
  }

  const referenceCode = `AV-${Math.floor(100000 + Math.random() * 900000)}`;

  const {data: sessionData} = await supabase.auth.getSession();
  const activeUserId = sessionData.session?.user?.id ?? input.userId ?? null;

  const payload = {
    reference_code: referenceCode,
    user_id: activeUserId,
    source: input.source,
    topic: input.topic,
    full_name: input.fullName.trim().slice(0, 120),
    email: input.email.trim().slice(0, 160),
    subject_ref: (input.subjectRef ?? '').trim().slice(0, 160),
    vehicle_ids: (input.vehicleIds ?? []).slice(0, 25),
    message: input.message.trim().slice(0, 2000),
    status: 'submitted',
  };

  const {error} = await supabase.from('inquiries').insert(payload);

  if (error) {
    throw new Error(error.message);
  }

  return {referenceCode, persistedInSupabase: true};
}

export async function fetchUserInquiries(
  userId: string,
): Promise<PersistedInquiry[]> {
  if (!supabase) return [];
  const {data, error} = await supabase
    .from('inquiries')
    .select(
      'id, reference_code, source, topic, full_name, email, subject_ref, vehicle_ids, message, status, created_at',
    )
    .eq('user_id', userId)
    .order('created_at', {ascending: false})
    .limit(20);

  if (error) {
    throw new Error(error.message);
  }

  return (data ?? []) as PersistedInquiry[];
}
