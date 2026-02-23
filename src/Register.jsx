import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useParams, useNavigate, Link } from "react-router-dom";

const schema = z.object({
  fullName: z.string().min(3, "ПІБ має містити мінімум 3 символи"),
  email: z.string().email("Невірний формат Email"),
  birthDate: z.string().refine((dateString) => {
    if (!dateString) return false;
    const today = new Date();
    const birthDate = new Date(dateString);
    let age = today.getFullYear() - birthDate.getFullYear();
    const m = today.getMonth() - birthDate.getMonth();
    if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }
    return age >= 18;
  }, "Користувач має бути старше 18 років"),
  source: z.enum(["Social media", "Friends", "Found myself"], {
    errorMap: () => ({ message: "Оберіть джерело інформації" }),
  }),
});

function Register() {
  const { eventId } = useParams();
  const navigate = useNavigate();

  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: zodResolver(schema),
  });

    const onSubmit = async (data) => {
        const storageKey = `participants_${eventId}`;
        const existingParticipants = JSON.parse(localStorage.getItem(storageKey) || "[]");

        const newUser = {
        id: crypto.randomUUID(), 
        name: data.fullName,
        email: data.email
        };

        localStorage.setItem(storageKey, JSON.stringify([...existingParticipants, newUser]));

        alert("Реєстрація успішна! Дані збережено.");
        navigate(`/participants/${eventId}`);
    
  };

  return (
    <div style={{ backgroundColor: '#0f172a', color: '#f8fafc', minHeight: '100vh', width: '100%', display: 'flex', justifyContent: 'center', alignItems: 'center', padding: '20px', fontFamily: 'sans-serif', boxSizing: 'border-box' }}>
      
      <div style={{ backgroundColor: '#1e293b', padding: '40px', borderRadius: '16px', boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.5)', width: '100%', maxWidth: '500px' }}>
        
        <Link to="/" style={{ color: '#94a3b8', textDecoration: 'none', fontSize: '14px', display: 'inline-block', marginBottom: '20px' }}>
          ← Повернутися до списку подій
        </Link>

        <h2 style={{ margin: '0 0 5px 0', fontSize: '26px' }}>Реєстрація на подію</h2>
        <p style={{ color: '#94a3b8', marginBottom: '30px', fontSize: '14px' }}>
          ID події: <span style={{ color: '#3b82f6', fontWeight: 'bold' }}>{eventId}</span>
        </p>

        <form onSubmit={handleSubmit(onSubmit)} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div>
            <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', color: '#cbd5e1' }}>ПІБ (Full name)</label>
            <input type="text" {...register("fullName")} style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid #334155', backgroundColor: '#0f172a', color: '#f8fafc', outline: 'none', boxSizing: 'border-box' }} />
            {errors.fullName && <p style={{ color: "#ef4444", margin: '5px 0 0 0', fontSize: '13px' }}>{errors.fullName.message}</p>}
          </div>

          <div>
            <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', color: '#cbd5e1' }}>Email</label>
            <input type="email" {...register("email")} style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid #334155', backgroundColor: '#0f172a', color: '#f8fafc', outline: 'none', boxSizing: 'border-box' }} />
            {errors.email && <p style={{ color: "#ef4444", margin: '5px 0 0 0', fontSize: '13px' }}>{errors.email.message}</p>}
          </div>

          <div>
            <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', color: '#cbd5e1' }}>Дата народження</label>
            <input type="date" {...register("birthDate")} style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid #334155', backgroundColor: '#0f172a', color: '#f8fafc', outline: 'none', boxSizing: 'border-box', colorScheme: 'dark' }} />
            {errors.birthDate && <p style={{ color: "#ef4444", margin: '5px 0 0 0', fontSize: '13px' }}>{errors.birthDate.message}</p>}
          </div>

          <div>
            <p style={{ margin: '0 0 10px 0', fontSize: '14px', color: '#cbd5e1' }}>Звідки ви дізналися про подію?</p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}>
                <input type="radio" value="Social media" {...register("source")} /> Social media
              </label>
              <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}>
                <input type="radio" value="Friends" {...register("source")} /> Friends
              </label>
              <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}>
                <input type="radio" value="Found myself" {...register("source")} /> Found myself
              </label>
            </div>
            {errors.source && <p style={{ color: "#ef4444", margin: '5px 0 0 0', fontSize: '13px' }}>{errors.source.message}</p>}
          </div>

          <button type="submit" style={{ backgroundColor: '#3b82f6', color: '#fff', border: 'none', padding: '14px', borderRadius: '8px', cursor: 'pointer', fontSize: '16px', fontWeight: 'bold', marginTop: '10px', transition: 'background 0.2s' }}>
            Відправити заявку
          </button>
        </form>
      </div>
    </div>
  );
}

export default Register;