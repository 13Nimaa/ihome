import axios from 'axios';

let mabarCache = null;

const ID_KEYS = ['mabaar_ID', 'mabar_id', 'OBJECTID'];

function normalizeId(id) {
  if (id === undefined || id === null) return '';
  // اگر عدد است یا فقط شامل ارقام است، صفرهای اول را حذف کن
  if (typeof id === 'number' || /^0*\d+$/.test(String(id))) {
    return String(Number(id));
  }
  // اگر رشته غیرعددی است، همان را برگردان
  return String(id).trim();
}

export async function getMabarByMabaarID(mabarIdOrIds) {
  try {
    // Normalize input: split by _ and remove leading zeros
    const inputIds = String(mabarIdOrIds)
      .split('_')
      .map(id => id.replace(/^0+/, ''))
      .filter(id => id.length > 0);
    
    // Create search URL with specific IDs
    const idsParam = inputIds.join(',');
    
    // Try different API endpoints with smart search first
    const endpoints = [
      `https://parcels.hominex.ir/mabar-simple/?ids=${idsParam}`,
      `http://localhost:8000/mabar-simple/?ids=${idsParam}`,
      `/mabar-simple/?ids=${idsParam}`
    ];
    
    let response = null;
    let data = null;
    
    for (const endpoint of endpoints) {
      try {
        response = await fetch(endpoint);
        
        if (response.ok) {
          data = await response.json();
          break;
        }
      } catch (error) {
        // Continue to next endpoint
      }
    }
    
    if (!data) {
      throw new Error('Failed to fetch mabar data from any endpoint');
    }
    
    // Handle the API response structure
    const mabars = data.results || data;
    
    if (!Array.isArray(mabars)) {
      throw new Error('Invalid response format: expected array of mabars');
    }
    
    // The API already filtered the mabars, but we can do additional client-side filtering if needed
    const filteredMabars = mabars.filter(mabar => {
      if (!mabar || !mabar.properties) return false;
      
      const properties = mabar.properties;
      
      // Check if any of the input IDs match any of the ID keys
      return inputIds.some(inputId => {
        return ID_KEYS.some(key => {
          const propertyId = properties[key];
          if (propertyId === undefined || propertyId === null) return false;
          
          const normalizedPropertyId = normalizeId(propertyId);
          const normalizedInputId = normalizeId(inputId);
          
          return normalizedPropertyId === normalizedInputId;
        });
      });
    });
    
    return filteredMabars;
    
  } catch (error) {
    console.error('Error in getMabarByMabaarID:', error);
    throw error;
  }
} 