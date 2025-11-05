import { useState } from 'react';

export default function Visualizar() {
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);

  function onFileChange(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const json = JSON.parse(String(reader.result));
        setData(json);
        setError(null);
      } catch (err) {
        setError('Arquivo inv?lido.');
        setData(null);
      }
    };
    reader.readAsText(file);
  }

  return (
    <main className="container">
      <div className="card" style={{ padding: 24 }}>
        <h2 style={{ marginTop: 0 }}>Visualizador de Resultados</h2>
        <p className="muted">Carregue o arquivo JSON gerado pelo execut?vel para visualizar os hosts e servi?os encontrados.</p>
        <input type="file" accept="application/json,.json" onChange={onFileChange} />
        {error && <p style={{ color: '#ef4444' }}>{error}</p>}
      </div>

      {data && (
        <div style={{ height: 16 }} />
      )}

      {data && (
        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <div className="muted" style={{ fontSize: 14 }}>Sub-rede</div>
              <div style={{ fontWeight: 600 }}>{data.subnet}</div>
            </div>
            <div>
              <div className="muted" style={{ fontSize: 14 }}>Hosts ativos</div>
              <div style={{ fontWeight: 600 }}>{data.hosts?.length ?? 0}</div>
            </div>
          </div>
        </div>
      )}

      {data && (
        <div style={{ height: 16 }} />
      )}

      {data && (
        <div className="card">
          <table>
            <thead>
              <tr>
                <th>IP</th>
                <th>Hostname</th>
                <th>Servi?os</th>
                <th>RTT (ms)</th>
              </tr>
            </thead>
            <tbody>
              {data.hosts?.map((h) => (
                <tr key={h.ip}>
                  <td>{h.ip}</td>
                  <td>{h.hostname || '-'}</td>
                  <td>
                    {h.openServices?.length ? (
                      <div>
                        {h.openServices.map((s, idx) => (
                          <div key={idx} className="muted" style={{ fontSize: 12 }}>
                            {(s.service ? `${s.service}` : `${(s.protocol || 'tcp').toUpperCase()}/${s.port}`)} {s.httpServer ? `? ${s.httpServer}` : ''} {s.banner ? `? ${s.banner}` : ''}
                          </div>
                        ))}
                      </div>
                    ) : (
                      <span className="muted">-</span>
                    )}
                  </td>
                  <td>{typeof h.rttMs === 'number' ? h.rttMs : '-'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </main>
  );
}
