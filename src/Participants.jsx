import { useParams, Link } from "react-router-dom";

function Participants() {
  const { eventId } = useParams();

  const storageKey = `participants_${eventId}`;
  const savedParticipants = JSON.parse(localStorage.getItem(storageKey) || "[]");

  const allParticipants = [ ...savedParticipants];

  return (
    <div style={{ backgroundColor: '#0f172a', color: '#f8fafc', minHeight: '100vh', width: '100%', padding: '40px', fontFamily: 'sans-serif', boxSizing: 'border-box' }}>
      <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
        
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
          <div>
            <h2 style={{ margin: '0 0 10px 0', fontSize: '28px' }}>Список учасників події</h2>
            <p style={{ color: '#94a3b8', margin: 0 }}>ID події: <span style={{ color: '#3b82f6', fontWeight: 'bold' }}>{eventId}</span></p>
          </div>
          
          <Link to="/" style={{ backgroundColor: '#1e293b', color: '#f8fafc', textDecoration: 'none', padding: '10px 20px', borderRadius: '8px', border: '1px solid #334155', fontSize: '14px' }}>
            ← На головну
          </Link>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '20px' }}>
          {allParticipants.map((p) => (
            <div key={p.id} style={{ backgroundColor: '#1e293b', padding: '20px', borderRadius: '12px', border: '1px solid #334155', boxShadow: '0 4px 6px rgba(0,0,0,0.2)' }}>
              <div style={{ width: '40px', height: '40px', borderRadius: '50%', backgroundColor: '#3b82f6', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '18px', fontWeight: 'bold', marginBottom: '15px' }}>
                {p.name.charAt(0).toUpperCase()}
              </div>
              <strong style={{ display: 'block', fontSize: '18px', marginBottom: '5px' }}>{p.name}</strong>
              <p style={{ margin: '0', fontSize: '14px', color: '#94a3b8' }}>{p.email}</p>
            </div>
          ))}
        </div>
        
      </div>
    </div>
  );
}

export default Participants;