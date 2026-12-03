export const WHATSAPP_NUMBER = "5592985414866";
export const INSTAGRAM_HANDLE = "instrutormatheusmedeiros";
export const INSTAGRAM_URL = `https://instagram.com/${INSTAGRAM_HANDLE}`;

export function waLink(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const WA_MESSAGES = {
  aula:
    "Olá, Matheus! Vi seu site e gostaria de agendar uma aula experimental. Pode me passar os dias e horários disponíveis e o que preciso levar no primeiro treino?",
  particular:
    "Olá, Matheus! Vi seu site e tenho interesse em aulas particulares. Gostaria de saber como funcionam (individual ou em dupla), os locais e horários disponíveis e os valores.",
  modalidade: (nome: string) =>
    `Olá, Matheus! Vi seu site e quero treinar ${nome}. Pode me passar os horários das turmas e como faço para agendar uma aula experimental?`,
};

export const NAV = [
  { href: "#sobre", label: "Sobre" },
  { href: "#modalidades", label: "Modalidades" },
  { href: "#horarios", label: "Horários" },
  { href: "#particulares", label: "Particulares" },
  { href: "#galeria", label: "Galeria" },
  { href: "#contato", label: "Contato" },
];

export const DESTAQUES = [
  { valor: "+10", label: "Anos de tatame" },
  { valor: "3", label: "Modalidades" },
  { valor: "+300", label: "Alunos treinados" },
  { valor: "+20", label: "Campeonatos disputados" },
];

export type Modalidade = {
  id: string;
  nome: string;
  img: string;
  imgLabel: string;
  origem: string;
  historia: string[];
  paraQuem: string;
  desenvolve: string[];
};

export const MODALIDADES: Modalidade[] = [
  {
    id: "kick",
    nome: "Kickboxing",
    img: "https://images.unsplash.com/photo-1773289336887-4d25b287f0fe?auto=format&fit=crop&w=1200&q=80",
    imgLabel: "Foto · Kickboxing",
    origem: "Japão e EUA, anos 1960–70",
    historia: [
      "O kickboxing nasceu no Japão nos anos 1960, quando o promotor Osamu Noguchi reuniu técnicas do caratê e do muay thai em um esporte de contato pleno, com socos e chutes.",
      "Na década seguinte, nos Estados Unidos, o caratê de contato total ganhou regras próprias e luvas, dando origem ao kickboxing americano. Federações internacionais organizaram categorias, rounds e graduações.",
      "Desde os anos 1990, eventos como o K-1 projetaram a modalidade no mundo todo. Hoje ela é praticada como esporte de competição, condicionamento físico e base de defesa pessoal.",
    ],
    paraQuem:
      "Iniciantes e praticantes que buscam condicionamento, técnica de golpes e uma rotina de treino intensa e organizada.",
    desenvolve: ["Condicionamento", "Coordenação", "Explosão", "Autoconfiança"],
  },
  {
    id: "boxe",
    nome: "Boxe",
    img: "https://images.unsplash.com/photo-1546711076-85a7923432ab?auto=format&fit=crop&w=1200&q=80",
    imgLabel: "Foto · Boxe",
    origem: "Antiguidade · Inglaterra, séc. XVIII",
    historia: [
      "Registros de lutas com os punhos aparecem em civilizações antigas da Mesopotâmia e do Egito. Na Grécia, o pugilato entrou nos Jogos Olímpicos em 688 a.C.",
      "O boxe moderno se formou na Inglaterra do século XVIII, com as primeiras regras escritas. Em 1867, as regras do Marquês de Queensberry tornaram obrigatórias as luvas, os rounds de três minutos e a contagem de dez.",
      "O boxe é olímpico desde 1904 e se tornou uma das artes de combate mais técnicas: trabalho de pernas, esquivas, guarda e precisão nos golpes.",
    ],
    paraQuem:
      "Quem quer técnica refinada de socos, agilidade e um treino que exige foco — do iniciante ao competidor.",
    desenvolve: ["Precisão", "Reflexo", "Resistência", "Controle emocional"],
  },
  {
    id: "krav",
    nome: "Krav Maga",
    img: "https://images.pexels.com/photos/7045584/pexels-photo-7045584.jpeg?auto=compress&cs=tinysrgb&w=1200",
    imgLabel: "Foto · Krav Maga",
    origem: "Europa Central e Israel, anos 1930–40",
    historia: [
      "O Krav Maga (“combate de contato”, em hebraico) foi desenvolvido por Imi Lichtenfeld, lutador e ginasta que, nos anos 1930, adaptou sua experiência para defender a comunidade judaica de Bratislava de ataques nas ruas.",
      "Após emigrar para a então Palestina, Imi passou a treinar forças de defesa e, com a criação de Israel, tornou-se instrutor-chefe do exército. O sistema foi refinado para ser simples, rápido e eficaz sob estresse.",
      "Nos anos 1960 e 1970 o método foi adaptado para civis. Hoje é ensinado no mundo todo como sistema de defesa pessoal realista, focado em situações do dia a dia.",
    ],
    paraQuem:
      "Homens e mulheres de qualquer idade adulta que querem aprender a se defender de forma prática, sem precisar de experiência prévia.",
    desenvolve: ["Defesa pessoal", "Percepção de risco", "Reação sob pressão", "Segurança"],
  },
];

export type HorarioDia = {
  dia: string;
  aulas: { h: string; mod: string }[];
};

export const HORARIOS: HorarioDia[] = [
  { dia: "Segunda", aulas: [{ h: "15:30", mod: "Kickboxing" }, { h: "16:30", mod: "Kickboxing" }, { h: "20:00", mod: "Krav Maga" }] },
  { dia: "Terça", aulas: [] },
  { dia: "Quarta", aulas: [{ h: "15:30", mod: "Kickboxing" }, { h: "16:30", mod: "Kickboxing" }, { h: "20:00", mod: "Krav Maga" }] },
  { dia: "Quinta", aulas: [] },
  { dia: "Sexta", aulas: [{ h: "15:30", mod: "Kickboxing" }, { h: "16:30", mod: "Kickboxing" }, { h: "20:00", mod: "Krav Maga" }] },
  { dia: "Sábado", aulas: [] },
];

export const HORARIO_FILTROS = ["Todas", "Kickboxing", "Boxe", "Krav Maga"] as const;

export const PARTICULARES = [
  { t: "Individual ou em dupla", d: "Treine sozinho ou com um parceiro, com atenção dedicada." },
  { t: "Local combinado", d: "Em condomínios ou em domicílio. Dia e horário combinados direto com o instrutor." },
  { t: "Horário flexível", d: "Agenda montada de acordo com a sua rotina." },
  { t: "Treino personalizado", d: "Plano pensado para o seu objetivo, nível e condicionamento." },
];

export type GaleriaItem = {
  cat: "Graduações" | "Aulas" | "Campeonatos" | "Vídeos";
  titulo: string;
  src?: string;
  thumb?: string;
  embed?: string;
  video?: boolean;
  credit?: string;
};

export const GALERIA: GaleriaItem[] = [
  { cat: "Graduações", titulo: "Turma feminina de Kickboxing", src: "/assets/galeria/graduacao-01-turma-feminina.jpg" },
  { cat: "Graduações", titulo: "Turma reunida após o treino", src: "/assets/galeria/graduacao-02-turma-geral.jpg" },
  { cat: "Graduações", titulo: "Turma reunida após o treino", src: "/assets/galeria/graduacao-03-turma-geral.jpg" },
  { cat: "Graduações", titulo: "Turma reunida após o treino", src: "/assets/galeria/graduacao-04-turma-geral.jpg" },
  { cat: "Aulas", titulo: "Turma infantil e juvenil de Kickboxing", src: "/assets/galeria/aulas-01-turma-infantil.jpg" },
  { cat: "Aulas", titulo: "Treino de kickboxing: trabalho de pernas e chutes", src: "/assets/galeria/aulas-02-sparring.jpg" },
  { cat: "Aulas", titulo: "Treino de kickboxing: defesa e contra-ataque", src: "/assets/galeria/aulas-03-sparring.jpg" },
  { cat: "Aulas", titulo: "Trabalho de manoplas", src: "/assets/galeria/aulas-04-pad-work.jpg" },
  { cat: "Aulas", titulo: "Chute no aparador com o instrutor", src: "/assets/galeria/aulas-05-chute-aparador.jpg" },
  { cat: "Aulas", titulo: "Treino entre alunos", src: "/assets/galeria/aulas-06-sparring.jpg" },
];

// "Campeonatos" e "Vídeos" ficam ocultos até termos conteúdo nessas categorias.
export const GALERIA_FILTROS = ["Todas", "Graduações", "Aulas"] as const;

export const ENDERECO = {
  nome: "Matheus Medeiros",
  logradouro: "Av. Pedro Teixeira, 789 — Dom Pedro",
  cidade: "Manaus / AM · 69050-001",
  mapsUrl:
    "https://www.google.com/maps/place/Krav+Maga+Manaus-Am/data=!4m2!3m1!1s0x926c0f8a293c085f:0x2932d1b8759fdfcf",
  mapsEmbed:
    "https://www.google.com/maps?q=Av.+Pedro+Teixeira,+789+-+Dom+Pedro,+Manaus+-+AM,+69050-001&output=embed",
};
