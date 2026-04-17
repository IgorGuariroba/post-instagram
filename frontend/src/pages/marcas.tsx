import { useEffect, useState } from "react"
import Link from "next/link"
import { Plus, PenTool } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { api } from "@/lib/api"

export default function Marcas() {
  const [brands, setBrands] = useState<string[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")

  useEffect(() => {
    api
      .getBrands()
      .then(setBrands)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false))
  }, [])

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-serif font-medium">Minhas Marcas</h1>
          <p className="text-muted-foreground text-sm mt-1">
            {brands.length > 0 ? `${brands.length} marca(s) configurada(s)` : "Gerencie suas marcas"}
          </p>
        </div>
        <Link href="/wizard">
          <Button>
            <Plus className="h-4 w-4 mr-2" />
            Nova Marca
          </Button>
        </Link>
      </div>

      {loading && (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3].map((i) => (
            <Card key={i} className="animate-pulse">
              <CardHeader>
                <div className="h-5 w-32 rounded bg-secondary" />
              </CardHeader>
              <CardContent>
                <div className="h-4 w-24 rounded bg-secondary" />
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {error && (
        <Card className="border-destructive/50">
          <CardContent className="py-6 text-center text-destructive">{error}</CardContent>
        </Card>
      )}

      {!loading && !error && brands.length === 0 && (
        <Card>
          <CardContent className="py-12 text-center">
            <p className="text-muted-foreground mb-4">Nenhuma marca configurada ainda.</p>
            <Link href="/wizard">
              <Button>Criar Primeira Marca</Button>
            </Link>
          </CardContent>
        </Card>
      )}

      {!loading && brands.length > 0 && (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {brands.map((name) => (
            <Card key={name} className="hover:ring-2 hover:ring-primary/20 transition-all">
              <CardHeader>
                <CardTitle className="text-lg">{name.replace(/_/g, " ")}</CardTitle>
              </CardHeader>
              <CardContent>
                <Link href={`/post?marca=${encodeURIComponent(name)}`}>
                  <Button variant="outline" size="sm">
                    <PenTool className="h-3.5 w-3.5 mr-2" />
                    Criar Post
                  </Button>
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}
