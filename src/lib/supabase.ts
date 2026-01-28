import { createClient } from '@supabase/supabase-js';


// Initialize database client
const supabaseUrl = 'https://tfihidvfmsxbmlnatldm.databasepad.com';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCIsImtpZCI6ImRhZGQ1ODI0LWNjOTAtNDA1Ny05NzllLTg1NWM5NmM0OWUyNCJ9.eyJwcm9qZWN0SWQiOiJ0ZmloaWR2Zm1zeGJtbG5hdGxkbSIsInJvbGUiOiJhbm9uIiwiaWF0IjoxNzY5NjAwMDg4LCJleHAiOjIwODQ5NjAwODgsImlzcyI6ImZhbW91cy5kYXRhYmFzZXBhZCIsImF1ZCI6ImZhbW91cy5jbGllbnRzIn0.MQTVDJCAg4hd7FqnSpj1alOZ8_Xn__x0Q6EgMMqmUCw';
const supabase = createClient(supabaseUrl, supabaseKey);


export { supabase };