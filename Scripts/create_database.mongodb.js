const database = "trilha_mongodb_social"
const collection = "usuarios"

use(database);
db.createCollection(collection);

db.usuarios.insertOne({
  _id: "usr_00001",
  nome: "Camila Santos",
  email: "usuario001@midiasocial.dev",
  status: "ativo",
  plano: "free",
  criado_em: ISODate("2026-01-01T12:00:00Z"),
  perfil: {
    nome_exibicao: "Camila Santos",
    bio: "Compartilho ideias sobre dados e tecnologia.",
    cidade: "Recife",
    estado: "PE",
    interesses: ["dados", "tecnologia", "carreira"]
  }
});

db.usuarios.insertMany([
  {
    _id: "usr_00002",
    nome: "Daniel Cardoso",
    email: "usuario002@midiasocial.dev",
    status: "ativo",
    plano: "free",
    criado_em: ISODate("2024-10-10T12:00:00Z"),
    ultimo_login_em: ISODate("2025-10-21T10:41:00Z"),
    perfil: {
      nome_exibicao: "Daniel Cardoso",
      bio: "Compartilho ideias sobre carreira e educação.",
      cidade: "Manaus",
      estado: "AM",
      interesses: ["carreira", "educação", "programação", "dados"]
    },
    configuracoes: {
      privacidade: "seguidores",
      notificacoes: { email: false, push: false, mensagens: true }
    }
  },
  {
    _id: "usr_00003",
    nome: "Eduarda Fernandes",
    email: "usuario003@midiasocial.dev",
    status: "ativo",
    plano: "creator",
    criado_em: ISODate("2024-10-18T12:00:00Z"),
    ultimo_login_em: ISODate("2025-12-24T13:40:00Z"),
    perfil: {
      nome_exibicao: "Eduarda Fernandes",
      cidade: "Salvador",
      estado: "BA",
      interesses: ["games", "saúde"]
    },
    configuracoes: {
      privacidade: "privado",
      notificacoes: { email: true, push: false, mensagens: false }
    }
  },
  {
    _id: "usr_00004",
    nome: "Renata Cardoso",
    email: "usuario004@midiasocial.dev",
    status: "ativo",
    plano: "plus",
    criado_em: ISODate("2024-02-15T12:00:00Z"),
    ultimo_login_em: ISODate("2025-10-31T06:42:00Z"),
    perfil: {
      nome_exibicao: "Renata Cardoso",
      bio: "Compartilho ideias sobre educação e fotografia.",
      cidade: "Salvador",
      estado: "BA",
      interesses: ["educação", "fotografia"]
    },
    configuracoes: {
      privacidade: "privado",
      notificacoes: { email: true, push: false, mensagens: false }
    }
  },
  {
    _id: "usr_00005",
    nome: "Ana Almeida",
    email: "usuario005@midiasocial.dev",
    status: "inativo",
    plano: "creator",
    criado_em: ISODate("2024-01-06T12:00:00Z"),
    ultimo_login_em: ISODate("2025-12-20T04:14:00Z"),
    perfil: {
      nome_exibicao: "Ana Almeida",
      bio: "Compartilho ideias sobre carreira e inteligência artificial.",
      cidade: "Rio de Janeiro",
      estado: "RJ",
      interesses: ["carreira", "inteligência artificial", "saúde"]
    },
    configuracoes: {
      privacidade: "privado",
      notificacoes: { email: true, push: false, mensagens: false }
    },
    badges: ["mentor", "top-comentarista", "criador"]
  }
]);