// src/components/Loader.jsx
const Loader = () => (
    <div style={{
        display: 'flex', justifyContent: 'center',
        alignItems: 'center', padding: '60px'
    }}>
        <div style={{
            width: '48px', height: '48px', borderRadius: '50%',
            border: '4px solid #334155',
            borderTop: '4px solid #6366F1',
            // ReactMart — 13 Kunlik React Kursining Yakuniy Loyihasi Sahifa 38
            animation: 'spin 0.8s linear infinite'
        }} />
        <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
);
export default Loader;
// 

