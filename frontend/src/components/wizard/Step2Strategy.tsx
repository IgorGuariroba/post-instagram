import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { Alert } from "@/components/ui/alert"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import type { BrandFormData } from "@/types"

interface StepProps {
  data: BrandFormData
  onChange: (data: BrandFormData) => void
}

const objetivos = [
  { value: "Gerar Autoridade Tecnica", label: "Gerar Autoridade Tecnica" },
  { value: "Vender Produtos/Servicos", label: "Vender Produtos/Servicos" },
  { value: "Educar o Mercado", label: "Educar o Mercado" },
  { value: "Construir Comunidade", label: "Construir Comunidade" },
]

export default function Step2Strategy({ data, onChange }: StepProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-lg">
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-primary/10 text-primary text-sm">2</span>
          Estrategia de Negocio
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-5">
        <Alert className="border-primary/20 bg-primary/5 text-sm">
          Como o Instagram ajuda o seu negocio a lucrar? Defina objetivos claros.
        </Alert>

        <div className="space-y-1.5">
          <Label>Objetivo principal no Instagram</Label>
          <Select value={data.objetivo_geral} onValueChange={(v) => v && onChange({ ...data, objetivo_geral: v })}>
            <SelectTrigger className="w-full">
              <SelectValue placeholder="Selecione o objetivo" />
            </SelectTrigger>
            <SelectContent>
              {objetivos.map((o) => (
                <SelectItem key={o.value} value={o.value}>{o.label}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="observacoes">Proposta de Valor</Label>
          <Textarea
            id="observacoes"
            placeholder="Ex: Reduzo o custo de infraestrutura em 30%. Ajudo iniciantes a entender arquitetura de software."
            value={data.observacoes}
            onChange={(e) => onChange({ ...data, observacoes: e.target.value })}
            rows={3}
          />
          <p className="text-xs text-muted-foreground">Qual problema voce resolve? Por que deveriam seguir voce?</p>
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="valores">3 Valores / Pilares da Marca</Label>
          <Input
            id="valores"
            placeholder="Ex: Rigor, Transparencia, Velocidade"
            value={data.valores}
            onChange={(e) => onChange({ ...data, valores: e.target.value })}
          />
          <p className="text-xs text-muted-foreground">Os 3 pilares que sustentam sua marca</p>
        </div>
      </CardContent>
    </Card>
  )
}
