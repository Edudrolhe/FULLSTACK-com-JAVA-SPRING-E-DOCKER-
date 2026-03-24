import { useState, useEffect } from 'react';
import { api } from '../services/api';

// 1. Definimos o que é um Container para o TypeScript
interface DockerContainer {
  Id?: string;
  id?: string;
  Names?: string[];
  names?: string[];
  Image?: string;
  image?: string;
  State?: string;
  state?: string;
  Status?: string;
  status?: string;
}

export default function ContainerList() {
  // 2. Tipamos o useState com a Interface: <DockerContainer[]>
  const [containers, setContainers] = useState<DockerContainer[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [newImageName, setNewImageName] = useState<string>('');

  const loadContainers = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await api.listContainers(true);
      // Garantimos que data seja tratado como o tipo correto
      setContainers(Array.isArray(data) ? data : []);
    } catch (err: any) { // 3. Tipamos o erro como 'any' ou fazemos check de tipo
      setError(err.message || "Erro desconhecido");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadContainers();
  }, []);

  // 4. Tipamos o 'id' como string
  const handleStart = async (id: string) => {
    try {
      await api.startContainer(id);
      await loadContainers();
    } catch (err: any) {
      alert("Falha ao iniciar: " + err.message);
    }
  };

  const handleStop = async (id: string) => {
    try {
      await api.stopContainer(id);
      await loadContainers();
    } catch (err: any) {
      alert("Falha ao parar: " + err.message);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Deseja deletar este container?')) return;
    try {
      await api.deleteContainer(id);
      await loadContainers();
    } catch (err: any) {
      alert("Falha ao deletar: " + err.message);
    }
  };

  // 5. Tipamos o evento do formulário como React.FormEvent
  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newImageName.trim()) return;
    try {
      await api.createContainer(newImageName);
      setNewImageName('');
      await loadContainers();
    } catch (err: any) {
      alert("Falha ao criar: " + err.message);
    }
  };

  if (loading) return <div className="loading">Carregando containers...</div>;
  if (error) return <div className="error">Erro: {error}</div>;

  return (
    <div className="section">
      <h2>Containers</h2>
      
      <form className="create-form" onSubmit={handleCreate}>
        <input
          type="text"
          placeholder="Nome da imagem (ex: nginx:latest)"
          value={newImageName}
          onChange={(e) => setNewImageName(e.target.value)}
          required
        />
        <button type="submit">Criar Container</button>
      </form>

      <button className="refresh-btn" onClick={loadContainers}>Atualizar</button>

      <table className="table">
        <thead>
          <tr>
            <th>Nome</th>
            <th>Imagem</th>
            <th>Status</th>
            <th>Estado</th>
            <th>Ações</th>
          </tr>
        </thead>
        <tbody>
          {containers.map((container) => {
            const cId = container.Id || container.id || "";
            const cNames = container.Names || container.names || [];
            const cImage = container.Image || container.image || "N/A";
            const cState = (container.State || container.state || "unknown").toLowerCase();
            const cStatus = container.Status || container.status || "N/A";

            return (
              <tr key={cId}>
                <td>
                  {cNames[0] ? cNames[0].replace(/^\//, '') : cId.substring(0, 12)}
                </td>
                <td>{cImage}</td>
                <td>{cStatus}</td>
                <td>
                  <span className={`state ${cState}`}>
                    {cState}
                  </span>
                </td>
                <td className="actions">
                  {cState !== 'running' ? (
                    <button className="btn-start" onClick={() => handleStart(cId)}>Start</button>
                  ) : (
                    <button className="btn-stop" onClick={() => handleStop(cId)}>Stop</button>
                  )}
                  <button className="btn-delete" onClick={() => handleDelete(cId)}>Delete</button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>

      {containers.length === 0 && <p className="empty">Nenhum container encontrado.</p>}
    </div>
  );
}
