'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Header from '@/components/Header/Header';
import { postService } from '@/services/postService';
import { useAuth } from '@/contexts/AuthContext';

export default function CreatePostPage() {
    const router = useRouter();
    const { user, loading: authLoading } = useAuth();

    const [title, setTitle] = useState('');
    const [content, setContent] = useState('');
    const [tagsInput, setTagsInput] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    if (!authLoading && !user) {
        router.push('/login');
        return null;
    }

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            const tags = tagsInput
                .split(',')
                .map((t) => t.trim().toLowerCase())
                .filter((t) => t.length > 0);

            const post = await postService.create({ title, content, tags });
            router.push(`/posts/${post.id}`);
        } catch (err) {
            setError(err.response?.data?.message || 'Greška pri kreiranju');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div>
            <Header />
            <div className="container">
                <div className="row justify-content-center">
                    <div className="col-md-8">
                        <h2 className="mb-4">Novi post</h2>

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
                                    placeholder="npr: tehnologija, java, programiranje"
                                    value={tagsInput}
                                    onChange={(e) => setTagsInput(e.target.value)}
                                />
                            </div>
                            <button type="submit" className="btn btn-primary" disabled={loading}>
                                {loading ? 'Objavljivanje...' : 'Objavi post'}
                            </button>
                            <button
                                type="button"
                                onClick={() => router.push('/')}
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