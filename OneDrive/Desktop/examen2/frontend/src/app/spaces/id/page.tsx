'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { apiFetch } from '../../../utils/api';

export default function SpaceDetailPage() {
  const { id } = useParams();
  const [space, setSpace] = useState<any>(null);
  const [reviews, setReviews] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [formMessage, setFormMessage] = useState({ type: '', text: '' });

  useEffect(() => {
    if (!id) return;
    async function loadData() {
      try {
        setLoading(true);
        const spaceData = await apiFetch(`/spaces/${id}`);
        setSpace(spaceData);
        const reviewsData = await apiFetch(`/reviews/space/${id}`);
        setReviews(reviewsData);
      } catch (err: any) {
        setError(err.message || 'Error al cargar los datos del espacio.');
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, [id]);

  const handleSubmitReview = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setFormMessage({ type: '', text: '' });

    try {
      const token = localStorage.getItem('token'); 
      if (!token) {
        throw new Error('Debes iniciar sesión para dejar una reseña.');
      }

      await apiFetch('/reviews', {
        method: 'POST',
        headers: { 'Authorization': `Bearer ${token}` },
        body: JSON.stringify({ spaceId: Number(id), rating: Number(rating), comment })
      });

      setFormMessage({ type: 'success', text: '¡Reseña publicada con éxito!' });
      setComment('');
      
      const updatedReviews = await apiFetch(`/reviews/space/${id}`);
      setReviews(updatedReviews);
    } catch (err: any) {
      setFormMessage({ type: 'error', text: err.message || 'No se pudo guardar la reseña.' });
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', padding: '100px 0' }}>
        <div style={{ border: '4px solid rgba(255,255,255,0.1)', borderLeftColor: '#10b981', borderRadius: '50%', width: '40px', height: '40px', animation: 'spin 1s linear infinite' }}></div>
        <style jsx global>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
      </div>
    );
  }

  if (error || !space) {
    return (
      <div style={{ backgroundColor: '#7f1d1d', color: '#fca5a5', padding: '24px', borderRadius: '16px', maxWidth: '400px', margin: '80px auto', textAlign: 'center' }}>
        ⚠️ {error || 'Espacio no encontrado.'}
      </div>
    );
  }

  return (
    <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '40px 24px', display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '40px', boxSizing: 'border-box' }}>
      
      {/* Detalle Central */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
        <div style={{ width: '100%', height: '350px', backgroundColor: '#142325', borderRadius: '24px', overflow: 'hidden', border: '1px solid #1e3336' }}>
          <img src={space.imageUrl || "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80"} alt={space.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        </div>

        <div>
          <span style={{ backgroundColor: '#1b2f32', color: '#34d399', fontSize: '11px', fontWeight: 'bold', padding: '4px 10px', borderRadius: '6px', uppercase: 'true' }}>{space.type}</span>
          <h1 style={{ fontSize: '32px', fontWeight: '800', margin: '12px 0 4px 0', color: '#ffffff' }}>{space.name}</h1>
          <p style={{ color: '#9ca3af', margin: '0 0 4px 0', fontSize: '14px' }}>📍 Piso {space.floor} • Ala {space.wing} • {space.location}</p>
          <p style={{ color: '#6b7280', margin: 0, fontSize: '13px' }}>👥 Capacidad máxima: {space.capacity} personas</p>
        </div>

        <div style={{ borderTop: '1px solid #1e3336', paddingTop: '20px' }}>
          <h2 style={{ fontSize: '18px', fontWeight: 'bold', margin: '0 0 8px 0' }}>Sobre este espacio</h2>
          <p style={{ color: '#9ca3af', fontSize: '14px', lineHeight: '1.6', margin: 0 }}>{space.description || "Infraestructura óptima diseñada para potenciar la concentración y el desarrollo académico dentro del campus."}</p>
        </div>

        {/* Historial de Reseñas */}
        <div style={{ borderTop: '1px solid #1e3336', paddingTop: '20px' }}>
          <h2 style={{ fontSize: '18px', fontWeight: 'bold', marginBottom: '16px' }}>Opiniones de la comunidad ({reviews.length})</h2>
          {reviews.length === 0 ? (
            <p style={{ color: '#6b7280', fontSize: '14px' }}>Nadie ha calificado este espacio aún.</p>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {reviews.map((rev: any) => (
                <div key={rev.id} className="tarjeta-nido" style={{ padding: '16px', boxSizing: 'border-box' }}>
                  <div style={{ display: 'flex', justifyContent: 'between', alignItems: 'center' }}>
                    <span style={{ fontSize: '14px', fontWeight: '600' }}>{rev.user?.name || 'Estudiante'}</span>
                    <span style={{ color: '#f59e0b', fontSize: '12px' }}>{'⭐'.repeat(rev.rating)}</span>
                  </div>
                  <p style={{ color: '#d1d5db', fontSize: '13px', margin: '8px 0 0 0' }}>{rev.comment}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Barra Lateral Formulario */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
        <div className="tarjeta-nido" style={{ padding: '24px', boxSizing: 'border-box' }}>
          <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'between', marginBottom: '16px' }}>
            <span style={{ fontSize: '28px', fontWeight: '900', color: '#34d399' }}>L {space.pricePerHour}</span>
            <span style={{ color: '#9ca3af', fontSize: '13px' }}>/ hora</span>
          </div>
          <button className="btn-verde-nido" style={{ width: '100%', padding: '12px', border: 'none', borderRadius: '12px', fontSize: '14px', cursor: 'pointer' }}>Reservar Espacio</button>
        </div>

        <div className="tarjeta-nido" style={{ padding: '24px', boxSizing: 'border-box' }}>
          <h3 style={{ margin: '0 0 16px 0', fontSize: '16px', fontWeight: 'bold' }}>Calificar espacio</h3>
          <form onSubmit={handleSubmitReview} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <div>
              <label style={{ display: 'block', fontSize: '12px', color: '#9ca3af', marginBottom: '4px' }}>Estrellas</label>
              <select value={rating} onChange={(e) => setRating(Number(e.target.value))} className="input-nido" style={{ width: '100%', padding: '10px', boxSizing: 'border-box', fontSize: '13px' }}>
                <option value="5">⭐⭐⭐⭐⭐</option>
                <option value="4">⭐⭐⭐⭐</option>
                <option value="3">⭐⭐⭐</option>
                <option value="2">⭐⭐</option>
                <option value="1">⭐</option>
              </select>
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '12px', color: '#9ca3af', marginBottom: '4px' }}>Comentario</label>
              <textarea value={comment} onChange={(e) => setComment(e.target.value)} placeholder="Escribe tu reseña..." rows={3} className="input-nido" style={{ width: '100%', padding: '10px', boxSizing: 'border-box', fontSize: '13px', resize: 'none' }} />
            </div>
            {formMessage.text && <div style={{ fontSize: '11px', color: formMessage.type === 'success' ? '#34d399' : '#fca5a5', textAlign: 'center' }}>{formMessage.text}</div>}
            <button type="submit" disabled={submitting} style={{ width: '100%', padding: '10px', backgroundColor: '#ffffff', color: '#0b1315', border: 'none', borderRadius: '10px', fontSize: '13px', fontWeight: '600', cursor: 'pointer' }}>
              {submitting ? 'Enviando...' : 'Enviar'}
            </button>
          </form>
        </div>
      </div>

    </div>
  );
}