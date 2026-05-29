'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Header from '@/components/Header/Header';
import { postService } from '@/services/postService';
import { commentService } from '@/services/commentService';
import { useAuth } from '@/contexts/AuthContext';

export default function PostDetailPage() {
    const { id } = useParams();
    const router = useRouter();
    const { user } = useAuth();

    const [post, setPost] = useState(null);
    const [comments, setComments] = useState([]);
    const [newComment, setNewComment] = useState('');
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        loadData();
    }, [id]);

    const loadData = async () => {
        try {
            const postData = await postService.getById(id);
            const commentsData = await commentService.getByPostId(id);
            setPost(postData);
            setComments(commentsData);
        } catch (err) {
            setError('Greška pri učitavanju posta');
        } finally {
            setLoading(false);
        }
    };

    const handleAddComment = async (e) => {
        e.preventDefault();
        if (!newComment.trim()) return;

        try {
            const created = await commentService.create(id, newComment);
            setComments([...comments, created]);
            setNewComment('');
        } catch (err) {
            alert('Greška pri dodavanju komentara');
        }
    };

    const handleDeletePost = async () => {
        if (!confirm('Da li si siguran da želiš da obrišeš post?')) return;

        try {
            await postService.delete(id);
            router.push('/');
        } catch (err) {
            alert('Greška pri brisanju');
        }
    };

    const handleDeleteComment = async (commentId) => {
        if (!confirm('Obrisati komentar?')) return;

        try {
            await commentService.delete(commentId);
            setComments(comments.filter((c) => c.id !== commentId));
        } catch (err) {
            alert('Greška pri brisanju komentara');
        }
    };

    if (loading) return <div><Header /><div className="container">Učitavanje...</div></div>;
    if (error) return <div><Header /><div className="container"><div className="alert alert-danger">{error}</div></div></div>;
    if (!post) return null;

    const isAuthor = user && user.email === post.authorName.split(' ').join('').toLowerCase();

    return (
        <div>
            <Header />
            <div className="container">
                <div className="card mb-4">
                    <div className="card-body">
                        <h1 className="card-title">{post.title}</h1>
                        <p className="text-muted">
                            Autor: <strong>{post.authorName}</strong> • {new Date(post.createdAt).toLocaleString('sr-RS')}
                        </p>
                        <div className="mb-3">
                            {post.tags?.map((tag) => (
                                <span key={tag} className="badge bg-secondary me-1">{tag}</span>
                            ))}
                        </div>
                        <p className="card-text" style={{ whiteSpace: 'pre-wrap' }}>{post.content}</p>

                        {user && (
                            <div className="mt-3">
                                <button
                                    onClick={() => router.push(`/posts/${id}/edit`)}
                                    className="btn btn-warning btn-sm me-2"
                                >
                                    ✏️ Izmeni
                                </button>
                                <button onClick={handleDeletePost} className="btn btn-danger btn-sm">
                                    🗑️ Obriši
                                </button>
                            </div>
                        )}
                    </div>
                </div>

                <h3>Komentari ({comments.length})</h3>

                {user ? (
                    <form onSubmit={handleAddComment} className="mb-4">
                        <textarea
                            className="form-control mb-2"
                            rows="3"
                            placeholder="Napiši komentar..."
                            value={newComment}
                            onChange={(e) => setNewComment(e.target.value)}
                            required
                        />
                        <button type="submit" className="btn btn-primary">Dodaj komentar</button>
                    </form>
                ) : (
                    <div className="alert alert-info">Prijavi se da bi mogao da komentarišeš.</div>
                )}

                {comments.map((c) => (
                    <div key={c.id} className="card mb-2">
                        <div className="card-body">
                            <p className="mb-1"><strong>{c.authorName}</strong></p>
                            <p className="mb-1">{c.content}</p>
                            {user && (
                                <button
                                    onClick={() => handleDeleteComment(c.id)}
                                    className="btn btn-sm btn-outline-danger"
                                >
                                    Obriši
                                </button>
                            )}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}