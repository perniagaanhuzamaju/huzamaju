import type { Lang } from "@/lib/i18n";

/** Shared copy for the architecture & interior design offering. Process and deliverables only, no invented figures. */
export const DESIGN_STEPS = {
  ms: [
    ["Taklimat & lawatan tapak", "Kami dengar keperluan, bajet dan cita rasa anda, kemudian ukur tapak."],
    ["Konsep & susun atur", "Pelan susun atur dan arah reka bentuk untuk anda pilih dan pinda."],
    ["Visual 3D & bahan", "Rupa sebenar ruang dalam 3D, dengan pilihan warna, bahan dan kemasan."],
    ["Lukisan kerja & kelulusan", "Lukisan terperinci, sebut harga bina dan serahan pelan ke PBT bila perlu."],
    ["Bina & serah", "Pasukan HUZA MAJU membina ikut reka bentuk yang sama, hingga serah kunci."],
  ],
  en: [
    ["Brief & site visit", "We listen to your needs, budget and taste, then measure the site."],
    ["Concept & layout", "Layout plans and a design direction for you to choose and refine."],
    ["3D visuals & materials", "The real look of the space in 3D, with colour, material and finish options."],
    ["Working drawings & approval", "Detailed drawings, a build quotation and council plan submission when needed."],
    ["Build & handover", "The HUZA MAJU team builds to the same design, through to handover."],
  ],
} satisfies Record<Lang, [string, string][]>;

export const DESIGN_DELIVERABLES = {
  ms: ["Pelan lantai & susun atur", "Pandangan & keratan", "Visual 3D luaran & dalaman", "Pelan siling & lampu", "Pelan elektrik & paip", "Lukisan kabinet & perabot terbina", "Jadual bahan & kemasan", "Serahan pelan ke PBT"],
  en: ["Floor & layout plans", "Elevations & sections", "Exterior & interior 3D visuals", "Ceiling & lighting plans", "Electrical & plumbing plans", "Cabinet & built-in joinery drawings", "Material & finish schedule", "Council plan submission"],
} satisfies Record<Lang, string[]>;

export const DESIGN_PACKAGES = {
  ms: [
    ["Konsep sahaja", "Susun atur dan visual 3D untuk anda lihat dan rancang bajet."],
    ["Reka bentuk penuh", "Lukisan kerja lengkap dan jadual bahan, sedia untuk dibina."],
    ["Reka & bina", "Reka bentuk, kelulusan dan pembinaan dalam satu kontrak dengan HUZA MAJU."],
  ],
  en: [
    ["Concept only", "Layout and 3D visuals for you to see and plan the budget."],
    ["Full design", "Complete working drawings and a material schedule, ready to build."],
    ["Design & build", "Design, approvals and construction in one contract with HUZA MAJU."],
  ],
} satisfies Record<Lang, [string, string][]>;
