// 🧪 فایل تست - برای بررسی مشکل
import React, { useRef } from 'react';

const TestComponent = () => {
  const parcelsCache = useRef(new Map());
  
  const testCache = () => {
    console.log("🔍 Testing parcelsCache...");
    console.log("Type:", typeof parcelsCache.current);
    console.log("Has 'has' method?", typeof parcelsCache.current?.has === 'function');
    console.log("Instance of Map?", parcelsCache.current instanceof Map);
    
    try {
      parcelsCache.current.set('test', 'value');
      console.log("✅ set() works!");
      
      const hasTest = parcelsCache.current.has('test');
      console.log("✅ has() works! Result:", hasTest);
      
      const getValue = parcelsCache.current.get('test');
      console.log("✅ get() works! Value:", getValue);
    } catch (error) {
      console.error("❌ Error:", error);
    }
  };
  
  return (
    <div style={{ padding: '20px' }}>
      <h1>🧪 Cache Test Component</h1>
      <button onClick={testCache}>Test Cache</button>
    </div>
  );
};

export default TestComponent;

