import React from 'react';

const dataModul = [
  {
    id: 1,
    title: "Modul 1: Pendaftaran & Registrasi",
    desc: "Panduan alur pasien masuk, registrasi Rawat Jalan/Rawat Inap, serta verifikasi data pasien dan asuransi.",
    fileName: "Modul Pendaftaran.pdf",
    category: "ADMINISTRASI",
    color: "#0284c7",
    status: "SELESAI",
    persen: 100
  },
  {
    id: 2,
    title: "Modul 2: Manual Book SIMRS Utama",
    desc: "Panduan komprehensif operasional seluruh unit kerja. Mencakup manajemen database, hak akses, dan integrasi antar departemen.",
    fileName: "Manual Book SIMRS RSIA PERMATA INSANI.pdf", 
    category: "SEMUA UNIT",
    color: "#059669",
    status: "PROSES",
    persen: 75 // Tahap penambahan isi
  },
  {
    id: 3,
    title: "Modul 3: Pelayanan IGD, RJ, & RI",
    desc: "Tata cara penginputan tindakan medis, catatan perkembangan pasien (CPPT), dan manajemen pelayanan pasien.",
    fileName: "Manual Book Pelayanan.pdf",
    category: "PELAYANAN MEDIS",
    color: "#ea580c",
    status: "SELESAI",
    persen: 100 // Tahap awal
  },
];

function App() {
  const folderPath = "/files/";

  const openPdf = (fileName) => {
    window.open(`${folderPath}${fileName}`, "_blank", "noreferrer");
  };

  return (
    <div style={styles.container}>
      <style>
        {`
          @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;600;800&display=swap');
          body { margin: 0; padding: 0; background: #f1f5f9; }
          .card-modul { transition: all 0.3s ease; background: white; }
          .card-modul:hover { transform: translateY(-8px); box-shadow: 0 20px 25px -5px rgba(0,0,0,0.1); }
        `}
      </style>

      <div style={styles.wrapper}>
        <header style={styles.header}>
          <h1 style={styles.title}>RSIA Permata Insani</h1>
          <p style={styles.subtitle}>Portal Dokumentasi & Progress Pengembangan Modul</p>
          <div style={styles.divider}></div>
        </header>

        <div style={styles.grid}>
          {dataModul.map((modul) => (
            <div key={modul.id} className="card-modul" style={styles.card}>
              {/* Progress Bar di paling atas kartu */}
              <div style={styles.progressContainer}>
                <div style={{ 
                  ...styles.progressFill, 
                  width: `${modul.persen}%`, 
                  backgroundColor: modul.persen === 100 ? '#22c55e' : modul.color 
                }}></div>
              </div>
              
              <div style={styles.cardContent}>
                <div style={styles.statusRow}>
                  <span style={{ ...styles.tag, color: modul.color, backgroundColor: modul.color + '15' }}>
                    {modul.category}
                  </span>
                  <span style={{ ...styles.persenLabel, color: modul.persen === 100 ? '#16a34a' : '#64748b' }}>
                    {modul.persen === 100 ? 'Selesai' : `Proses ${modul.persen}%`}
                  </span>
                </div>

                <h3 style={styles.cardTitle}>{modul.title}</h3>
                <p style={styles.cardText}>{modul.desc}</p>
                
                <div style={styles.actionArea}>
                  <button 
                    onClick={() => openPdf(modul.fileName)} 
                    style={{ ...styles.btnPrimary, backgroundColor: modul.color }}
                  >
                    Buka Modul
                  </button>
                  
                  <a 
                    href={`${folderPath}${modul.fileName}`} 
                    download 
                    style={styles.btnDownload}
                  >
                    Download PDF
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <footer style={styles.footer}>
          <p>RSIA Permata Insani &copy; {new Date().getFullYear()} | IT Development Team</p>
        </footer>
      </div>
    </div>
  );
}

const styles = {
  container: { width: '100vw', minHeight: '100vh', display: 'flex', justifyContent: 'center', fontFamily: "'Plus Jakarta Sans', sans-serif" },
  wrapper: { width: '90%', maxWidth: '1100px', padding: '60px 0' },
  header: { textAlign: 'center', marginBottom: '50px' },
  title: { fontSize: '2.8rem', fontWeight: '800', color: '#0f172a', margin: '0' },
  subtitle: { color: '#64748b', marginTop: '10px', fontSize: '1.1rem' },
  divider: { width: '60px', height: '4px', backgroundColor: '#3b82f6', margin: '20px auto', borderRadius: '10px' },
  grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(330px, 1fr))', gap: '30px' },
  card: { borderRadius: '20px', overflow: 'hidden', border: '1px solid #e2e8f0', display: 'flex', flexDirection: 'column' },
  progressContainer: { height: '8px', width: '100%', backgroundColor: '#e2e8f0' },
  progressFill: { height: '100%', transition: 'width 1s ease-in-out' },
  cardContent: { padding: '30px' },
  statusRow: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' },
  tag: { fontSize: '10px', fontWeight: '800', padding: '4px 12px', borderRadius: '6px' },
  persenLabel: { fontSize: '11px', fontWeight: '700' },
  cardTitle: { fontSize: '1.3rem', fontWeight: '700', color: '#1e293b', margin: '0 0 12px 0', lineHeight: '1.4' },
  cardText: { fontSize: '0.95rem', color: '#64748b', lineHeight: '1.6', marginBottom: '30px', minHeight: '45px' },
  actionArea: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: '20px', borderTop: '1px solid #f1f5f9' },
  btnPrimary: { border: 'none', color: '#fff', padding: '10px 22px', borderRadius: '10px', fontWeight: '600', cursor: 'pointer', fontSize: '14px' },
  btnDownload: { fontSize: '13px', color: '#3b82f6', textDecoration: 'none', fontWeight: '700' },
  footer: { marginTop: '80px', textAlign: 'center', color: '#94a3b8', fontSize: '13px' }
};

export default App;