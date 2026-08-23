
var SUPABASE_URL = "https://tavodapsiqihoftirzdo.supabase.co";
var SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InRhdm9kYXBzaXFpaG9mdGlyemRvIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODY4OTQyNTcsImV4cCI6MjEwMjQ3MDI1N30.R58a7XA8j_J0jZ6j8WryFmxI-TIpJjkhM5O6EwZIEKQ";


var API_URL = SUPABASE_URL + "/rest/v1/rpc/get_dashboard_kpis";


function fetchDashboardKpis(reportDate) {
  return fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "apikey": SUPABASE_ANON_KEY,
      "Authorization": "Bearer " + SUPABASE_ANON_KEY
    },
    
    body: JSON.stringify({ report_date: reportDate })
  }).then(function (response) {
    if (!response.ok) {
      throw new Error("API call failed with status " + response.status);
    }
    return response.json();
  });
}
