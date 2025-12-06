import React, { createContext, useContext, useState, useEffect } from "react";

// Types
export interface User {
  id: string;
  email: string;
  name?: string;
  course?: string;
  semester?: string;
  interestArea?: string;
  skills?: string;
  summary?: string;
}

export interface Job {
  id: string;
  title: string;
  company: string;
  area: string; // e.g. "Tecnologia da Informação", "Marketing"
  type: "Estágio" | "Trainee" | "Efetivo";
  location: string;
  description: string;
  salary?: string;
  link?: string;
  postedAt: string;
  requirements: string[];
}

export interface Interaction {
  id: string;
  userId: string;
  jobId: string;
  type: "generated_cv" | "generated_message";
  content: string; // The generated text
  createdAt: string;
  jobTitle: string;
  companyName: string;
}

interface AppContextType {
  currentUser: User | null;
  users: User[];
  jobs: Job[];
  interactions: Interaction[];
  login: (email: string) => void;
  logout: () => void;
  updateUser: (data: Partial<User>) => void;
  addInteraction: (interaction: Omit<Interaction, "id" | "createdAt">) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

// Mock Data
const MOCK_JOBS: Job[] = [
  {
    id: "1",
    title: "Desenvolvedor Frontend Júnior",
    company: "TechSolutions",
    area: "Tecnologia da Informação",
    type: "Efetivo",
    location: "São Paulo, SP (Híbrido)",
    description: "Estamos buscando um desenvolvedor apaixonado por React e interfaces modernas.",
    salary: "R$ 4.500,00",
    link: "https://example.com/apply/1",
    postedAt: "2 dias atrás",
    requirements: ["React", "TypeScript", "Tailwind CSS"]
  },
  {
    id: "2",
    title: "Estágio em Marketing Digital",
    company: "CreativeAgency",
    area: "Marketing",
    type: "Estágio",
    location: "Remoto",
    description: "Auxiliar na criação de campanhas e gestão de redes sociais.",
    salary: "R$ 1.500,00",
    link: "https://example.com/apply/2",
    postedAt: "Hoje",
    requirements: ["Social Media", "Copywriting", "Canva"]
  },
  {
    id: "3",
    title: "Trainee de Gestão",
    company: "GlobalCorp",
    area: "Administração",
    type: "Trainee",
    location: "Rio de Janeiro, RJ",
    description: "Programa de trainee focado em liderança e gestão de projetos.",
    salary: "R$ 7.000,00",
    link: "https://example.com/apply/3",
    postedAt: "1 semana atrás",
    requirements: ["Inglês Fluente", "Liderança", "Excel Avançado"]
  },
  {
    id: "4",
    title: "Analista de Dados Pleno",
    company: "DataInc",
    area: "Data Science / Análise de Dados",
    type: "Efetivo",
    location: "São Paulo, SP",
    description: "Análise de grandes volumes de dados para insights de negócio.",
    salary: "R$ 8.500,00",
    link: "https://example.com/apply/4",
    postedAt: "3 dias atrás",
    requirements: ["Python", "SQL", "Power BI"]
  },
  {
    id: "5",
    title: "Estágio em Direito Trabalhista",
    company: "LegalFirm",
    area: "Jurídico",
    type: "Estágio",
    location: "Belo Horizonte, MG",
    description: "Apoio na elaboração de peças processuais e acompanhamento de processos.",
    salary: "R$ 1.800,00",
    link: "https://example.com/apply/5",
    postedAt: "5 dias atrás",
    requirements: ["Cursando Direito", "Boa redação"]
  },
  {
    id: "6",
    title: "Assistente de RH",
    company: "PeopleFirst",
    area: "Recursos Humanos",
    type: "Efetivo",
    location: "Curitiba, PR",
    description: "Auxiliar nos processos de recrutamento e seleção.",
    salary: "R$ 3.200,00",
    link: "https://example.com/apply/6",
    postedAt: "1 dia atrás",
    requirements: ["Psicologia ou RH", "Boa comunicação"]
  },
  {
    id: "7",
    title: "Estágio em Engenharia Civil",
    company: "Construtora Build",
    area: "Engenharia",
    type: "Estágio",
    location: "Porto Alegre, RS",
    description: "Acompanhamento de obras e medições.",
    salary: "R$ 2.000,00",
    link: "https://example.com/apply/7",
    postedAt: "4 dias atrás",
    requirements: ["AutoCAD", "Excel"]
  }
];

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [users, setUsers] = useState<User[]>([]);
  const [jobs] = useState<Job[]>(MOCK_JOBS);
  const [interactions, setInteractions] = useState<Interaction[]>([]);

  const login = (email: string) => {
    let user = users.find((u) => u.email === email);
    if (!user) {
      // Create a temporary user object for the session even if not fully registered
      // In a real app, we'd check DB. Here we just simulate finding or creating.
      user = {
        id: Math.random().toString(36).substr(2, 9),
        email,
      };
      // We don't add to 'users' array yet until they complete profile setup, 
      // but for simplicity in this mock, let's add them.
      setUsers([...users, user]);
    }
    setCurrentUser(user);
  };

  const logout = () => {
    setCurrentUser(null);
  };

  const updateUser = (data: Partial<User>) => {
    if (!currentUser) return;
    
    const updatedUser = { ...currentUser, ...data };
    setCurrentUser(updatedUser);
    
    setUsers(users.map(u => u.id === currentUser.id ? updatedUser : u));
  };

  const addInteraction = (interaction: Omit<Interaction, "id" | "createdAt">) => {
    const newInteraction: Interaction = {
      ...interaction,
      id: Math.random().toString(36).substr(2, 9),
      createdAt: new Date().toISOString(),
    };
    setInteractions((prev) => [newInteraction, ...prev]);
  };

  return (
    <AppContext.Provider value={{ currentUser, users, jobs, interactions, login, logout, updateUser, addInteraction }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error("useApp must be used within an AppProvider");
  }
  return context;
}
