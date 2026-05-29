'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';

export default function Header() {
    const { user, logout } = useAuth();
    const router = useRouter();

    const handleLogout = () => {
        logout();
        router.push('/login');
    };

    return (
        <nav className="navbar navbar-expand-lg navbar-dark bg-dark mb-4">
            <div className="container">
                <Link href="/" className="navbar-brand">📝 Blog Platforma</Link>
                <div className="navbar-nav ms-auto d-flex flex-row gap-3 align-items-center">
                    <Link href="/" className="nav-link text-white">Postovi</Link>
                    {user ? (
                        <>
                            <Link href="/posts/create" className="nav-link text-white">Novi post</Link>
                            <span className="text-white-50">{user.email}</span>
                            <button onClick={handleLogout} className="btn btn-outline-light btn-sm">
                                Odjava
                            </button>
                        </>
                    ) : (
                        <>
                            <Link href="/login" className="nav-link text-white">Prijava</Link>
                            <Link href="/register" className="btn btn-light btn-sm">Registracija</Link>
                        </>
                    )}
                </div>
            </div>
        </nav>
    );
}