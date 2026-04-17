import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { api } from "@/lib/api"
import type { PostGenerateResult } from "@/types"
import PostResult from "./PostResult"

const metodos = [
  { value: "AIDA (Atencao, Interesse, Desejo, Acao)", label: "AIDA" },
  { value: "PAS (Problema, Agitacao, Solucao)", label: "PAS" },
  { value: "Educativo/Dica", label: "Educativo" },
]

export default function PostForm() {
  const [brands, setBrands] = useState<string[]>([])
  const [marca, setMarca] = useState("")
  const [objetivo, setObjetivo] = useState("")
  const [metodo, setMetodo] = useState("")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const [result, setResult] = useState<PostGenerateResult | null>(null)

  useEffect(() => {
    api.getBrands().then(setBrands).catch(() => {})
  }, [])

  const handleGenerate = async () => {
    setLoading(true)
    setError("")
    setResult(null)
    try {
      const res = await api.generatePost({ marca, objetivo, metodo })
      setResult(res)
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Erro ao gerar post")
    } finally {
      setLoading(false)
    }
  }

  const canGenerate = marca && objetivo && metodo

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Configurar Post</CardTitle>
        </CardHeader>
        <CardContent className="space-y-5">
          {brands.length === 0 ? (
            <p className="text-sm text-muted-foreground">
              Nenhuma marca encontrada.{" "}
              <a href="/wizard" className="text-primary underline">Configurar marca</a> primeiro.
            </p>
          ) : (
            <>
              <div className="space-y-1.5">
                <Label>Marca</Label>
                <Select value={marca} onValueChange={(v) => v && setMarca(v)}>
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Selecione a marca" />
                  </SelectTrigger>
                  <SelectContent>
                    {brands.map((b) => (
                      <SelectItem key={b} value={b}>{b.replace(/_/g, " ")}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="objetivo">Objetivo deste Post</Label>
                <Input
                  id="objetivo"
                  placeholder="Ex: Promocao de Verao, Dica Tecnica, Lancamento"
                  value={objetivo}
                  onChange={(e) => setObjetivo(e.target.value)}
                />
              </div>

              <div className="space-y-1.5">
                <Label>Estrategia de Marketing</Label>
                <Select value={metodo} onValueChange={(v) => v && setMetodo(v)}>
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Selecione a estrategia" />
                  </SelectTrigger>
                  <SelectContent>
                    {metodos.map((m) => (
                      <SelectItem key={m.value} value={m.value}>{m.label}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <Button onClick={handleGenerate} disabled={!canGenerate || loading} className="w-full">
                {loading ? "Gerando conteudo..." : "Gerar Conteudo"}
              </Button>
            </>
          )}
        </CardContent>
      </Card>

      {error && (
        <Card className="border-destructive/50">
          <CardContent className="py-4 text-destructive text-sm">{error}</CardContent>
        </Card>
      )}

      {loading && (
        <Card>
          <CardContent className="py-8 text-center">
            <div className="inline-block h-6 w-6 animate-spin rounded-full border-2 border-primary border-t-transparent" />
            <p className="text-sm text-muted-foreground mt-3">O Gemini esta pensando na estrategia...</p>
          </CardContent>
        </Card>
      )}

      {result && <PostResult result={result} />}
    </div>
  )
}
