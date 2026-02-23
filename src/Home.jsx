import { Link } from 'react-router-dom';
import { useState } from 'react';

const eventsList = [
  { id: 'perseids', title: 'Метеорний потік Персеїди', date: '2023-08-12', desc: 'Нічне спостереження за одним із найпотужніших метеорних потоків року. Беріть із собою каремати та чай.', org: 'Олексій, старший астроном' },
  { id: 'jupiter', title: 'Протистояння Юпітера', date: '2023-11-03', desc: 'Спостерігаємо за газовим гігантом та його супутниками через телескоп 200мм.', org: 'Планетарій "Зоряний"' },
  { id: 'stars-life', title: 'Лекція: Життя зірок', date: '2023-10-15', desc: 'Теоретична підготовка перед виїздом у поле. Розберемо еволюцію зірок від народження до наднових.', org: 'Д-р наук Іваненко' },
  { id: 'moon', title: 'Місяць: Детальний огляд', date: '2023-09-25', desc: 'Вивчаємо кратери та моря на поверхні нашого супутника. Найкраща видимість.', org: 'Клуб "Астро-Львів"' },
  { id: 'comet', title: 'Полювання на комету', date: '2023-09-10', desc: 'Спроба зафіксувати рідкісну комету, що пролітає повз Землю раз на 400 років.', org: 'Фото-астрономи' }
];

function Home() {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredEvents = eventsList.filter(e => 
    e.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div style={{ backgroundColor: '#0f172a', color: '#f8fafc', minHeight: '100vh', padding: '30px', fontFamily: 'sans-serif' }}>
      
      <header style={{ backgroundColor: '#1e293b', padding: '30px', borderRadius: '12px', textAlign: 'center', marginBottom: '40px', boxShadow: '0 4px 6px rgba(0,0,0,0.3)' }}>
        <h1 style={{ margin: '0 0 20px 0', fontSize: '28px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px' }}>
          🔭 Клуб любителів астрономії
        </h1>
        <input
          type="text"
          placeholder="Пошук події за назвою..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={{ padding: '12px 20px', borderRadius: '8px', border: '1px solid #334155', backgroundColor: '#0f172a', color: '#fff', width: '100%', maxWidth: '500px', outline: 'none' }}
        />
      </header>

      <h2 style={{ marginBottom: '25px', fontSize: '22px', fontWeight: 'bold' }}>Найближчі спостереження</h2>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '25px' }}>
        {filteredEvents.map(event => (
          <div key={event.id} style={{ backgroundColor: '#1e293b', borderRadius: '12px', padding: '25px', display: 'flex', flexDirection: 'column', boxShadow: '0 4px 6px rgba(0,0,0,0.2)' }}>
            <h3 style={{ margin: '0 0 10px 0', fontSize: '20px' }}>{event.title}</h3>
            <span style={{ color: '#94a3b8', fontSize: '14px', marginBottom: '20px' }}>{event.date}</span>
            <p style={{ color: '#cbd5e1', fontSize: '15px', lineHeight: '1.6', flexGrow: 1, margin: '0 0 25px 0' }}>{event.desc}</p>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid #334155', paddingTop: '20px' }}>
              <span style={{ color: '#94a3b8', fontSize: '13px' }}>Орг: {event.org}</span>
              
              <Link to={`/register/${event.id}`}>
                <button style={{ backgroundColor: '#334155', color: '#f8fafc', border: 'none', padding: '10px 16px', borderRadius: '8px', cursor: 'pointer', fontSize: '14px', transition: 'background 0.2s' }}>
                  ⭐ Реєстрація
                </button>
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Home;