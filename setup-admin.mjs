import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  'https://mxrytmbtmmmixyhrytqf.supabase.co',
  'sb_publishable_JK_fbJ4pX3OdvM3iVRsm7Q_9SfDKBj3'
);

async function setupAdmin() {
  console.log('Setting up admin user...');
  
  try {
    // First try to sign in with the credentials
    const { data: signInData, error: signInError } = await supabase.auth.signInWithPassword({
      email: 'heyayush2@gmail.com',
      password: 'ayu$h212004'
    });
    
    if (signInData?.user) {
      console.log('✅ User found with email: heyayush2@gmail.com');
      console.log('🆔 User ID:', signInData.user.id);
      
      // Set role to admin
      const { error: updateError } = await supabase
        .from('users')
        .update({ role: 'admin' })
        .eq('id', signInData.user.id);
        
      if (updateError) {
        console.log('❌ Error setting admin role:', updateError.message);
      } else {
        console.log('✅ Admin role set successfully!');
        console.log('');
        console.log('🎉 Admin account is ready!');
        console.log('Login with:');
        console.log('  Email: heyayush2@gmail.com');
        console.log('  Password: ayu$h212004');
      }
    } else if (signInError?.message?.includes('Invalid login credentials')) {
      console.log('❌ Invalid credentials. User exists but password is wrong.');
      console.log('Please use a different password or check your credentials.');
    }
  } catch (error) {
    console.error('Error:', error.message);
  }
}

setupAdmin();
