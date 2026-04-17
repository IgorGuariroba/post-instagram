import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { Alert } from "@/components/ui/alert"
import type { BrandFormData } from "@/types"

interface StepProps {
  data: BrandFormData
  onChange: (data: BrandFormData) => void
}

const fields: { key: keyof BrandFormData; label: string; placeholder: string; help?: string }[] = [
  { key: "nome", label: "Nome da Marca/Empresa", placeholder: "Ex: Minha Marca" },
  { key: "nicho", label: "Nicho de Mercado", placeholder: "Ex: Tecnologia, Estetica, Fitness" },
  { key: "produto", label: "Produto ou Servico Principal", placeholder: "O que voce realmente vende?", help: "Descreva seu produto ou servico principal" },
  { key: "publico", label: "Publico-Alvo", placeholder: "Quem e a pessoa que vai salvar seu post?", help: "Seja especifico sobre seu publico ideal" },
]

export default function Step1BrandDNA({ data, onChange }: StepProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-lg">
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-primary/10 text-primary text-sm">1</span>
          DNA e Mercado
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-5">
        <Alert className="border-primary/20 bg-primary/5 text-sm">
          Defina a base logica do seu negocio. Essas informacoes guiam toda a geracao de conteudo.
        </Alert>
        {fields.map(({ key, label, placeholder, help }) => (
          <div key={key} className="space-y-1.5">
            <Label htmlFor={key}>{label}</Label>
            <Input
              id={key}
              placeholder={placeholder}
              value={data[key]}
              onChange={(e) => onChange({ ...data, [key]: e.target.value })}
            />
            {help && <p className="text-xs text-muted-foreground">{help}</p>}
          </div>
        ))}
      </CardContent>
    </Card>
  )
}
