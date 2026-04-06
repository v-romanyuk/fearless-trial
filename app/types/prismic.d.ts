import type {
  ImageField,
  KeyTextField,
  RichTextField,
  Slice,
  SliceZone,
  GroupField,
  PrismicDocument
} from '@prismicio/client'

declare global {
  type TApproachSlice = Slice<'approach', {
    eyebrow: KeyTextField
    heading: RichTextField
    intro: RichTextField
  }, {
    card_icon: ImageField | null
    card_title: KeyTextField
    card_body: RichTextField
  }>

  type TOutcomesSlice = Slice<'outcomes', {
    eyebrow: KeyTextField
    heading: RichTextField
  }, {
    stat_value: KeyTextField
    stat_label: KeyTextField
    stat_description: RichTextField
  }>

  type TQuoteBlockSlice = Slice<'quote_block', {
    quote: RichTextField
    attribution_name: KeyTextField
    attribution_title: KeyTextField
  }, Record<string, never>>

  type TCaseStudySlice = TApproachSlice | TOutcomesSlice | TQuoteBlockSlice

  type TCaseStudyDocument = PrismicDocument<{
    title: RichTextField
    agency: KeyTextField
    hero_summary: RichTextField
    hero_image: ImageField
    market: KeyTextField
    hero_stats: GroupField
    stat_value: KeyTextField
    stat_label: KeyTextField
    contract_info: KeyTextField
    naics_codes: KeyTextField
    trust_level: KeyTextField
    contract_vehicles: KeyTextField
    timeline: KeyTextField
    parent_agency: KeyTextField
    team_size: KeyTextField
    service_lines: GroupField<{ service_line: KeyTextField }>
    solutions: GroupField<{ solution: KeyTextField }>
    capabilities: GroupField
    playbooks: GroupField<{ playbook: KeyTextField }>
    divisions: GroupField
    partners: GroupField
    body: SliceZone<TCaseStudySlice>
  }, 'case_study'>
}

export {}
