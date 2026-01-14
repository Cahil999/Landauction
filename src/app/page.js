'use client';

import { useState } from 'react';
import Link from 'next/link';
import dynamic from 'next/dynamic';

const MapComponent = dynamic(() => import('../components/MapComponent'), {
    loading: () => <div className="p-4 text-center bg-gray-100 rounded">Loading Map...</div>,
    ssr: false
});

import { useSavedAssets } from '../context/SavedAssetsContext';
import { ASSET_TYPES } from './constants/assetConstants';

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

export default function Home() {
    const [loading, setLoading] = useState(false);
    const [assets, setAssets] = useState([]);
    const [viewMode, setViewMode] = useState('list'); // 'list' or 'map'

    // Search Params
    const [province, setProvince] = useState('กรุงเทพมหานคร');
    const [ampur, setAmpur] = useState('');
    const [tumbol, setTumbol] = useState('');
    const [assetType, setAssetType] = useState('');
    const [priceMin, setPriceMin] = useState('');
    const [priceMax, setPriceMax] = useState('');

    // Pagination State
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 12;

    const { toggleSave, isSaved } = useSavedAssets();

    const handleSearch = async () => {
        setLoading(true);
        setAssets([]);
        setCurrentPage(1); // Reset to first page on new search
        try {
            const params = new URLSearchParams({
                province,
                ampur,
                tumbol,
                asset_type: assetType,
                price_begin: priceMin,
                price_end: priceMax
            });
            const res = await fetch(`/api/scrape?${params.toString()}`);
            if (!res.ok) throw new Error('Search failed');
            const data = await res.json();
            setAssets(data.assets || []);
        } catch (err) {
            console.error(err);
            alert('Failed to fetch assets');
        } finally {
            setLoading(false);
        }
    };

    // Calculate Pagination
    const indexOfLastItem = currentPage * itemsPerPage;
    const indexOfFirstItem = indexOfLastItem - itemsPerPage;
    const currentAssets = assets.slice(indexOfFirstItem, indexOfLastItem);
    const totalPages = Math.ceil(assets.length / itemsPerPage);

    const handlePageChange = (pageNumber) => {
        setCurrentPage(pageNumber);
        // Only scroll in list mode
        if (viewMode === 'list') {
            const grid = document.querySelector('.assets-grid');
            if (grid) {
                window.scrollTo({ top: grid.offsetTop - 100, behavior: 'smooth' });
            }
        }
    };

    return (
        <main>
            <header className="header">
                <div className="container header-content">
                    <div className="logo">LED Asset Auction</div>
                    <div className="header-links" style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
                        <Link href="/saved" className="nav-link" style={{ fontWeight: '500', color: '#0f766e' }}>
                            ♥ Saved Items
                        </Link>
                        <a href="https://asset.led.go.th/newbidreg/default.asp" target="_blank" className="link">
                            Original Site &rarr;
                        </a>
                    </div>
                </div>
            </header>

            <div className="hero-section">
                <div className="container">
                    <h1 className="hero-title">Find Your Next Investment</h1>
                    <p className="hero-subtitle">Search for land, property, and assets from the Legal Execution Department directly.</p>

                    <div className="search-container">
                        <div className="search-form">
                            <div className="form-group full-width">
                                <label className="label">Province</label>
                                <select
                                    value={province}
                                    onChange={(e) => setProvince(e.target.value)}
                                    className="select-input"
                                >
                                    <option value="กรุงเทพมหานคร">Bangkok (กรุงเทพมหานคร)</option>
                                    <option value="นนทบุรี">Nonthaburi (นนทบุรี)</option>
                                    <option value="ปทุมธานี">Pathum Thani (ปทุมธานี)</option>
                                    <option value="สมุทรปราการ">Samut Prakan (สมุทรปราการ)</option>
                                    <option value="ชลบุรี">Chon Buri (ชลบุรี)</option>
                                    <option value="เชียงใหม่">Chiang Mai (เชียงใหม่)</option>
                                    <option value="ภูเก็ต">Phuket (ภูเก็ต)</option>
                                </select>
                            </div>

                            <div className="form-group">
                                <label className="label">District (Amphoe)</label>
                                <input
                                    type="text"
                                    className="text-input"
                                    placeholder="e.g. Bang Yai"
                                    value={ampur}
                                    onChange={(e) => setAmpur(e.target.value)}
                                />
                            </div>

                            <div className="form-group">
                                <label className="label">Sub-district (Tambon)</label>
                                <input
                                    type="text"
                                    className="text-input"
                                    placeholder="e.g. Bang Len"
                                    value={tumbol}
                                    onChange={(e) => setTumbol(e.target.value)}
                                />
                            </div>

                            <div className="form-group full-width">
                                <label className="label">Asset Type</label>
                                <select
                                    value={assetType}
                                    onChange={(e) => setAssetType(e.target.value)}
                                    className="select-input"
                                >
                                    {ASSET_TYPES.map((type) => (
                                        <option key={type.value} value={type.value}>
                                            {type.label}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div className="form-group-row">
                                <div className="form-group half-width">
                                    <label className="label">Min Price (THB)</label>
                                    <input
                                        type="number"
                                        className="text-input"
                                        placeholder="Min"
                                        value={priceMin}
                                        onChange={(e) => setPriceMin(e.target.value)}
                                    />
                                </div>
                                <div className="form-group half-width">
                                    <label className="label">Max Price (THB)</label>
                                    <input
                                        type="number"
                                        className="text-input"
                                        placeholder="Max"
                                        value={priceMax}
                                        onChange={(e) => setPriceMax(e.target.value)}
                                    />
                                </div>
                            </div>

                            <button
                                onClick={handleSearch}
                                disabled={loading}
                                className="btn-primary"
                            >
                                {loading ? (
                                    <>
                                        <span className="animate-spin">↻</span> Scanning...
                                    </>
                                ) : (
                                    <>
                                        <span>🔍</span> Search Assets
                                    </>
                                )}
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            <div className="container main-content">
                {assets.length > 0 && (
                    <div className="view-toggle" style={{ display: 'flex', gap: '10px', marginBottom: '20px', justifyContent: 'flex-end' }}>
                        <button
                            onClick={() => setViewMode('list')}
                            className={`btn-toggle ${viewMode === 'list' ? 'active' : ''}`}
                            style={{
                                padding: '8px 16px',
                                borderRadius: '20px',
                                border: '1px solid #cbd5e1',
                                background: viewMode === 'list' ? '#0f766e' : 'white',
                                color: viewMode === 'list' ? 'white' : '#64748b',
                                cursor: 'pointer'
                            }}
                        >
                            List View
                        </button>
                        <button
                            onClick={() => setViewMode('map')}
                            className={`btn-toggle ${viewMode === 'map' ? 'active' : ''}`}
                            style={{
                                padding: '8px 16px',
                                borderRadius: '20px',
                                border: '1px solid #cbd5e1',
                                background: viewMode === 'map' ? '#0f766e' : 'white',
                                color: viewMode === 'map' ? 'white' : '#64748b',
                                cursor: 'pointer'
                            }}
                        >
                            Map View
                        </button>
                    </div>
                )}

                {currentAssets.length > 0 ? (
                    viewMode === 'map' ? (
                        <MapComponent
                            assets={assets}
                            searchParams={{ province, ampur, tumbol, assetType, priceMin, priceMax }}
                        />
                    ) : (
                        <>
                            <div className="assets-grid">
                                {currentAssets.map((asset, idx) => (
                                    <Link
                                        href={`/asset/view?province=${encodeURIComponent(province)}&index=${asset.rowIndex}&type=${encodeURIComponent(asset.type)}&price=${encodeURIComponent(asset.price)}&lot=${encodeURIComponent(asset.lotNumber)}&details=${encodeURIComponent(asset.details)}`}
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
                                                    title={isSaved(asset.uniqueKey || `${asset.lotNumber}-${asset.type}-${asset.price}`) ? "Remove from Saved" : "Save Item"}
                                                >
                                                    {isSaved(asset.uniqueKey || `${asset.lotNumber}-${asset.type}-${asset.price}`) ? '♥' : '♡'}
                                                </button>
                                            </div>
                                            <div className="card-body">
                                                <h3 className="card-title" title={asset.details}>{asset.details || 'Untitled Asset'}</h3>

                                                <div className="card-meta">
                                                    <div className="meta-row">
                                                        <span className="meta-icon">📍</span>
                                                        <span>{province} {ampur ? `> ${ampur}` : ''} {tumbol ? `> ${tumbol}` : ''}</span>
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

                            {totalPages > 1 && (
                                <div className="pagination-container">
                                    <button
                                        className="page-btn"
                                        onClick={() => handlePageChange(currentPage - 1)}
                                        disabled={currentPage === 1}
                                    >
                                        &lt;
                                    </button>

                                    {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => {
                                        if (
                                            page === 1 ||
                                            page === totalPages ||
                                            (page >= currentPage - 1 && page <= currentPage + 1)
                                        ) {
                                            return (
                                                <button
                                                    key={page}
                                                    className={`page-btn ${currentPage === page ? 'active' : ''}`}
                                                    onClick={() => handlePageChange(page)}
                                                >
                                                    {page}
                                                </button>
                                            );
                                        } else if (
                                            page === currentPage - 2 ||
                                            page === currentPage + 2
                                        ) {
                                            return <span key={page}>...</span>;
                                        }
                                        return null;
                                    })}

                                    <button
                                        className="page-btn"
                                        onClick={() => handlePageChange(currentPage + 1)}
                                        disabled={currentPage === totalPages}
                                    >
                                        &gt;
                                    </button>
                                </div>
                            )}
                        </>
                    )
                ) : (
                    !loading && (
                        <div style={{ textAlign: 'center', padding: '4rem 0', color: 'var(--text-muted)' }}>
                            <p>Enter search criteria to find available assets.</p>
                        </div>
                    )
                )}
            </div>
        </main>
    );
}
