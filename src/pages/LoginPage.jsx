import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../constexts/AuthContext'

const LoginPage = () => {

    const [form, setForm] = useState({ username: '', password: '' });
    const [errors, setErrors] = useState({});
    const { login, loading, error, isAuthenticated } = useAuth();

    const navigate = useNavigate();

    // Agar allaqachon login bo'lgan bo'lsa, bosh sahifaga yo'naltirish
    useEffect(() => {
        if (isAuthenticated) navigate('/', { replace: true });
    }, [isAuthenticated, navigate]);


    // Form validatsiya
    const validate = () => {
        const errs = {};
        if (!form.username.trim()) errs.username = 'Foydalanuvchi nomi kerak';
        if (form.password.length < 4) errs.password = "Parol kamida 4 ta belgi";
        return errs;
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setForm(prev => ({ ...prev, [name]: value }));
        if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const errs = validate();
        if (Object.keys(errs).length > 0) { setErrors(errs); return; }
        await login(form.username, form.password);
    };

    return (
        <div style={styles.wrapper}>
            <div style={styles.card}>
                <h2 style={styles.title}> ReactMart Kirish</h2>
                <p style={styles.hint}>
                    Test: username=<b>johnd</b>, password=<b>m38rmF$</b>
                </p>
                {error && <p style={styles.errorAlert}>{error}</p>}
                <form onSubmit={handleSubmit}>
                    <div style={styles.field}>
                        <label style={styles.label}>Foydalanuvchi nomi</label>
                        <input name='username' value={form.username}
                            onChange={handleChange} style={styles.input}
                            // ReactMart — 13 Kunlik React Kursining Yakuniy Loyihasi Sahifa 34
                            placeholder='johnd' />
                        {errors.username && <p style={styles.err}>{errors.username}</p>}
                    </div>
                    <div style={styles.field}>
                        <label style={styles.label}>Parol</label>
                        <input name='password' type='password' value={form.password}
                            onChange={handleChange} style={styles.input}
                            placeholder='m38rmF$' />
                        {errors.password && <p style={styles.err}>{errors.password}</p>}
                    </div>
                    <button type='submit' style={styles.btn} disabled={loading}>
                        {loading ? 'Kirish...' : 'Kirish'}
                    </button>
                </form>
            </div>
        </div>
    );
};
const styles = {
    wrapper: {
        display: 'flex', justifyContent: 'center', alignItems: 'center',
        minHeight: '80vh', padding: '20px'
    },
    card: {
        background: '#1E293B', borderRadius: '16px', padding: '36px',
        width: '100%', maxWidth: '400px', boxShadow: '0 20px 60px rgba(0,0,0,0.4)'
    },
    title: { color: '#F1F5F9', textAlign: 'center', marginBottom: '6px' },
    hint: { color: '#64748B', fontSize: '12px', textAlign: 'center', marginBottom: '20px' },
    field: { marginBottom: '16px' },
    label: { display: 'block', color: '#94A3B8', fontSize: '13px', marginBottom: '6px' },
    input: {
        width: '100%', padding: '11px 14px', background: '#0F172A',
        border: '1px solid #334155', borderRadius: '8px', color: '#F1F5F9',
        fontSize: '14px', boxSizing: 'border-box'
    },
    btn: {
        width: '100%', padding: '13px', background: '#6366F1', color: 'white',
        border: 'none', borderRadius: '10px', fontSize: '16px',
        fontWeight: 'bold', cursor: 'pointer', marginTop: '8px'
    },
    err: { color: '#EF4444', fontSize: '12px', marginTop: '4px' },
    errorAlert: {
        background: '#450A0A', color: '#FCA5A5', padding: '10px 14px',
        borderRadius: '8px', marginBottom: '14px', fontSize: '14px'
    },
};
export default LoginPage;
