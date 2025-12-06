import { useState, useMemo } from "react";
import { useLocation, Link } from "wouter";
import { useApp } from "@/lib/context";
import { Layout } from "@/components/layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Search, MapPin, Building2, Clock } from "lucide-react";

export default function HomePage() {
  const { jobs } = useApp();
  const [, setLocation] = useLocation();
  
  // Filter States
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedArea, setSelectedArea] = useState("");
  const [selectedType, setSelectedType] = useState("");

  const filteredJobs = useMemo(() => {
    return jobs.filter(job => {
      const matchesSearch = 
        searchTerm === "" || 
        job.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
        job.company.toLowerCase().includes(searchTerm.toLowerCase());
      
      const matchesArea = selectedArea === "" || selectedArea === "all" || job.area === selectedArea;
      
      const matchesType = selectedType === "" || selectedType === "all" || job.type === selectedType;

      return matchesSearch && matchesArea && matchesType;
    });
  }, [jobs, searchTerm, selectedArea, selectedType]);

  const areas = [
    "Tecnologia da Informação", "Administração", "Recursos Humanos", "Marketing", 
    "Finanças", "Contabilidade", "Logística", "Engenharia", "Saúde", 
    "Atendimento / Suporte", "Vendas", "Jurídico", "Educação", "Design", 
    "Produção / Operações", "Comunicação", "Economia", "Publicidade e Propaganda", 
    "Data Science / Análise de Dados", "Segurança da Informação"
  ];

  return (
    <Layout>
      <div className="bg-slate-900 py-16 md:py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1497215728101-856f4ea42174?q=80&w=2070&auto=format&fit=crop')] opacity-10 bg-cover bg-center mix-blend-overlay"></div>
        <div className="container mx-auto px-4 relative z-10 text-center">
          <h1 className="text-3xl md:text-5xl font-bold font-display text-white mb-6 tracking-tight">
            Encontre a Carreira dos Seus Sonhos
          </h1>
          <p className="text-slate-300 text-lg md:text-xl max-w-2xl mx-auto mb-10">
            Conecte-se com as melhores empresas e descubra oportunidades personalizadas para suas habilidades.
          </p>

          {/* Filters Section */}
          <div className="bg-white p-4 rounded-xl shadow-xl max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
            
            {/* Search Input */}
            <div className="md:col-span-5 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 h-5 w-5" />
              <Input 
                placeholder="Buscar por título ou empresa..." 
                className="pl-10 h-12 border-slate-200 bg-slate-50 focus:bg-white transition-colors"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                data-testid="input-search"
              />
            </div>

            {/* Area Dropdown */}
            <div className="md:col-span-4">
              <Select value={selectedArea} onValueChange={setSelectedArea}>
                <SelectTrigger className="h-12 border-slate-200 bg-slate-50" data-testid="select-area-filter">
                  <SelectValue placeholder="Área" />
                </SelectTrigger>
                <SelectContent className="max-h-[300px]">
                  <SelectItem value="all">Todas as áreas</SelectItem>
                  {areas.map(area => (
                    <SelectItem key={area} value={area}>{area}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Type Dropdown */}
            <div className="md:col-span-3">
              <Select value={selectedType} onValueChange={setSelectedType}>
                <SelectTrigger className="h-12 border-slate-200 bg-slate-50" data-testid="select-type-filter">
                  <SelectValue placeholder="Todos os tipos" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Todos os tipos</SelectItem>
                  <SelectItem value="Estágio">Estágio</SelectItem>
                  <SelectItem value="Trainee">Trainee</SelectItem>
                </SelectContent>
              </Select>
            </div>

          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white font-display">
            Vagas Disponíveis
            <span className="ml-3 text-sm font-normal text-slate-500 bg-slate-100 px-2 py-1 rounded-full">
              {filteredJobs.length}
            </span>
          </h2>
        </div>

        {filteredJobs.length === 0 ? (
          <div className="text-center py-20 bg-white dark:bg-slate-900 rounded-lg border border-dashed">
            <div className="mx-auto h-12 w-12 text-slate-300 mb-4">
              <Search className="h-full w-full" />
            </div>
            <h3 className="text-lg font-medium text-slate-900 dark:text-white">Nenhuma vaga encontrada</h3>
            <p className="text-slate-500">Tente ajustar seus filtros para ver mais resultados.</p>
            <Button 
              variant="link" 
              onClick={() => {
                setSearchTerm("");
                setSelectedArea("");
                setSelectedType("");
              }}
              className="mt-2"
            >
              Limpar todos os filtros
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredJobs.map((job) => (
              <Card key={job.id} className="group hover:shadow-lg transition-all duration-300 border-slate-200 dark:border-slate-800 hover:-translate-y-1">
                <CardHeader className="pb-4">
                  <div className="flex justify-between items-start">
                    <div className="h-12 w-12 rounded-lg bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-lg font-bold text-slate-600 dark:text-slate-300">
                      {job.company[0]}
                    </div>
                    <Badge variant={job.type === 'Estágio' ? 'secondary' : 'default'} className="font-medium">
                      {job.type}
                    </Badge>
                  </div>
                  <h3 className="text-lg font-bold mt-4 font-display leading-tight group-hover:text-primary transition-colors">
                    {job.title}
                  </h3>
                  <p className="text-slate-500 text-sm font-medium">{job.company}</p>
                </CardHeader>
                <CardContent className="pb-4">
                  <div className="flex flex-col gap-2 text-sm text-slate-500">
                    <div className="flex items-center gap-2">
                      <MapPin className="h-4 w-4" />
                      {job.location}
                    </div>
                    <div className="flex items-center gap-2">
                      <Building2 className="h-4 w-4" />
                      {job.area}
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="h-4 w-4" />
                      {job.postedAt}
                    </div>
                  </div>
                </CardContent>
                <CardFooter>
                  <Link href={`/jobs/${job.id}`} className="w-full">
                    <Button className="w-full group-hover:bg-primary/90" data-testid={`button-view-job-${job.id}`}>
                      Ver Vaga
                    </Button>
                  </Link>
                </CardFooter>
              </Card>
            ))}
          </div>
        )}
      </div>
    </Layout>
  );
}
