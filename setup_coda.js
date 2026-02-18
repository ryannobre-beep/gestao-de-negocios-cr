
const CODA_TOKEN = '21a696ce-22b5-4464-bb4c-09a9886df950';
const DOC_ID = 'dNqBfudo5pw';
const PAGE_ID = 'su3c7-ko';

async function createCodaStructure() {
  const headers = {
    'Authorization': `Bearer ${CODA_TOKEN}`,
    'Content-Type': 'application/json'
  };

  // 1. Tabela de Projetos
  console.log('Criando Tabela de Projetos...');
  const repoProject = await fetch(`https://coda.io/apis/v1/docs/${DOC_ID}/tables`, {
    method: 'POST',
    headers,
    body: JSON.stringify({
      table: {
        name: 'Projetos',
        description: 'Gestão de Portfólio Lado Bom & Crédito Real',
        columns: [
          { name: 'Projeto', format: 'Text' },
          { name: 'Status', format: 'Text' }, // Todo, In Progress, Done
          { name: 'Prioridade', format: 'Text' }, // Alta, Média, Baixa
          { name: 'Responsável', format: 'Text' },
          { name: 'Progresso', format: 'Percent' }
        ],
        parentPageId: PAGE_ID
      }
    })
  }).then(r => r.json());

  // 2. Tabela de Tarefas
  console.log('Criando Tabela de Tarefas...');
  const repoTasks = await fetch(`https://coda.io/apis/v1/docs/${DOC_ID}/tables`, {
    method: 'POST',
    headers,
    body: JSON.stringify({
      table: {
        name: 'Tarefas',
        columns: [
          { name: 'Tarefa', format: 'Text' },
          { name: 'Projeto', format: 'Lookup' }, // Relation
          { name: 'Prazo', format: 'Date' },
          { name: 'Status', format: 'Text' },
          { name: 'Email Lembrete', format: 'Button' }
        ],
        parentPageId: PAGE_ID
      }
    })
  }).then(r => r.json());

  // 3. Tabela de Reuniões/Pautas
  console.log('Criando Tabela de Reuniões...');
  await fetch(`https://coda.io/apis/v1/docs/${DOC_ID}/tables`, {
    method: 'POST',
    headers,
    body: JSON.stringify({
      table: {
        name: 'Reuniões e Pautas',
        columns: [
          { name: 'Data', format: 'Date' },
          { name: 'Pauta', format: 'Text' },
          { name: 'Decisões', format: 'Text' },
          { name: 'Próximos Passos', format: 'Text' }
        ],
        parentPageId: PAGE_ID
      }
    })
  });

  console.log('Estrutura criada com sucesso!');
}

createCodaStructure();
