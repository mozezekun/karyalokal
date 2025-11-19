// Simple API health check for debugging
export async function testApiConnection() {
  try {
    console.log('🔍 Testing API connection...');
    const response = await fetch('/api/health');
    
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}: ${response.statusText}`);
    }
    
    const data = await response.json();
    console.log('✅ API connection successful:', data);
    return { success: true, data };
  } catch (error) {
    console.error('❌ API connection failed:', error);
    return { success: false, error: error.message };
  }
}

// Test settings endpoint
export async function testSettingsApi() {
  try {
    console.log('🔍 Testing settings API...');
    const response = await fetch('/api/settings');
    
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}: ${response.statusText}`);
    }
    
    const data = await response.json();
    console.log('✅ Settings API successful:', data);
    return { success: true, data };
  } catch (error) {
    console.error('❌ Settings API failed:', error);
    return { success: false, error: error.message };
  }
}
