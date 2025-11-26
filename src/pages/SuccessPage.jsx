import React from 'react';

const SuccessPage = () => {
  return (
    <div style={{
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      minHeight: '80vh', 
      textAlign: 'center',
      backgroundColor: '#f8f9fa' 
    }}>
      <h1 style={{
        fontSize: '4em', 
        color: '#000', 
        textShadow: '2px 2px 4px rgba(0,0,0,0.2)', 
        padding: '20px',
        border: '5px solid #0cf452ff',
        borderRadius: '15px'
      }}>
        🎉 أشطر مش مهندس ذاكر بقا باقي المحاضرة 🎉
      </h1>
    </div>
  );
};

export default SuccessPage;