import { Link, useLocation } from "wouter";
import { useApp } from "@/lib/context";
import { Button } from "@/components/ui/button";
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuLabel, 
  DropdownMenuSeparator, 
  DropdownMenuTrigger 
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Briefcase, User, LogOut, Menu } from "lucide-react";

export function Layout({ children }: { children: React.ReactNode }) {
  const { currentUser, logout } = useApp();
  const [location] = useLocation();

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 font-sans">
      <header className="sticky top-0 z-40 w-full border-b bg-white/80 backdrop-blur-md dark:bg-slate-900/80 dark:border-slate-800">
        <div className="container mx-auto flex h-16 items-center justify-between px-4 md:px-6">
          <Link href="/">
            <div className="flex items-center gap-2 cursor-pointer">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                <Briefcase className="h-5 w-5" />
              </div>
              <span className="text-lg font-bold font-display tracking-tight text-slate-900 dark:text-white">
                EmpregoAgora
              </span>
            </div>
          </Link>

          <nav className="hidden md:flex gap-6 items-center">
            <Link href="/">
              <span className={`text-sm font-medium transition-colors hover:text-primary cursor-pointer ${location === "/" ? "text-primary" : "text-slate-600 dark:text-slate-400"}`}>
                Vagas
              </span>
            </Link>
            {currentUser && (
              <Link href="/profile">
                <span className={`text-sm font-medium transition-colors hover:text-primary cursor-pointer ${location === "/profile" ? "text-primary" : "text-slate-600 dark:text-slate-400"}`}>
                  Meu Perfil
                </span>
              </Link>
            )}
          </nav>

          <div className="flex items-center gap-4">
            {currentUser ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="relative h-9 w-9 rounded-full">
                    <Avatar className="h-9 w-9 border border-slate-200 dark:border-slate-800">
                      <AvatarImage src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${currentUser.email}`} alt={currentUser.name || "Usuário"} />
                      <AvatarFallback>{currentUser.name?.[0] || "U"}</AvatarFallback>
                    </Avatar>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-56" align="end" forceMount>
                  <DropdownMenuLabel className="font-normal">
                    <div className="flex flex-col space-y-1">
                      <p className="text-sm font-medium leading-none">{currentUser.name || "Usuário"}</p>
                      <p className="text-xs leading-none text-muted-foreground">
                        {currentUser.email}
                      </p>
                    </div>
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <Link href="/profile">
                    <DropdownMenuItem className="cursor-pointer">
                      <User className="mr-2 h-4 w-4" />
                      <span>Perfil</span>
                    </DropdownMenuItem>
                  </Link>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={logout} className="cursor-pointer text-red-600 dark:text-red-400 focus:text-red-600 focus:bg-red-50 dark:focus:bg-red-950/50">
                    <LogOut className="mr-2 h-4 w-4" />
                    <span>Sair</span>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <Link href="/auth">
                <Button size="sm">Entrar</Button>
              </Link>
            )}
          </div>
        </div>
      </header>

      <main>
        {children}
      </main>
      
      <footer className="border-t bg-white dark:bg-slate-900 py-8 mt-12">
        <div className="container mx-auto px-4 text-center text-sm text-slate-500">
          <p>© 2025 EmpregoAgora. Todos os direitos reservados.</p>
        </div>
      </footer>
    </div>
  );
}
