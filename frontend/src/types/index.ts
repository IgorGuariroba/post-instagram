export interface BrandFormData {
  nome: string
  nicho: string
  produto: string
  publico: string
  objetivo_geral: string
  observacoes: string
  valores: string
  tom_de_voz: string
  cores_primaria: string
  cores_secundaria: string
}

export interface PostGenerateParams {
  marca: string
  objetivo: string
  metodo: string
}

export interface PostGenerateResult {
  legenda: string
  image_url: string | null
  error: string | null
}
