import { Link } from "wouter";
import { useApp } from "@/lib/context";
import { Layout } from "@/components/layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { FileText, MessageSquare, Settings, Sparkles } from "lucide-react";
import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Loader2 } from "lucide-react";

export default function ProfilePage() {
  const { currentUser, interactions } = useApp();
  const [isGeneratingCV, setIsGeneratingCV] = useState(false);
  const [cvModalOpen, setCvModalOpen] = useState(false);
  const [generatedCV, setGeneratedCV] = useState("");

  if (!currentUser) {
    return (
      <Layout>
        <div className="flex flex-col items-center justify-center min-h-[60vh]">
          <h2 className="text-2xl font-bold mb-4">Por favor, entre para ver seu perfil</h2>
          <Link href="/auth"><Button>Entrar</Button></Link>
        </div>
      </Layout>
    );
  }

  const userInteractions = interactions.filter(i => i.userId === currentUser.id);

  const handleGenerateFullCV = () => {
    setIsGeneratingCV(true);
    setTimeout(() => {
      const cv = `CURRÍCULO COMPLETO
================================================
${currentUser.name}
${currentUser.email}

RESUMO
------------------------------------------------
${currentUser.summary}

FORMAÇÃO ACADÊMICA
------------------------------------------------
Curso: ${currentUser.course}
Semestre: ${currentUser.semester}

COMPETÊNCIAS TÉCNICAS
------------------------------------------------
${currentUser.skills?.split(',').map(s => `• ${s.trim()}`).join('\n')}

ÁREA DE INTERESSE
------------------------------------------------
${currentUser.interestArea}

================================================
Gerado automaticamente pelo EmpregoAgora AI
`;
      setGeneratedCV(cv);
      setIsGeneratingCV(false);
      setCvModalOpen(true);
    }, 2500);
  };

  return (
    <Layout>
      <div className="container mx-auto px-4 py-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          
          {/* Left Sidebar - Profile Card */}
          <div className="md:col-span-4 space-y-6">
            <Card>
              <CardContent className="pt-6 flex flex-col items-center text-center">
                <Avatar className="h-24 w-24 mb-4 border-4 border-slate-100">
                  <AvatarImage src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${currentUser.email}`} />
                  <AvatarFallback>User</AvatarFallback>
                </Avatar>
                <h2 className="text-2xl font-bold font-display">{currentUser.name}</h2>
                <p className="text-slate-500 text-sm mb-6">{currentUser.email}</p>
                
                <div className="w-full space-y-2 text-left text-sm p-4 bg-slate-50 rounded-lg">
                  <div className="flex justify-between">
                    <span className="text-slate-500">Curso</span>
                    <span className="font-medium">{currentUser.course}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Semestre</span>
                    <span className="font-medium">{currentUser.semester}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Área</span>
                    <span className="font-medium">{currentUser.interestArea}</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 w-full mt-6">
                  <Link href="/profile-setup" className="w-full">
                    <Button variant="outline" className="w-full" size="sm">
                      <Settings className="h-4 w-4 mr-2" />
                      Editar
                    </Button>
                  </Link>
                  <Button 
                    className="w-full bg-indigo-600 hover:bg-indigo-700" 
                    size="sm"
                    onClick={handleGenerateFullCV}
                    disabled={isGeneratingCV}
                  >
                    {isGeneratingCV ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : <Sparkles className="h-4 w-4 mr-2" />}
                    Currículo
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Habilidades</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {currentUser.skills?.split(',').map((skill, i) => (
                    <span key={i} className="bg-slate-100 text-slate-700 px-2 py-1 rounded-md text-sm">
                      {skill.trim()}
                    </span>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Right Content - History */}
          <div className="md:col-span-8">
            <Tabs defaultValue="history" className="w-full">
              <TabsList className="grid w-full grid-cols-2 mb-6">
                <TabsTrigger value="history">Histórico de Atividades</TabsTrigger>
                <TabsTrigger value="saved">Vagas Salvas</TabsTrigger>
              </TabsList>
              
              <TabsContent value="history" className="space-y-6">
                <h3 className="text-xl font-bold font-display mb-4">Interações Recentes</h3>
                
                {userInteractions.length === 0 ? (
                  <div className="text-center py-12 bg-slate-50 rounded-lg border border-dashed">
                    <p className="text-slate-500">Nenhuma interação ainda. Visite páginas de vagas para gerar currículos e mensagens.</p>
                    <Link href="/"><Button variant="link">Ver Vagas</Button></Link>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {userInteractions.map((interaction) => (
                      <Card key={interaction.id} className="border-l-4 border-l-primary">
                        <CardHeader className="pb-2">
                          <div className="flex justify-between items-start">
                            <CardTitle className="text-base font-semibold flex items-center gap-2">
                              {interaction.type === 'generated_cv' ? (
                                <FileText className="h-4 w-4 text-blue-500" />
                              ) : (
                                <MessageSquare className="h-4 w-4 text-green-500" />
                              )}
                              {interaction.type === 'generated_cv' ? 'Currículo Gerado' : 'Mensagem Gerada'}
                            </CardTitle>
                            <span className="text-xs text-slate-400">
                              {new Date(interaction.createdAt).toLocaleDateString('pt-BR')}
                            </span>
                          </div>
                          <CardDescription>
                            Para <span className="font-medium text-slate-900">{interaction.jobTitle}</span> na {interaction.companyName}
                          </CardDescription>
                        </CardHeader>
                        <CardContent>
                          <div className="bg-slate-50 p-3 rounded-md text-xs font-mono text-slate-600 line-clamp-3">
                            {interaction.content}
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                )}
              </TabsContent>
              
              <TabsContent value="saved">
                <div className="text-center py-12 bg-slate-50 rounded-lg border border-dashed">
                  <p className="text-slate-500">Recurso de vagas salvas em breve.</p>
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </div>

      <Dialog open={cvModalOpen} onOpenChange={setCvModalOpen}>
        <DialogContent className="max-w-2xl h-[80vh] flex flex-col">
          <DialogHeader>
            <DialogTitle>Seu Currículo Completo</DialogTitle>
            <DialogDescription>Gerado com base no seu perfil completo</DialogDescription>
          </DialogHeader>
          <ScrollArea className="flex-1 border rounded-md p-4 bg-slate-50 dark:bg-slate-900 font-mono text-sm">
            <pre className="whitespace-pre-wrap">{generatedCV}</pre>
          </ScrollArea>
          <DialogFooter>
             <Button onClick={() => setCvModalOpen(false)}>Fechar</Button>
             <Button variant="secondary" onClick={() => navigator.clipboard.writeText(generatedCV)}>Copiar</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </Layout>
  );
}
