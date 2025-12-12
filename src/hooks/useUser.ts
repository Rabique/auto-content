import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import type { User, Subscription } from '@/types/user';
import { useAuth } from './useAuth';

export function useUser() {
  const { user: authUser } = useAuth();
  const [profile, setProfile] = useState<User | null>(null);
  const [subscription, setSubscription] = useState<Subscription | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!authUser) {
      setProfile(null);
      setSubscription(null);
      setLoading(false);
      return;
    }

    const fetchUserData = async () => {
      console.log('useUser: Starting to fetch user data for:', authUser.id);
      try {
        console.log('Fetching user data for:', authUser.id);

        // 프로필 정보 가져오기
        const { data: profileData, error: profileError } = await supabase
          .from('profiles')
          .select('*')
          .eq('id', authUser.id)
          .single();

        console.log('Profile fetch result:', { profileData, profileError });

        if (profileError) {
          if (profileError.code === 'PGRST116') {
            // 프로필이 없는 경우 자동으로 생성
            console.log('Profile not found, creating new profile...');
            const profileToInsert = {
              id: authUser.id,
              email: authUser.email,
              full_name: authUser.user_metadata?.full_name || null,
              plan: 'free'
            };
            console.log('Inserting profile:', profileToInsert);

            const { data: newProfile, error: createError } = await supabase
              .from('profiles')
              .insert(profileToInsert)
              .select()
              .single();

            console.log('Profile creation result:', { newProfile, createError });

            if (createError) {
              console.error('Error creating profile:', createError);
            } else {
              setProfile(newProfile);
            }
          } else {
            console.error('Error fetching profile:', profileError);
          }
        } else {
          console.log('Profile found:', profileData);
          setProfile(profileData);
        }

        // 구독 정보 가져오기
        const { data: subscriptionData, error: subscriptionError } = await supabase
          .from('subscriptions')
          .select('*')
          .eq('user_id', authUser.id)
          .single();

        console.log('Subscription fetch result:', { subscriptionData, subscriptionError });

        if (subscriptionError) {
          if (subscriptionError.code === 'PGRST116') {
            // 구독 정보가 없는 경우 자동으로 생성
            console.log('Subscription not found, creating new subscription...');
            const now = new Date();
            const periodEnd = new Date(now);
            periodEnd.setMonth(periodEnd.getMonth() + 1); // 1개월 구독

            const subscriptionToInsert = {
              user_id: authUser.id,
              plan_name: 'free',
              status: 'active',
              current_period_start: now.toISOString(),
              current_period_end: periodEnd.toISOString()
            };
            console.log('Inserting subscription:', subscriptionToInsert);

            const { data: newSubscription, error: createSubError } = await supabase
              .from('subscriptions')
              .insert(subscriptionToInsert)
              .select()
              .single();

            console.log('Subscription creation result:', { newSubscription, createSubError });

            if (createSubError) {
              console.error('Error creating subscription:', createSubError);
            } else {
              setSubscription(newSubscription);
            }
          } else {
            console.error('Error fetching subscription:', subscriptionError);
          }
        } else {
          console.log('Subscription found:', subscriptionData);
          setSubscription(subscriptionData);
        }
      } catch (error) {
        console.error('Error fetching user data:', error);
        } finally {
          setLoading(false);
          console.log('useUser: Finished fetching user data');
        }
      };

    fetchUserData();
  }, [authUser]);

  // 프로필과 구독을 강제로 생성하는 함수
  const ensureProfileAndSubscription = async () => {
    if (!authUser) return;

    console.log('Ensuring profile and subscription for user:', authUser.id);

    try {
      // 프로필 확인 및 생성
      const { data: existingProfile, error: profileError } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', authUser.id)
        .single();

      if (profileError && profileError.code === 'PGRST116') {
        console.log('Creating profile...');
        const { data: newProfile, error: createProfileError } = await supabase
          .from('profiles')
          .insert({
            id: authUser.id,
            email: authUser.email,
            full_name: authUser.user_metadata?.full_name || null,
            plan: 'free'
          })
          .select()
          .single();

        if (createProfileError) {
          console.error('Failed to create profile:', createProfileError);
        } else {
          console.log('Profile created successfully:', newProfile);
          setProfile(newProfile);
        }
      }

      // 구독 확인 및 생성
      const { data: existingSubscription, error: subscriptionError } = await supabase
        .from('subscriptions')
        .select('*')
        .eq('user_id', authUser.id)
        .single();

      if (subscriptionError && subscriptionError.code === 'PGRST116') {
        console.log('Creating subscription...');
        const now = new Date();
        const periodEnd = new Date(now);
        periodEnd.setMonth(periodEnd.getMonth() + 1);

        const { data: newSubscription, error: createSubscriptionError } = await supabase
          .from('subscriptions')
          .insert({
            user_id: authUser.id,
            plan_name: 'free',
            status: 'active',
            current_period_start: now.toISOString(),
            current_period_end: periodEnd.toISOString()
          })
          .select()
          .single();

        if (createSubscriptionError) {
          console.error('Failed to create subscription:', createSubscriptionError);
        } else {
          console.log('Subscription created successfully:', newSubscription);
          setSubscription(newSubscription);
        }
      }
    } catch (error) {
      console.error('Error ensuring profile and subscription:', error);
    }
  };

  const updateProfile = async (updates: Partial<User>) => {
    if (!authUser) return { error: 'Not authenticated' };

    const { data, error } = await supabase
      .from('profiles')
      .upsert({
        id: authUser.id,
        ...updates,
        updated_at: new Date().toISOString(),
      })
      .select()
      .single();

    if (!error && data) {
      setProfile(data);
    }

    return { data, error };
  };

  const createProfile = async (userData: Omit<User, 'id' | 'created_at' | 'updated_at'>) => {
    if (!authUser) return { error: 'Not authenticated' };

    const { data, error } = await supabase
      .from('profiles')
      .insert({
        id: authUser.id,
        ...userData,
      })
      .select()
      .single();

    if (!error && data) {
      setProfile(data);
    }

    return { data, error };
  };

  const upgradePlan = async (planName: 'free' | 'premium') => {
    if (!authUser) return { error: 'Not authenticated' };

    const now = new Date();
    const periodEnd = new Date(now);
    periodEnd.setMonth(periodEnd.getMonth() + 1); // 1개월 구독

    const { data, error } = await supabase
      .from('subscriptions')
      .upsert({
        user_id: authUser.id,
        plan_name: planName,
        status: 'active',
        current_period_start: now.toISOString(),
        current_period_end: periodEnd.toISOString(),
        updated_at: now.toISOString(),
      })
      .select()
      .single();

    if (!error && data) {
      setSubscription(data);
      // 프로필도 업데이트
      await updateProfile({ plan: planName });
    }

    return { data, error };
  };

  const isPremium = () => {
    return subscription?.plan_name === 'premium' && subscription?.status === 'active';
  };

  const getPlanLimits = () => {
    const isPremiumUser = isPremium();
    return {
      contentGenerationLimit: isPremiumUser ? -1 : 10, // -1 means unlimited
      historyLimit: isPremiumUser ? -1 : 10,
    };
  };

  return {
    profile,
    subscription,
    loading,
    updateProfile,
    createProfile,
    upgradePlan,
    isPremium,
    getPlanLimits,
    ensureProfileAndSubscription,
  };
}


