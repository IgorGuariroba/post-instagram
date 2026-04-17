import Link from "next/link"
import { Palette, PenTool, Building2 } from "lucide-react"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"

const actions = [
  {
    href: "/wizard",
    icon: Palette,
    title: "Configurar Marca",
    description: "Defina a identidade visual, tom de voz e estrategias da sua marca em 4 passos.",
  },
  {
    href: "/post",
    icon: PenTool,
    title: "Criar Novo Post",
    description: "Gere legendas e imagens automaticamente com IA, alinhadas ao estilo da sua marca.",
  },
  {
    href: "/marcas",
    icon: Building2,
    title: "Minhas Marcas",
    description: "Visualize todas as marcas configuradas e acesse a criacao de posts rapidamente.",
  },
]

export default function Home() {
  return (
    <div>
      <h1 className="text-3xl font-serif font-medium mb-2">Automatizador de Posts</h1>
      <p className="text-muted-foreground mb-8">
        Crie conteudo para o seu Instagram com inteligencia artificial e identidade de marca.
      </p>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {actions.map(({ href, icon: Icon, title, description }) => (
          <Link key={href} href={href}>
            <Card className="h-full hover:ring-2 hover:ring-primary/30 transition-all cursor-pointer group">
              <CardHeader>
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary mb-2 group-hover:bg-primary/20 transition-colors">
                  <Icon className="h-5 w-5" />
                </div>
                <CardTitle className="text-lg">{title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">{description}</p>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  )
}
