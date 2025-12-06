import { useState, useEffect } from "react";
import { useRoute, useLocation } from "wouter";
import { useApp, Job } from "@/lib/context";
import { Layout } from "@/components/layout";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useToast } from "@/hooks/use-toast";
import { MapPin, Building2, Banknote, Calendar, ExternalLink, FileText, MessageSquare, User, CheckCircle2, Loader2 } from "lucide-react";

export default function JobDetailsPage() {
  const [match, params] = useRoute("/jobs/:id");
  const { jobs, currentUser, addInteraction, interactions } = useApp();
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  
  const [job, setJob] = useState<Job | undefined>(undefined);
  const [isGeneratingCV, setIsGeneratingCV] = useState(false);
  const [isGeneratingMsg, setIsGeneratingMsg] = useState(false);
  
  const [cvModalOpen, setCvModalOpen] = useState(false);
  const [msgModalOpen, setMsgModalOpen] = useState(false);
  const [generatedContent, setGeneratedContent] = useState("");

  useEffect(() => {
    if (match && params?.id) {
      const foundJob = jobs.find(j => j.id === params.id);
      if (foundJob) {
        setJob(foundJob);
      } else {
        setLocation("/404");
      }
    }
  }, [match, params, jobs, setLocation]);

  if (!job) return null;

  // Find interested candidates for this job (based on interactions)
  const interestedCandidates = interactions
    .filter(i => i.jobId === job.id)
    .map(i => i.userId) // In a real app, we'd join with users table to get names
    .filter((value, index, self) => self.indexOf(value) === index); // unique

  const handleGenerateCV = async () => {
    if (!currentUser) {
      toast({ title: "Login necessário", description: "Por favor, entre para usar este recurso", variant: "destructive" });
      setLocation("/auth");
      return;
    }

    setIsGeneratingCV(true);
    
    // Simulate AI delay
    setTimeout(() => {
      const cv = `CURRÍCULO PROFISSIONAL
------------------------------------------------
NOME: ${currentUser.name || "Candidato"}
EMAIL: ${currentUser.email}
CURSO: ${currentUser.course || "N/A"} (${currentUser.semester || "N/A"})
ÁREA: ${currentUser.interestArea || "N/A"}

RESUMO PROFISSIONAL:
${currentUser.summary || "Profissional dedicado buscando oportunidades de crescimento."}

HABILIDADES:
${currentUser.skills || "N/A"}

OBJETIVO:
Atuar como ${job.title} na ${job.company}, aplicando meus conhecimentos em ${job.area} para contribuir com os resultados da empresa.

MOTIVAÇÃO:
Acredito que minha formação e habilidades se alinham perfeitamente com os requisitos desta vaga, especialmente para trabalhar com tecnologia e inovação.
------------------------------------------------`;
      
      setGeneratedContent(cv);
      setIsGeneratingCV(false);
      setCvModalOpen(true);
      
      addInteraction({
        userId: currentUser.id,
        jobId: job.id,
        type: "generated_cv",
        content: cv,
        jobTitle: job.title,
        companyName: job.company
      });
      
      toast({ title: "Currículo Gerado", description: "Seu currículo personalizado está pronto!" });
    }, 2000);
  };

  const handleGenerateMessage = async () => {
    if (!currentUser) {
      toast({ title: "Login necessário", description: "Por favor, entre para usar este recurso", variant: "destructive" });
      setLocation("/auth");
      return;
    }

    setIsGeneratingMsg(true);

    setTimeout(() => {
      const msg = `Assunto: Candidatura para a vaga de ${job.title} - ${currentUser.name}

Prezado(a) Recrutador(a) da ${job.company},

Meu nome é ${currentUser.name} e estou muito interessado na oportunidade de ${job.title}. 
Sou estudante de ${currentUser.course} e tenho grande admiração pelo trabalho da ${job.company} no setor de ${job.area}.

Possuo experiência/conhecimento em ${currentUser.skills?.split(',')[0] || "minha área"} e acredito que posso contribuir positivamente para a equipe.
Anexo meu currículo para sua avaliação e coloco-me à disposição para uma entrevista.

Atenciosamente,
${currentUser.name}
${currentUser.email}`;

      setGeneratedContent(msg);
      setIsGeneratingMsg(false);
      setMsgModalOpen(true);

      addInteraction({
        userId: currentUser.id,
        jobId: job.id,
        type: "generated_message",
        content: msg,
        jobTitle: job.title,
        companyName: job.company
      });

      toast({ title: "Mensagem Gerada", description: "Rascunho de mensagem para o RH está pronto!" });
    }, 2000);
  };

  const handleApply = () => {
    window.open(job.link, "_blank");
  };

  return (
    <Layout>
      <div className="container mx-auto px-4 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Header Card */}
            <Card className="overflow-hidden border-slate-200 dark:border-slate-800">
              <div className="h-32 bg-gradient-to-r from-slate-800 to-slate-900 relative">
                <div className="absolute -bottom-8 left-8 h-20 w-20 rounded-xl bg-white p-1 shadow-lg">
                  <div className="h-full w-full bg-slate-100 rounded-lg flex items-center justify-center text-2xl font-bold text-slate-700">
                    {job.company[0]}
                  </div>
                </div>
              </div>
              <CardHeader className="pt-12 pb-4">
                <div className="flex justify-between items-start">
                  <div>
                    <CardTitle className="text-2xl md:text-3xl font-display text-slate-900 dark:text-white">
                      {job.title}
                    </CardTitle>
                    <div className="flex items-center gap-2 mt-2 text-slate-500 font-medium">
                      <Building2 className="h-4 w-4" />
                      {job.company}
                      <span className="mx-1">•</span>
                      <MapPin className="h-4 w-4" />
                      {job.location}
                    </div>
                  </div>
                  <Button size="lg" onClick={handleApply} className="hidden md:flex">
                    Aplicar via Site
                    <ExternalLink className="ml-2 h-4 w-4" />
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex flex-wrap gap-3">
                  <Badge variant="secondary" className="px-3 py-1 text-sm">
                    {job.type}
                  </Badge>
                  <Badge variant="outline" className="px-3 py-1 text-sm flex gap-1 items-center">
                    <Banknote className="h-3 w-3" />
                    {job.salary}
                  </Badge>
                  <Badge variant="outline" className="px-3 py-1 text-sm flex gap-1 items-center">
                    <Calendar className="h-3 w-3" />
                    {job.postedAt}
                  </Badge>
                </div>

                <div className="bg-slate-50 dark:bg-slate-900 p-4 rounded-lg border border-slate-100 dark:border-slate-800">
                  <h4 className="font-semibold mb-2 text-slate-900 dark:text-white">Sobre a vaga</h4>
                  <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                    {job.description}
                  </p>
                </div>

                <div>
                  <h3 className="text-lg font-semibold mb-3 font-display">Requisitos</h3>
                  <ul className="space-y-2">
                    {job.requirements.map((req, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-slate-600 dark:text-slate-400">
                        <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 shrink-0" />
                        {req}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="md:hidden pt-4">
                  <Button size="lg" className="w-full" onClick={handleApply}>
                    Aplicar via Site
                    <ExternalLink className="ml-2 h-4 w-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* AI Tools Card */}
            <Card className="border-blue-100 dark:border-blue-900/30 bg-blue-50/50 dark:bg-blue-950/10">
              <CardHeader>
                <CardTitle className="text-lg font-display flex items-center gap-2 text-blue-900 dark:text-blue-100">
                  <div className="p-1.5 rounded-md bg-blue-100 dark:bg-blue-900">✨</div>
                  Assistente de Carreira IA
                </CardTitle>
              </CardHeader>
              <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Button 
                  variant="outline" 
                  className="h-auto py-4 flex flex-col items-center gap-2 bg-white hover:bg-blue-50 border-blue-200 dark:bg-slate-900 dark:border-blue-900"
                  onClick={handleGenerateCV}
                  disabled={isGeneratingCV}
                  data-testid="button-generate-cv"
                >
                  {isGeneratingCV ? <Loader2 className="h-6 w-6 animate-spin text-primary" /> : <FileText className="h-6 w-6 text-primary" />}
                  <span className="font-semibold text-slate-900 dark:text-white">Gerar Currículo</span>
                  <span className="text-xs text-slate-500 font-normal text-center">Personalizado para esta vaga</span>
                </Button>
                
                <Button 
                  variant="outline" 
                  className="h-auto py-4 flex flex-col items-center gap-2 bg-white hover:bg-blue-50 border-blue-200 dark:bg-slate-900 dark:border-blue-900"
                  onClick={handleGenerateMessage}
                  disabled={isGeneratingMsg}
                  data-testid="button-generate-msg"
                >
                  {isGeneratingMsg ? <Loader2 className="h-6 w-6 animate-spin text-primary" /> : <MessageSquare className="h-6 w-6 text-primary" />}
                  <span className="font-semibold text-slate-900 dark:text-white">Gerar Mensagem</span>
                  <span className="text-xs text-slate-500 font-normal text-center">E-mail para o RH</span>
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Company Info */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Sobre a Empresa</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-sm text-slate-600 dark:text-slate-400">
                  A {job.company} é uma empresa líder no setor de {job.area}, focada em inovação e desenvolvimento de talentos.
                </p>
                <Separator />
                <div className="space-y-2">
                  <h4 className="font-medium text-sm">Benefícios</h4>
                  <div className="flex flex-wrap gap-2">
                    {["VR/VA", "Plano de Saúde", "Gympass", "Flexibilidade"].map(b => (
                      <Badge key={b} variant="secondary" className="text-xs">{b}</Badge>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Candidates (Social Proof) */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <User className="h-4 w-4" />
                  Candidatos Interessados
                </CardTitle>
              </CardHeader>
              <CardContent>
                {interestedCandidates.length > 0 ? (
                  <div className="text-sm text-slate-600 dark:text-slate-400">
                    {interestedCandidates.length} pessoas já geraram CVs ou mensagens para esta vaga.
                  </div>
                ) : (
                  <div className="text-sm text-slate-500 italic">
                    Seja o primeiro a demonstrar interesse!
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

        </div>
      </div>

      {/* Modals */}
      <Dialog open={cvModalOpen} onOpenChange={setCvModalOpen}>
        <DialogContent className="max-w-2xl h-[80vh] flex flex-col">
          <DialogHeader>
            <DialogTitle>Currículo Gerado por IA</DialogTitle>
            <DialogDescription>Baseado no seu perfil e na vaga de {job.title}</DialogDescription>
          </DialogHeader>
          <ScrollArea className="flex-1 border rounded-md p-4 bg-slate-50 dark:bg-slate-900 font-mono text-sm">
            <pre className="whitespace-pre-wrap">{generatedContent}</pre>
          </ScrollArea>
          <DialogFooter>
             <Button onClick={() => setCvModalOpen(false)}>Fechar</Button>
             <Button variant="secondary" onClick={() => navigator.clipboard.writeText(generatedContent)}>Copiar Texto</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={msgModalOpen} onOpenChange={setMsgModalOpen}>
        <DialogContent className="max-w-xl">
          <DialogHeader>
            <DialogTitle>Mensagem para o RH</DialogTitle>
            <DialogDescription>Personalizada para {job.company}</DialogDescription>
          </DialogHeader>
          <div className="border rounded-md p-4 bg-slate-50 dark:bg-slate-900 font-mono text-sm min-h-[200px]">
             <pre className="whitespace-pre-wrap">{generatedContent}</pre>
          </div>
          <DialogFooter>
             <Button onClick={() => setMsgModalOpen(false)}>Fechar</Button>
             <Button variant="secondary" onClick={() => navigator.clipboard.writeText(generatedContent)}>Copiar Texto</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </Layout>
  );
}
