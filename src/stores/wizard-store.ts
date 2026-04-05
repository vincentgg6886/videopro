import { create } from "zustand"

interface WizardState {
  // Step 1: Product
  productCategory: string
  productName: string
  sellingPoints: string[]
  targetAudience: string
  analyzed: boolean

  // Step 2: Settings
  adScene: string
  duration: number
  aspectRatio: string
  style: string

  // Step 3: Character
  characterMode: "ai" | "custom"
  selectedCharId: string | null
  characterDesc: string

  // Step 4: Branding
  logoUploaded: boolean
  primaryColor: string
  secondaryColor: string
  slogan: string
  promoText: string

  // Actions
  setProduct: (data: Partial<Pick<WizardState, "productCategory" | "productName" | "sellingPoints" | "targetAudience" | "analyzed">>) => void
  setSettings: (data: Partial<Pick<WizardState, "adScene" | "duration" | "aspectRatio" | "style">>) => void
  setCharacter: (data: Partial<Pick<WizardState, "characterMode" | "selectedCharId" | "characterDesc">>) => void
  setBranding: (data: Partial<Pick<WizardState, "logoUploaded" | "primaryColor" | "secondaryColor" | "slogan" | "promoText">>) => void
  reset: () => void
}

const initialState = {
  productCategory: "",
  productName: "",
  sellingPoints: [],
  targetAudience: "",
  analyzed: false,
  adScene: "elevator",
  duration: 15,
  aspectRatio: "9:16",
  style: "premium",
  characterMode: "ai" as const,
  selectedCharId: "1",
  characterDesc: "",
  logoUploaded: false,
  primaryColor: "#6366F1",
  secondaryColor: "#8B5CF6",
  slogan: "",
  promoText: "",
}

export const useWizardStore = create<WizardState>((set) => ({
  ...initialState,
  setProduct: (data) => set(data),
  setSettings: (data) => set(data),
  setCharacter: (data) => set(data),
  setBranding: (data) => set(data),
  reset: () => set(initialState),
}))

export function useWizardReset() {
  return useWizardStore((state) => state.reset)
}
