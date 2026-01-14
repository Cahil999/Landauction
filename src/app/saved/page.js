'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useSavedAssets } from '../../context/SavedAssetsContext';

function AssetCardImage({ src, alt }) {
    const [hasError, setHasError] = useState(false);

    if (!src || hasError) {
        return (
            <div style={{
                width: '100%',
                height: '100%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                backgroundColor: '#f1f5f9',
                color: '#94a3b8',
                fontSize: '0.875rem'
            }}>
                <span>ไม่มีรูปภาพ</span>
            </div>
        );
    }

    return (
        <img
            src={src}
            alt={alt}
            className="card-image"
            onError={() => setHasError(true)}
        />
    );
}

export default function SavedPage() {
    const { savedAssets, toggleSave } = useSavedAssets();

    return (
        <main>
            <header className="header">
                <div className="container header-content">
                    <div className="logo">Saved Assets</div>
                    <div className="header-links" style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
                        <Link href="/" className="nav-link" style={{ fontWeight: '500', color: '#64748b' }}>
                            &larr; Back to Search
                        </Link>
                    </div>
                </div>
            </header>

            <div className="container main-content" style={{ marginTop: '2rem' }}>
                <div style={{ marginBottom: '2rem' }}>
                    <h1 className="hero-title" style={{ fontSize: '2rem', textAlign: 'left' }}>My Saved Items</h1>
                    <p className="hero-subtitle" style={{ textAlign: 'left', maxWidth: '100%' }}>
                        {savedAssets.length} items saved
                    </p>
                </div>

                {savedAssets.length === 0 ? (
                    <div style={{ textAlign: 'center', padding: '4rem 0', color: 'var(--text-muted)' }}>
                        <p style={{ fontSize: '1.2rem', marginBottom: '1rem' }}>No saved items yet.</p>
                        <Link href="/" className="btn-primary" style={{ display: 'inline-block', textDecoration: 'none' }}>
                            Browse Assets
                        </Link>
                    </div>
                ) : (
                    <div className="assets-grid">
                        {savedAssets.map((asset, idx) => (
                            <Link
                                href={`/asset/view?province=${encodeURIComponent(asset.province || '')}&index=${asset.rowIndex}&type=${encodeURIComponent(asset.type)}&price=${encodeURIComponent(asset.price)}&lot=${encodeURIComponent(asset.lotNumber)}&details=${encodeURIComponent(asset.details)}`}
                                key={idx}
                                className="card-link"
                            >
                                <div className="card">
                                    <div className="card-image-placeholder">
                                        <AssetCardImage src={asset.imageUrl} alt="Asset" />
                                        <div className="card-badge">
                                            {asset.type}
                                        </div>
                                        <button
                                            onClick={(e) => {
                                                e.preventDefault();
                                                e.stopPropagation();
                                                toggleSave(asset);
                                            }}
                                            style={{
                                                position: 'absolute',
                                                top: '10px',
                                                right: '10px',
                                                zIndex: 10,
                                                background: 'white',
                                                border: 'none',
                                                borderRadius: '50%',
                                                width: '32px',
                                                height: '32px',
                                                display: 'flex',
                                                alignItems: 'center',
                                                justifyContent: 'center',
                                                cursor: 'pointer',
                                                boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
                                            }}
                                            title="Remove from Saved"
                                        >
                                            ♥
                                        </button>
                                    </div>
                                    <div className="card-body">
                                        <h3 className="card-title" title={asset.details}>{asset.details || 'Untitled Asset'}</h3>

                                        <div className="card-meta">
                                            <div className="meta-row">
                                                <span className="meta-icon">📍</span>
                                                <span>{asset.province} {asset.ampur ? `> ${asset.ampur}` : ''} {asset.tumbol ? `> ${asset.tumbol}` : ''}</span>
                                            </div>
                                            <div className="meta-row">
                                                <span className="meta-icon">📐</span>
                                                <span>{asset.rai} ไร่ {asset.ngan} งาน {asset.wah} ตร.ว.</span>
                                            </div>
                                            <div className="meta-row">
                                                <span className="meta-icon">🏷️</span>
                                                <span>Lot: {asset.lotNumber}</span>
                                            </div>
                                        </div>

                                        <div className="card-divider"></div>

                                        <div className="card-price-section">
                                            <span className="card-label">Appraisal Price</span>
                                            <div className="card-price">{asset.price} THB</div>
                                        </div>
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>
                )}
            </div>
        </main>
    );
}
