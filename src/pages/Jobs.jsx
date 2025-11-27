import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api';
import styles from '../components/css/Jobs.module.css';

export default function Jobs() {
    const [jobs, setJobs] = useState([]);
    const [meta, setMeta] = useState({});
    const [search, setSearch] = useState('');
    const [debouncedSearch, setDebouncedSearch] = useState('');
    const [page, setPage] = useState(1);
    const per_page = 10;

    const fetchJobs = async () => {
        try {
            const res = await api.get('/jobs', {
                params: { search: debouncedSearch, page, per_page }
            });
            setJobs(res.data.data || []);
            setMeta({
                current_page: res.data.current_page,
                last_page: res.data.last_page,
                prev_page_url: res.data.prev_page_url,
                next_page_url: res.data.next_page_url,
                total: res.data.total
            });
        } catch (error) {
            console.error('Error fetching jobs:', error);
        }
    };

    useEffect(() => {
        const timer = setTimeout(() => {
            setDebouncedSearch(search);
            setPage(1);
        }, 500);

        return () => clearTimeout(timer);
    }, [search]);

   
    useEffect(() => {
        fetchJobs();
    }, [page, debouncedSearch]);

    
    useEffect(() => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }, [page]);

    const onSearch = (e) => {
        e.preventDefault();
        setDebouncedSearch(search);
        setPage(1);
    };

    const handlePageChange = (newPage) => {
        setPage(newPage);
        // Smooth scroll to top
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    return (
        <div className={styles.page}>
            <h2>Jobs</h2>

            <form onSubmit={onSearch} className={styles.searchForm}>
                <input
                    placeholder="Search title/company/location"
                    value={search}
                    onChange={e => setSearch(e.target.value)}
                />
                <button type="submit">Search</button>
            </form>

            <div className={styles.jobsList}>
                {jobs.length === 0 ? (
                    <p>No jobs found</p>
                ) : (
                    jobs.map(job => (
                        <div key={job.id} className={styles.jobCard}>
                            <h3><Link to={`/jobs/${job.id}`}>{job.title}</Link></h3>
                            <div className={styles.meta}>
                                {job.company} — {job.location} — {job.job_type}
                            </div>
                            <p>
                                {job.description?.slice(0, 120)}
                                {job.description?.length > 120 ? '...' : ''}
                            </p>
                            {job.user && <small>Posted by: {job.user.name}</small>}
                        </div>
                    ))
                )}
            </div>

            {meta.last_page > 1 && (
                <div className={styles.pagination}>
                    <button
                        disabled={!meta.prev_page_url || page === 1}
                        onClick={() => handlePageChange(Math.max(1, page - 1))}
                    >
                        Prev
                    </button>

                    <span>
                        Page {meta.current_page || page} of {meta.last_page || 1}
                    </span>

                    <button
                        disabled={!meta.next_page_url || page >= meta.last_page}
                        onClick={() => handlePageChange(page + 1)}
                    >
                        Next
                    </button>
                </div>
            )}
        </div>
    );
}