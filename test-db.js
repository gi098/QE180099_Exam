const { createClient } = require('@supabase/supabase-js');

const supabase = createClient(
  'https://thdlfisgvvoqqhazrjyr.supabase.co',
  'sb_publishable_xSbo5eF0E32fdyALa4Xgfg_ZbD6x1j1'
);

async function test() {
  const { data, error } = await supabase.from('recipes').select('*').order('created_at', { ascending: false });
  console.log('Error:', error);
  console.log('Data count:', data ? data.length : 0);
}

test();
