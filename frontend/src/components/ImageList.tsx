import { useState, useEffect } from 'react';
import { api } from '../services/api';

// Definimos o que uma imagem do Docker possui
interface DockerImage {
  Id?: string;
  id?: string;
  RepoTags?: string[] | null;
  repoTags?: string[] | null;
  Size?: number;
  size?: number;
}

export default function ImageList() {
  // Adicionamos os tipos <DockerImage[]> e <string | null>
  const [images, setImages] = useState<DockerImage[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadImages = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await api.listImages();
      // O TS agora entende que 'data' pode ser atribuído a images
      setImages(Array.isArray(data) ? data : []);
    } catch (err: any) {
      setError(err.message || 'Erro desconhecido');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadImages();
  }, []);

  if (loading) return <div className="loading">Carregando imagens...</div>;
  if (error) return <div className="error">Erro: {error}</div>;

  return (
    <div className="section">
      <h2>Docker Images</h2>
      <button className="refresh-btn" onClick={loadImages}>Atualizar</button>

      <table className="table">
        <thead>
          <tr>
            <th>Repositório</th>
            <th>Tag</th>
            <th>ID</th>
            <th>Tamanho</th>
          </tr>
        </thead>
        <tbody>
          {images.map((image, index) => {
            // Normalização para os campos do Docker (Maiúsculos/Minúsculos)
            const repoTags = image.RepoTags || image.repoTags || [];
            const firstTag = repoTags[0] || "none:none";
            const [repo, tag] = firstTag.split(':');
            
            const imageId = image.Id || image.id || "";
            const sizeInBytes = image.Size || image.size || 0;

            return (
              <tr key={imageId || index}>
                <td>{repo}</td>
                <td>{tag || '<none>'}</td>
                <td>
                  {imageId ? imageId.replace('sha256:', '').substring(0, 12) : "N/A"}
                </td>
                <td>{(sizeInBytes / 1024 / 1024).toFixed(2)} MB</td>
              </tr>
            );
          })}
        </tbody>
      </table>

      {images.length === 0 && <p className="empty">Nenhuma imagem encontrada.</p>}
    </div>
  );
}
