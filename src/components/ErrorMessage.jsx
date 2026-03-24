// src/components/ErrorMessage.jsx
const ErrorMessage = ({ message, onRetry }) => (
    <div style={{ textAlign: 'center', padding: '60px' }}>
        <p style={{ color: '#EF4444', fontSize: '18px', marginBottom: '16px' }}>
            {message}
        </p>
        {onRetry && (
            <button onClick={onRetry} style={{
                background: '#6366F1', color: 'white', border: 'none',
                borderRadius: '8px', padding: '10px 20px', cursor: 'pointer'
            }}>
                Qayta urinish
            </button>
        )}
    </div>
);
export default ErrorMessage;