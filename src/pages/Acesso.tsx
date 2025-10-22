import React, { useState, type FormEvent } from 'react';

// --- Estilos CSS (simples) ---
// Para um projeto real, isso ficaria em um arquivo .css
const styles: { [key: string]: React.CSSProperties } = {
  container: {
    padding: '20px',
    fontFamily: 'Arial, sans-serif',
    maxWidth: '800px',
    margin: '0 auto',
  },
  header: {
    borderBottom: '2px solid #eee',
    paddingBottom: '10px',
  },
  section: {
    marginTop: '20px',
    padding: '15px',
    border: '1px solid #ddd',
    borderRadius: '8px',
    backgroundColor: '#f9f9f9',
  },
  formGroup: {
    marginBottom: '15px',
  },
  label: {
    display: 'block',
    marginBottom: '5px',
    fontWeight: 'bold',
  },
  input: {
    width: '100%',
    padding: '8px',
    boxSizing: 'border-box', // Garante que o padding não quebre o layout
    borderRadius: '4px',
    border: '1px solid #ccc',
  },
  button: {
    padding: '10px 15px',
    backgroundColor: '#007bff',
    color: 'white',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '16px',
  },
  log: {
    marginTop: '20px',
    backgroundColor: '#fff',
  },
  logEntry: {
    padding: '10px',
    borderBottom: '1px solid #eee',
  }
};
// --- Fim dos Estilos ---

// --- Definição de Tipos ---
// (Para o log de acesso)
interface LogAcesso {
  id: number;
  nome: string;
  documento: string;
  apartamento: string;
  dataHora: Date;
}
// --- Fim dos Tipos ---


/**
 * Página de Gestão de Acesso
 * * Baseado no "Módulo 1: Gestão de Acesso" do documento.
 * Foca nas funcionalidades:
 * 1. Registro de Acesso na Portaria 
 * 2. Log de Acesso (implícito em )
 */
const Acesso: React.FC = () => {

  // Estado para o formulário de visitante não cadastrado 
  const [nome, setNome] = useState('');
  const [documento, setDocumento] = useState('');
  const [apartamento, setApartamento] = useState('');

  // Estado para simular o log de acessos 
  const [logs, setLogs] = useState<LogAcesso[]>([]);

  /**
   * Manipulador para o envio do formulário de visitante não cadastrado.
   * Simula o "Cenário B".
   */
  const handleRegisterEntry = (e: FormEvent) => {
    e.preventDefault(); // Impede o recarregamento da página

    // Validação simples
    if (!nome || !documento || !apartamento) {
      alert('Por favor, preencha todos os campos.');
      return;
    }

    // Cria um novo registro de log 
    const newLogEntry: LogAcesso = {
      id: Date.now(), // ID simples baseado no timestamp
      nome: nome,
      documento: documento,
      apartamento: apartamento,
      dataHora: new Date(),
    };

    // Adiciona o novo registro ao estado de logs
    setLogs([newLogEntry, ...logs]); // Adiciona no início da lista

    // Limpa o formulário
    setNome('');
    setDocumento('');
    setApartamento('');

    alert(`Entrada registrada para: ${nome} (Apto: ${apartamento})`);
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.header}>Módulo 1: Gestão de Acesso </h1>

      {/* Seção para "Cenário A: Entrada de visitante pré-cadastrado" 
        Aqui você poderia ter um campo de busca por CPF ou nome
        que consumiria uma lista de pré-cadastros.
      */}
      <div style={styles.section}>
        <h2>Verificar Visitante Pré-Cadastrado </h2>
        <div style={styles.formGroup}>
          <label htmlFor="search" style={styles.label}>Buscar por CPF ou Nome:</label>
          <input
            type="text"
            id="search"
            style={styles.input}
            placeholder="Digite para buscar..."
          />
        </div>
        {/* Lógica de busca e confirmação (a ser implementada) */}
      </div>

      {/* Seção para "Cenário B: Entrada de visitante não cadastrado" 
      */}
      <div style={styles.section}>
        <h2>Registrar Visitante Não Cadastrado </h2>
        <form onSubmit={handleRegisterEntry}>
          
          {/* Dados do visitante e apartamento de destino  */}
          <div style={styles.formGroup}>
            <label htmlFor="nome" style={styles.label}>Nome do Visitante:</label>
            <input
              type="text"
              id="nome"
              style={styles.input}
              value={nome}
              onChange={(e) => setNome(e.target.value)}
            />
          </div>
          <div style={styles.formGroup}>
            <label htmlFor="documento" style={styles.label}>Documento (CPF/RG):</label>
            <input
              type="text"
              id="documento"
              style={styles.input}
              value={documento}
              onChange={(e) => setDocumento(e.target.value)}
            />
          </div>
          <div style={styles.formGroup}>
            <label htmlFor="apartamento" style={styles.label}>Apartamento de Destino:</label>
            <input
              type="text"
              id="apartamento"
              style={styles.input}
              value={apartamento}
              onChange={(e) => setApartamento(e.target.value)}
            />
          </div>
          
          {/* De acordo com "Funcionalidade: Cadastro Simplificado e LGPD"[cite: 83],
            aqui deveria ter um checkbox para o termo de consentimento[cite: 85, 88].
          */}
           <div style={styles.formGroup}>
            <input type="checkbox" id="lgpd" required />
            <label htmlFor="lgpd" style={{ marginLeft: '5px' }}>
              Visitante ciente e de acordo com os termos de uso de dados (LGPD). [cite: 88]
            </label>
           </div>

          <button type="submit" style={styles.button}>
            Registrar Entrada 
          </button>
        </form>
      </div>

      {/* Seção para "Log de acesso interno ao condomínio" 
        (também implícito em [cite: 74, 82])
      */}
      <div style={{...styles.section, ...styles.log}}>
        <h2>Log de Acessos Recentes</h2>
        {logs.length === 0 ? (
          <p>Nenhuma entrada registrada ainda.</p>
        ) : (
          logs.map((log) => (
            <div key={log.id} style={styles.logEntry}>
              <strong>{log.nome}</strong> (Doc: {log.documento})
              <br />
              Destino: Apto {log.apartamento}
              <br />
              Data: {log.dataHora.toLocaleString('pt-BR')}
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Acesso;