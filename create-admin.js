const { createClient } = require('@supabase/supabase-js');

const supabase = createClient(
  'https://mxrytmbtmmmixyhrytqf.supabase.co',
  'sb_publishable_JK_fbJ4pX3OdvM3iVRsm7Q_9SfDKBj3'
);

async function createAdmin() {
  console.log('Creating admin user...');
  
  try {
    // Create auth user
    const { data: authData, error: authError } = await supabase.auth.signUp({
      email: 'heyayush2@gmail.com',
      password: 'ayu$h212004'
    });
    
    if (authError) {
      console.log('❌ Auth error:', authError.message);
      return;
    }
    
    if (authData.user) {
      console.log('✅ Admin user created!');
      console.log('📧 Email: heyayush2@gmail.com');
      console.log('🔑 Password: ayu$h212004');
      console.log('🆔 User ID:', authData.user.id);
      
      // Set role to admin in database
      const { error: profileError } = await supabase
        .from('users')
        .update({ role: 'admin' })
        .eq('id', authData.user.id);
        
      if (profileError) {
        console.log('❌ Error setting admin role:', profileError.message);
      } else {
        console.log('✅ Admin role set successfully!');
        console.log('');
        console.log('🎉 Admin account is ready!');
        console.log('Login with:');
        console.log('  Email: heyayush2@gmail.com');
        console.log('  Password: ayu$h212004');
      }
    }
  } catch (error) {
    console.error('Error:', error);
  }
}

createAdmin();
