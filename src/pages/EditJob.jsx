import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../api';
import styles from '../components/css/JobCreate.module.css';

export default function EditJob() {
    const { id } = useParams();
    const [form, setForm] = useState(null);
    const [err, setErr] = useState('');
    const navigate = useNavigate();

    useEffect(() => {
        api.get(`/jobs/${id}`)
            .then(r => setForm({
                title: r.data.title,
                company: r.data.company,
                location: r.data.location,
                description: r.data.description,
                salary: r.data.salary,
                job_type: r.data.job_type,
            }))
            .catch(() => { });
    }, [id]);

    if (!form) return <div>Loading...</div>;

    const submit = async e => {
        e.preventDefault();
        try {
            await api.put(`/jobs/${id}`, form);
            navigate(`/jobs/${id}`);
        } catch (e) {
            setErr(
                Object.values(e.response?.data?.errors || {})
                    .flat()
                    .join(' ') ||
                e.response?.data?.message ||
                'Error'
            );
        }
    };

    return (
        <div className={styles.card}>
            <h2>Edit Job</h2>

            {err && <div className={styles.error}>{err}</div>}

            <form onSubmit={submit}>
                <label>Title</label>
                <input
                    value={form.title}
                    onChange={e => setForm({ ...form, title: e.target.value })}
                />

                <label>Company</label>
                <input
                    value={form.company}
                    onChange={e => setForm({ ...form, company: e.target.value })}
                />

                <label>Location</label>
                <input
                    value={form.location}
                    onChange={e => setForm({ ...form, location: e.target.value })}
                />

                <label>Job Type</label>
                <select
                    value={form.job_type}
                    onChange={e => setForm({ ...form, job_type: e.target.value })}
                >
                    <option value="full-time">Full-time</option>
                    <option value="part-time">Part-time</option>
                    <option value="contract">Contract</option>
                </select>

                <label>Salary</label>
                <input
                    value={form.salary}
                    onChange={e => setForm({ ...form, salary: e.target.value })}
                />

                <label>Description</label>
                <textarea
                    value={form.description}
                    onChange={e => setForm({ ...form, description: e.target.value })}
                ></textarea>

                <button type="submit" className={styles.createbtn}>Update</button>
            </form>
        </div>
    );
}
