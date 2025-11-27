import { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import api from '../api';
import styles from '../components/css/JobDetail.module.css';

export default function JobDetail() {
    const { id } = useParams();
    const [job, setJob] = useState(null);
    const navigate = useNavigate();
    const user = JSON.parse(localStorage.getItem('user') || 'null');

    useEffect(() => {
        api.get(`/jobs/${id}`).then(r => setJob(r.data));
    }, [id]);

    const del = async () => {
        if (!confirm('Delete job?')) return;
        try {
            await api.delete(`/jobs/${id}`);
            navigate('/');
        } catch (e) {
            alert('Cannot delete: ' + (e.response?.data?.message || e.message));
        }
    };

    if (!job) return <div>Loading...</div>;

    const canModify = user && (user.id === job.user_id || user.role === 'admin');

    return (
        <div className={styles.card}>
            <h2>{job.title}</h2>

            <div className={styles.meta}>
                {job.company} — {job.location} — {job.job_type}
            </div>

            <p>{job.description}</p>

            <div className={styles.salaryBox}>
                <strong>Salary:</strong> {job.salary || 'Not specified'}
            </div>

            <div className={styles.postedBy}>
                <small>Posted by: {job.user?.name || 'N/A'}</small>
            </div>

            {canModify && (
                <>
                    <Link to={`/jobs/${id}/edit`} className={styles.btn}>
                        Edit
                    </Link>

                    <button
                        onClick={del}
                        className={`${styles.btn} ${styles.danger}`}
                    >
                        Delete
                    </button>
                </>
            )}
        </div>
    );
}
