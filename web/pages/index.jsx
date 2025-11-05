import Link from 'next/link';

export default function Home() {
  return (
    <main className="container">
      <div className="card" style={{ padding: 32 }}>
        <h1 style={{ fontSize: 36, margin: 0 }}>LAN Scanner Avan?ado (Windows port?til)</h1>
        <p className="muted" style={{ marginTop: 8 }}>R?pido, sem instala??o, resultados ricos.</p>

        <div style={{ height: 20 }} />

        <div className="grid responsive">
          <div className="card">
            <h3 style={{ marginTop: 0 }}>Baixar (Windows .exe)</h3>
            <p className="muted">Execut?vel port?til que inicia uma interface web local e faz o scan completo da sua rede.</p>
            <div style={{ height: 12 }} />
            <a className="btn primary" href="/download/lan-scanner.exe">
              <span>Baixar agora</span>
            </a>
            <div style={{ height: 8 }} />
            <p className="muted" style={{ fontSize: 12 }}>Sem instala??o. Funciona em qualquer Windows 10/11 (64-bit).</p>
          </div>

          <div className="card">
            <h3 style={{ marginTop: 0 }}>Visualizar resultados</h3>
            <p className="muted">Carregue um arquivo JSON gerado pelo scanner e visualize no navegador.</p>
            <div style={{ height: 12 }} />
            <Link className="btn soft" href="/visualizar">Abrir visualizador</Link>
            <div style={{ height: 8 }} />
            <p className="muted" style={{ fontSize: 12 }}>Suporta exporta??es com detalhes de servi?os (HTTP, RDP, SMB, SSH).</p>
          </div>
        </div>

        <div style={{ height: 24 }} />

        <div className="card">
          <h3 style={{ marginTop: 0 }}>Recursos</h3>
          <ul>
            <li>Descoberta de hosts via varredura TCP paralela (sem privil?gios de admin)</li>
            <li>Detec??o de servi?os comuns (HTTP/HTTPS, RDP, SMB, SSH, DNS, DBs)</li>
            <li>Coleta de banners/headers (ex.: Server HTTP, vers?o SSH)</li>
            <li>Exporta??o para JSON e HTML</li>
            <li>Interface web local embutida</li>
          </ul>
        </div>
      </div>
    </main>
  );
}
