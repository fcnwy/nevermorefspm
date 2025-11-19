// DATA PROGRAM STUDI
const dataProdi = [
    { 
        title: "Biologi Likantropi", 
        desc: "Menghasilkan lulusan berkarakter tangguh yang mampu mengendalikan kemampuan bawaan mereka sepenuhnya dan bersaing dalam tatanan masyarakat global yang inklusif." 
    },
    { 
        title: "Studi Vampirik", 
        desc: "Mempelajari sejarah evolusi vampir, teknik adaptasi terhadap sinar matahari, serta etika konsumsi hematologi dalam masyarakat modern." 
    },
    { 
        title: "Sirenologi", 
        desc: "Mengembangkan kemampuan persuasi melalui teknik vokal sugestif, manipulasi suara bawah air, dan strategi diplomasi maritim." 
    },
    { 
        title: "Studi Gorgon", 
        desc: "Studi yang mendalami penanganan reptilia kranial, pencegahan efek pembatuan visual (petrifikasi), dan seni patung." 
    },
    { 
        title: "Parapsikologi", 
        desc: "Mendalami ilmu kekuatan pikiran, pengendalian telekinesis, serta metode interpretasi penglihatan masa lalu dan masa depan." 
    },
];

// Navbar
function MyNavbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark custom-navbar sticky-top py-3">
      <div className="container">
        <a className="navbar-brand fw-bold fs-4" href="#">Fakultas Studi Paranormal & Metafisika</a>
        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto">
            <li className="nav-item"><a className="nav-link" href="#home">Beranda</a></li>
            <li className="nav-item"><a className="nav-link" href="#profil">Profil</a></li>
            <li className="nav-item"><a className="nav-link" href="#prodi">Program Studi</a></li>
            <li className="nav-item"><a className="nav-link" href="#galeri">Galeri</a></li>
          </ul>
        </div>
      </div>
    </nav>
  );
}

// Hero
function Hero() {
  return (
    <section className="hero" id="home">
      <div className="container">
        <h1 className="display-3 fw-bold mb-3">Tradisi Keilmuan di Balik Kegaiban.</h1>
        <p className="lead mx-auto mb-4" style={{maxWidth: '800px'}}>
            Fakultas Studi Paranormal & Metafisika (FSPM) adalah institusi terdepan dalam mengembangkan potensi kaum Lian. Kami menggabungkan warisan magis kuno dengan kurikulum akademis modern.
        </p>
        <a href="#prodi" className="btn btn-custom rounded-pill">Lihat Program Studi</a>
      </div>
    </section>
  );
}

// Profil (Visi Misi)
function Profil() {
        return (
            <section 
                id="profil"
                className="py-5 d-flex align-items-center"
                style={{ minHeight: '100vh' }} 
            >
                <div className="container text-center">
                    <h2 className="display-5 fw-bold mb-5">Profil Fakultas</h2>
                    
                    <div className="row justify-content-center g-4">
                     {/* visi */}
                    <div className="col-md-6">
                            <div className="card card-lilac h-100 p-4 text-start shadow-sm">
                                <h3 className="fw-bold mb-3">Visi</h3>
                                <p>Menjadi pusat unggulan global dalam studi parapsikologi dan metafisika yang melahirkan pemimpin visioner demi menjaga keseimbangan dunia magis dan non-magis.</p>
                            </div>
                        </div>
                     {/* misi */}
                    <div className="col-md-6">
                            <div className="card card-lilac h-100 p-4 text-start shadow-sm">
                                <h3 className="fw-bold mb-3">Misi</h3>
                                <p>Menyelenggarakan pendidikan okultisme yang etis, mengembangkan riset fenomena supranatural, serta melestarikan warisan sejarah kaum Lian agar tidak tergerus zaman.</p>
                            </div>
                     </div>
                     {/* tujuan */}
                    <div className="col-md-8">
                            <div className="card card-lilac h-100 p-4 text-start shadow-sm">
                                <h3 className="fw-bold mb-3">Tujuan</h3>
                                <p>Menghasilkan lulusan berkarakter tangguh yang mampu mengendalikan kemampuan bawaan mereka sepenuhnya dan bersaing dalam tatanan masyarakat global yang inklusif.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        )
    }

// Program Studi
function ProgramStudi() {
  return (
    <section 
        id="prodi" 
        className="py-5 d-flex align-items-center" 
        style={{ backgroundColor: '#f5f5f5', minHeight: '60vh' }}
    >
        <div className="container">
            <div className="row g-4">
                
                {/*judul */}
                <div className="col-lg-4 col-md-6 d-flex align-items-center">
                    <h2 className="display-4 fw-bold text-dark" style={{ fontFamily: 'Playfair Display, serif', letterSpacing: '-1px' }}>
                        Program<br/>Studi
                    </h2>
                </div>

                {/* card*/}
                {dataProdi.map((item, index) => (
                    <div className="col-lg-4 col-md-6" key={index}>
                        <div className="card card-lilac h-100 p-4 shadow-sm">
                            <div className="card-body p-0">
                                <h5 className="card-title fw-bold mb-3" style={{ fontFamily: 'Playfair Display, serif' }}>
                                    {item.title}
                                </h5>
                                <p className="card-text small" style={{ lineHeight: '1.5', fontFamily: 'Inter, sans-serif' }}>
                                    {item.desc}
                                </p>
                            </div>
                        </div>
                    </div>
                ))}

            </div>
        </div>
    </section>
  );
}

// Galeri
function Galeri() {
  const fotoList = [
    "thing.webp",
    "eugenebee.jpg",
    "ophelia.jpg",
    "camp.jpg"
  ];
  return (
    <section className="container my-5 py-5" id="galeri">
      <h2 className="text-center mb-5 display-4 fw-bold" style={{ fontFamily: 'Playfair Display, serif' }}>Galeri</h2>
      <div className="row g-3">
        {fotoList.map((url, i) => (
          <div className="col-md-6" key={i}>
            <img src={url} alt={`Foto ${i+1}`} className="gallery-img shadow" />
          </div>
        ))}
      </div>
    </section>
  );
}

// Footer
function Footer() {
  return (
    <footer>
        <div className="container">
            <h5 className="fw-bold">Kontak Kami</h5>
            <p className="mb-1">Email: fspm@nevermore.ac.id | Telp: 666-777-999</p>
            <small>&copy; {new Date().getFullYear()} Fakultas Studi Paranormal dan Metafisika</small>
        </div>
    </footer>
  );
}

// Utama App
function App() {
  return (
    <div>
      <MyNavbar />
      <Hero />
      <Profil />
      <ProgramStudi />
      <Galeri />
      <Footer />
    </div>
  );
}

// Render
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);