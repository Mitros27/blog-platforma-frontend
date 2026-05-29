'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Header from '@/components/Header/Header';
import { postService } from '@/services/postService';
import { useAuth } from '@/contexts/AuthContext';

export default function EditPostPage() {
    const { id } = useParams();
    const router = useRouter();
    const { user, loading: authLoading } = useAuth();

    const [title, setTitle] = useState('');
    const [content, setContent] = useState('');
    const [tagsInput, setTagsInput] = useState('');
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState('');

    useEffect(() => {
        loadPost();
    }, [id]);

    const loadPost = async () => {
        try {
            const post = await postService.getById(id);
            setTitle(post.title);
            setContent(post.content);
            setTagsInput(post.tags?.join(', ') || '');
        } catch (err) {
            setError('Greška pri učitavanju');
        } finally {
            setLoading(false);
        }
    };

    if (!authLoading && !user) {
        router.push('/login');
        return null;
    }

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSaving(true);
        setError('');

        try {
            const tags = tagsInput
                .split(',')
                .map((t) => t.trim().toLowerCase())
                .filter((t) => t.length > 0);

            await postService.update(id, { title, content, tags });
            router.push(`/posts/${id}`);
        } catch (err) {
            setError(err.response?.data?.message || 'Greška pri izmeni');
        } finally {
            setSaving(false);
        }
    };

    if (loading) return <div><Header /><div className="container">Učitavanje...</div></div>;

    return (
        <div>
            <Header />
            <div className="container">
                <div className="row justify-content-center">
                    <div className="col-md-8">
                        <h2 className="mb-4">Izmena posta</h2>

                        {error && <div className="alert alert-danger">{error}</div>}

                        <form onSubmit={handleSubmit}>
                            <div className="mb-3">
                                <label className="form-label">Naslov</label>
                                <input
                                    type="text"
                                    className="form-control"
                                    value={title}
                                    onChange={(e) => setTitle(e.target.value)}
                                    required
                                />
                            </div>
                            <div className="mb-3">
                                <label className="form-label">Sadržaj</label>
                                <textarea
                                    className="form-control"
                                    rows="10"
                                    value={content}
                                    onChange={(e) => setContent(e.target.value)}
                                    required
                                />
                            </div>
                            <div className="mb-3">
                                <label className="form-label">Tagovi (odvojeni zarezom)</label>
                                <input
                                    type="text"
                                    className="form-control"
                                    value={tagsInput}
                                    onChange={(e) => setTagsInput(e.target.value)}
                                />
                            </div>
                            <button type="submit" className="btn btn-primary" disabled={saving}>
                                {saving ? 'Čuvanje...' : 'Sačuvaj izmene'}
                            </button>
                            <button
                                type="button"
                                onClick={() => router.push(`/posts/${id}`)}
                                className="btn btn-secondary ms-2"
                            >
                                Odustani
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
}