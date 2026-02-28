export default function App() {
  return (
    <div style={{ backgroundColor: '#0a0502', color: 'white', minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', fontFamily: 'sans-serif' }}>
      <h1 style={{ fontSize: '3rem', marginBottom: '1rem' }}>Eduarda Oficial 💋</h1>
      <p style={{ fontSize: '1.2rem', opacity: 0.7 }}>Página em Manutenção / Carregando...</p>
      <div style={{ marginTop: '2rem', padding: '1rem', backgroundColor: 'rgba(255,255,255,0.1)', borderRadius: '1rem' }}>
        <p>Se você está vendo esta mensagem, o React está funcionando.</p>
      </div>
      <button 
        onClick={() => window.location.reload()}
        style={{ marginTop: '2rem', padding: '10px 20px', backgroundColor: '#e11d48', border: 'none', borderRadius: '5px', color: 'white', cursor: 'pointer' }}
      >
        Recarregar Página
      </button>
    </div>
  );
}
