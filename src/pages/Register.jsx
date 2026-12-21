import { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import styles from './Register.module.css';

export default function Register() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    rePassword: '',
    phone: '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const res = await axios.post('https://ecommerce.routemisr.com/api/v1/auth/signup', form);
      console.log(res.data);
      navigate('/login');
    } catch (err) {
      setError(err.response?.data?.message || 'Something went wrong');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className={styles.wrapper}>
      <h1 className={styles.title}>Create an account</h1>

      <form className={styles.form} onSubmit={handleSubmit}>
        <input className={styles.input} type="text" name="name" placeholder="Full name" value={form.name} onChange={handleChange} />
        <input className={styles.input} type="email" name="email" placeholder="Email" value={form.email} onChange={handleChange} />
        <input className={styles.input} type="password" name="password" placeholder="Password" value={form.password} onChange={handleChange} />
        <input className={styles.input} type="password" name="rePassword" placeholder="Confirm password" value={form.rePassword} onChange={handleChange} />
        <input className={styles.input} type="tel" name="phone" placeholder="Phone" value={form.phone} onChange={handleChange} />

        {error && <p className={styles.error}>{error}</p>}

        <button className={styles.button} type="submit" disabled={loading}>
          {loading ? 'Please wait...' : 'Register'}
        </button>
      </form>
    </div>
  );
}