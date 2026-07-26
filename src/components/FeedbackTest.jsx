import React from 'react';
import Comments from './Comments';

const FeedbackTest = () => {
    // Mock parcel data for testing
    const mockParcelData = {
        object_id: 12345,
        address: "تهران، خیابان ولیعصر، پلاک 123",
        neighborhood: "محله ولیعصر",
        landuse_type: {
            name: "مسکونی"
        },
        properties: {
            mahalle_id: "001",
            mabar_id: "002"
        }
    };

    return (
        <div style={{ padding: '20px', maxWidth: '1200px', margin: '0 auto' }}>
            <h1 style={{ textAlign: 'center', marginBottom: '30px' }}>
                تست فرم نظر و پیشنهاد
            </h1>
            <p style={{ textAlign: 'center', marginBottom: '20px', color: '#666' }}>
                این صفحه برای تست عملکرد فرم نظر و پیشنهاد طراحی شده است.
            </p>
            
            <Comments parcelData={mockParcelData} />
            
            <div style={{ marginTop: '40px', padding: '20px', backgroundColor: '#f5f5f5', borderRadius: '10px' }}>
                <h3>اطلاعات تست:</h3>
                <ul>
                    <li>قطعه شماره: {mockParcelData.object_id}</li>
                    <li>آدرس: {mockParcelData.address}</li>
                    <li>محله: {mockParcelData.neighborhood}</li>
                    <li>نوع کاربری: {mockParcelData.landuse_type.name}</li>
                </ul>
            </div>
        </div>
    );
};

export default FeedbackTest; 