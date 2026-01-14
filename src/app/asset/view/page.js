'use client';

import { Suspense, useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';

function AssetDetailContent() {
    const searchParams = useSearchParams();
    const province = searchParams.get('province');
    const index = searchParams.get('index');

    // Quick Data from URL (Snapshot)
    const initType = searchParams.get('type') || 'Asset Details';
    const initPrice = searchParams.get('price') || '-';
    const initLot = searchParams.get('lot') || '-';
    const initDetails = searchParams.get('details') || '';

    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        if (!province || !index) return;

        const fetchDetails = async () => {
            try {
                // Collect search params for context
                const params = new URLSearchParams();
                params.set('province', province);
                params.set('index', index);

                // Add optional search context
                const searchAmpur = searchParams.get('search_ampur');
                const searchTumbol = searchParams.get('search_tumbol');
                const searchType = searchParams.get('search_type');
                const searchPriceMin = searchParams.get('search_price_min');
                const searchPriceMax = searchParams.get('search_price_max');
                const lot = searchParams.get('lot');

                if (searchAmpur) params.set('ampur', searchAmpur);
                if (searchTumbol) params.set('tumbol', searchTumbol);
                if (searchType) params.set('asset_type', searchType);
                if (searchPriceMin) params.set('price_begin', searchPriceMin);
                if (searchPriceMax) params.set('price_end', searchPriceMax);
                if (lot) params.set('lot_number', lot);

                const res = await fetch(`/api/scrape/detail?${params.toString()}`, { cache: 'no-store' });
                if (!res.ok) throw new Error('Failed to fetch details');
                const json = await res.json();
                setData(json.details);
            } catch (err) {
                console.error(err);
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchDetails();
    }, [province, index, searchParams]);

    return (
        <div className="detail-page fade-in">
            <div className="container">
                <div className="nav-header">
                    <Link href="/" className="back-btn">
                        <span className="arrow">←</span> Back to Search
                    </Link>
                </div>

                <div className="detail-layout">
                    {/* Left Column: Gallery & Details */}
                    <div className="main-content">
                        {/* Header Mobile/Desktop */}
                        <div className="detail-header">
                            <div className="header-badges">
                                <span className="badge-lot">Lot {initLot}</span>
                                {data?.status && <span className={`badge-status ${data.status === 'ขายได้' ? 'sold' : ''}`}>{data.status}</span>}
                            </div>
                            <h1 className="asset-title">{initType}</h1>
                            <p className="asset-location">
                                <span className="icon">📍</span> {initDetails || province}
                            </p>
                        </div>

                        {/* Gallery */}
                        <div className="gallery-container">
                            {loading ? (
                                <div className="skeleton-main aspect-video animate-pulse bg-slate-100 rounded-xl"></div>
                            ) : (data?.images?.length > 0) ? (
                                <div className="gallery-wrapper">
                                    <div className="gallery-main">
                                        <img src={data.images[0]} alt="Primary View" />
                                    </div>
                                    <div className="gallery-thumbs">
                                        {data.images.slice(1, 5).map((img, i) => (
                                            <div key={i} className="thumb-item">
                                                <img src={img} alt={`View ${i + 2}`} />
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            ) : (
                                <div className="no-image-state">
                                    <span>ไม่มีรูปภาพ</span>
                                </div>
                            )}
                        </div>

                        {/* Detailed Information Sections */}
                        <div className="details-accordion">
                            {/* Property Specs */}
                            <section className="detail-section">
                                <h2 className="section-title">Property Specifications</h2>
                                <div className="specs-grid">
                                    <div className="spec-item">
                                        <span className="label">Type</span>
                                        <span className="value">{data?.type || initType}</span>
                                    </div>
                                    <div className="spec-item">
                                        <span className="label">Total Area</span>
                                        <span className="value">
                                            {(data?.rai || data?.ngan || data?.wah)
                                                ? `${data.rai || 0} ไร่ ${data.ngan || 0} งาน ${data.wah || 0} ตร.วา`
                                                : (data?.area || '-')}
                                        </span>
                                    </div>
                                    <div className="spec-item">
                                        <span className="label">Deed Number</span>
                                        <span className="value">{data?.deedNo || '-'}</span>
                                    </div>
                                    <div className="spec-item">
                                        <span className="label">Address No.</span>
                                        <span className="value">{data?.locationNo || '-'}</span>
                                    </div>
                                    <div className="spec-item">
                                        <span className="label">Province</span>
                                        <span className="value">{province}</span>
                                    </div>
                                    <div className="spec-item">
                                        <span className="label">District</span>
                                        <span className="value">{data?.ampur || '-'}</span>
                                    </div>
                                    <div className="spec-item">
                                        <span className="label">Sub-district</span>
                                        <span className="value">{data?.tumbol || '-'}</span>
                                    </div>
                                </div>
                            </section>

                            {/* Auction Schedule */}
                            <section className="detail-section">
                                <h2 className="section-title">Auction Schedule</h2>
                                <div className="schedule-wrapper">
                                    {loading ? (
                                        <p className="text-muted">Loading schedule...</p>
                                    ) : (data?.schedule?.length > 0) ? (
                                        <table className="modern-table">
                                            <thead>
                                                <tr>
                                                    <th>Round</th>
                                                    <th>Date</th>
                                                    <th>Status</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {data.schedule.map((row, i) => (
                                                    <tr key={i}>
                                                        <td><span className="round-badge">{row.round}</span></td>
                                                        <td>{row.date}</td>
                                                        <td>
                                                            <span className={`status-pill ${row.status?.includes('งด') ? 'skipped' : row.status?.includes('ขาย') ? 'sold' : 'active'}`}>
                                                                {row.status}
                                                            </span>
                                                        </td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                    ) : (
                                        <div className="empty-schedule">No verification schedule found.</div>
                                    )}
                                </div>
                            </section>

                            {/* Legal Info */}
                            <section className="detail-section collapsed-look">
                                <h2 className="section-title">Legal Details</h2>
                                <div className="legal-grid">
                                    <div className="legal-row">
                                        <span>Case No.</span>
                                        <strong>{data?.caseNo || initLot.split('Case:')[1]?.replace(')', '') || '-'}</strong>
                                    </div>
                                    <div className="legal-row">
                                        <span>Court</span>
                                        <strong>{data?.court || '-'}</strong>
                                    </div>
                                    <div className="legal-row">
                                        <span>Plaintiff</span>
                                        <strong>{data?.plaintiff || '-'}</strong>
                                    </div>
                                    <div className="legal-row">
                                        <span>Defendant</span>
                                        <strong>{data?.defendant || '-'}</strong>
                                    </div>
                                    <div className="legal-row">
                                        <span>Owner</span>
                                        <strong>{data?.owner || '-'}</strong>
                                    </div>
                                    <div className="legal-row">
                                        <span>File Owner</span>
                                        <strong>{data?.fileOwner || '-'}</strong>
                                    </div>
                                </div>
                            </section>

                            {/* Terms & Conditions */}
                            {(data?.condition || data?.bidderCondition || data?.startingPriceDetail || data?.note) && (
                                <section className="detail-section">
                                    <h2 className="section-title">Terms & Conditions</h2>
                                    <div className="terms-content space-y-4">
                                        {data?.condition && (
                                            <div className="term-block">
                                                <h3 className="font-semibold mb-1">Sales Condition</h3>
                                                <p className="text-gray-700">{data.condition}</p>
                                            </div>
                                        )}
                                        {data?.bidderCondition && (
                                            <div className="term-block">
                                                <h3 className="font-semibold mb-1">Bidder Qualification</h3>
                                                <p className="whitespace-pre-line text-gray-700 text-sm leading-relaxed">
                                                    {data.bidderCondition.split(/(\d{1,3}(?:,\d{3})*(?:\.\d{2})?)/).map((part, i) =>
                                                        /^(\d{1,3}(?:,\d{3})*(?:\.\d{2})?)$/.test(part) && (part.includes(',') || part.includes('.')) ? (
                                                            <span key={i} style={{ color: '#dc2626', fontWeight: 'bold' }}>{part}</span>
                                                        ) : (
                                                            part
                                                        )
                                                    )}
                                                </p>
                                            </div>
                                        )}
                                        {data?.startingPriceDetail && (
                                            <div className="term-block">
                                                <h3 className="font-semibold mb-1">Starting Price</h3>
                                                <p className="whitespace-pre-line text-gray-700 text-sm leading-relaxed">{data.startingPriceDetail}</p>
                                            </div>
                                        )}
                                        {data?.note && (
                                            <div className="term-block">
                                                <h3 className="font-semibold mb-1">Note</h3>
                                                <p className="whitespace-pre-line text-gray-700 text-sm leading-relaxed">{data.note}</p>
                                            </div>
                                        )}
                                    </div>
                                </section>
                            )}
                        </div>
                    </div>

                    {/* Right Column: Sticky Sidebar */}
                    <aside className="sidebar">
                        <div className="price-card">
                            <div className="price-header">
                                <span className="label">Appraised Value</span>
                                <div className="price-amount">{initPrice} <span className="currency">THB</span></div>
                            </div>

                            <div className="deposit-info">
                                <span className="icon">💰</span>
                                <div>
                                    <span className="label">Deposit Required</span>
                                    <div className="value">{data?.deposit || '-'} THB</div>
                                </div>
                            </div>

                            <div className="action-area">
                                <button className="btn-contact-agent">Contact Led.go.th</button>
                                <p className="disclaimer">
                                    Data sourced from Legal Execution Department.
                                    Verify at <a href="https://asset.led.go.th" target="_blank" rel="noopener">official site</a>.
                                </p>
                            </div>
                        </div>

                        <div className="contact-card">
                            <h3 className="card-heading">Contact Information</h3>
                            <div className="contact-item">
                                <span className="label">Official Contact</span>
                                <p>{data?.contact || '-'}</p>
                            </div>
                            <div className="contact-item">
                                <span className="label">Sale Location</span>
                                <p>{data?.saleLocation || '-'}
                                </p>
                            </div>
                            <div className="contact-item">
                                <span className="label">Phone</span>
                                <p className="phone-number">{data?.phone || '-'}</p>
                            </div>
                        </div>
                    </aside>
                </div>
            </div>
        </div>
    );
}

export default function AssetDetail() {
    return (
        <Suspense fallback={<div>Loading...</div>}>
            <AssetDetailContent />
        </Suspense>
    );
}
