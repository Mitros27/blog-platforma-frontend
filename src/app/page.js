'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Header from '@/components/Header/Header';
import { postService } from '@/services/postService';

export default function HomePage() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    loadPosts();
  }, []);

  const loadPosts = async () => {
    try {
      const data = await postService.getAll();
      setPosts(data);
    } catch (err) {
      setError('Greška pri učitavanju postova');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <Header />
      <div className="container">
        <h1 className="mb-4">Najnoviji postovi</h1>

        {loading && <p>Učitavanje...</p>}
        {error && <div className="alert alert-danger">{error}</div>}

        {!loading && posts.length === 0 && (
          <div className="alert alert-info">Još nema postova.</div>
        )}

        <div className="row">
          {posts.map((post) => (
            <div key={post.id} className="col-md-6 mb-4">
              <div className="card h-100">
                <div className="card-body">
                  <h5 className="card-title">{post.title}</h5>
                  <p className="card-text text-muted small">
                    Autor: {post.authorName} • {new Date(post.createdAt).toLocaleDateString('sr-RS')}
                  </p>
                  <p className="card-text">
                    {post.content.length > 150
                      ? post.content.substring(0, 150) + '...'
                      : post.content}
                  </p>
                  <div className="mb-2">
                    {post.tags?.map((tag) => (
                      <span key={tag} className="badge bg-secondary me-1">{tag}</span>
                    ))}
                  </div>
                  <p className="card-text text-muted small">
                    💬 {post.commentsCount} komentara
                  </p>
                  <Link href={`/posts/${post.id}`} className="btn btn-primary btn-sm">
                    Pročitaj više
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}