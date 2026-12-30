export type PharmaceuticsType = {
  id: string;
  code: string;
  emdexCode: string | null;
  pnCode: string | null;
  genericKey: string | null;
  genericCode: string | null;
  genericName: string | null;
  genericResolution: string | null;
  clinicalName: string | null;
  brandNames: string | null;
  drugClass: string | null;
  bodySystem: string | null;
  formulations: string | null;
  dosageForms: string | null;
  section: string | null;
  nemlCode: string | null;
  source: string | null;
  chemicalConstituents: string | null;
  pharmacology: string | null;
  commonGenericName: string | null;
  // Clinical monograph
  indications: string | null;
  contraindications: string | null;
  precautions: string | null;
  warnings: string | null;
  mechanismOfAction: string | null;
  adverseEffects: string | null;
  drugInteractions: string | null;
  ivIncompatibilities: string | null;
  foodInteractions: string | null;
  traditionalMedicineEffects: string | null;
  // Dosing
  dosage: string | null;
  appendixDosages: string | null;
  dosePerAgeRange: string | null;
  dosePerWeightRange: string | null;
  missedDose: string | null;
  // Patient variables
  bodyWeightAndAge: string | null;
  physiologicalVariables: string | null;
  pharmacokineticVariables: string | null;
  diseaseVariables: string | null;
  environmentalVariables: string | null;
  extremesOfAge: string | null;
  intercurrentIllness: string | null;
  // Adherence & prescribing
  adherenceInfo: string | null;
  prescriptionReasons: string | null;
  recommendations: string | null;
  generalDrugUse: string | null;
  patientCounseling: string | null;
  nursingConsiderations: string | null;
  recommendedLabel: string | null;
  // Regulatory
  isControlledSubstance: boolean;
  // Appendices
  pregnancyEffects: string | null;
  breastfeedingEffects: string | null;
  interactiveEffects: string | null;
  renalImpairment: string | null;
  hepaticImpairment: string | null;
  perioperativeEffects: string | null;
  pregnancyCategory: string | null;
  boxedWarnings: string[] | null;
  fdaIndications: string[] | null;
  // Chemistry & external identifiers
  rxcui: string | null;
  pubchemCid: string | null;
  molecularFormula: string | null;
  molecularWeight: string | null;
  iupacName: string | null;
  // Provenance / canonical mapping
  ingredients: string[] | null;
  fieldProvenance: Record<string, string> | null;
  sources: string[] | null;
  aliasResolutions: Array<Record<string, unknown>> | null;
  // Timestamps
  createdAt: string;
  updatedAt: string;
  deletedAt: string | null;
};

export type DrugClassificationType = {
  id: string;
  code: string;
  type: string;
  name: string;
};

export type GenericProductType = {
  id: string;
  code: string;
  name: string;
  /** Compatibility projections derived from classifications; not stored columns. */
  therapeuticClass: string | null;
  pharmaceuticalClass: string | null;
  dosageForm: string | null;
  strength: string | null;
  /** GP base UOM business code; used when creating a commercial item. */
  uomCode: string | null;
  source: string | null;
  strengthValue: string | null;
  strengthUnit: string | null;
  components: DrugComponentType[];
  generalUse: string | null;
  adultDosage: string | null;
  pediatricDosage: string | null;
  appendixDosages: string | null;
  emdexCode: string | null;
  atcCode: string | null;
  ndfGenericCode: string | null;
  genericDrug: GenericDrugType | null;
  classifications: DrugClassificationType[];
  /** IDs are the classification foreign keys stored in generic_product_classifications. */
  classificationIds: string[];
  isPrescriptionRequired: boolean;
  isControlledSubstance: boolean;
  pharmaceutics: PharmaceuticsType | null;
  createdAt: string;
  updatedAt: string;
  deletedAt: string | null;
};

export type GenericDrugType = {
  id: string;
  code: string;
  name: string;
  /** Compatibility projections derived from classifications; not stored columns. */
  genericClass: string | null;
  pharmaceuticalClass: string | null;
  atcCode: string | null;
  source: string | null;
  profileType: string | null;
  provenanceSource: string[] | null;
  ingredients: DrugComponentType[];
  classifications: DrugClassificationType[];
  createdAt: string;
  updatedAt: string;
  deletedAt: string | null;
};

export type DrugComponentType = {
  id: string;
  name: string;
  unii: string | null;
  cas: string | null;
  inchikey: string | null;
  pubchemCid: string | null;
  molecularFormula: string | null;
  molecularWeight: string | null;
  iupacName: string | null;
  canonicalSmiles: string | null;
  substanceType: string | null;
  synonyms: string[] | null;
  taxonomy: Record<string, unknown> | null;
  provenanceSource: string[] | null;
  provenance: Record<string, unknown> | null;
  createdAt: string;
  updatedAt: string;
  deletedAt: string | null;
};

export type FormulationType = {
  id: string;
  code: string;
  name: string;
  description: string | null;
  createdAt: string;
  updatedAt: string;
  deletedAt: string | null;
};

export type DosageFormType = {
  id: string;
  code: string;
  name: string;
  description: string | null;
  createdAt: string;
  updatedAt: string;
  deletedAt: string | null;
};

export type ManufacturerType = {
  id: string;
  code: string;
  name: string;
  country: string | null;
  phone: string | null;
  email: string | null;
  website: string | null;
  address: string | null;
  normalizedName: string | null;
  aliases: string[] | null;
  applicantIds: string[] | null;
  manufacturerIds: string[] | null;
  mergedCodes: string[] | null;
  nProducts: number | null;
  isManufacturer: boolean | null;
  isApplicant: boolean | null;
  nafdacSources: string | null;
  seedCode: string | null;
  seedName: string | null;
  seedMatchMethod: string | null;
  distributor: string[] | null;
  sources: string[] | null;
  createdAt: string;
  updatedAt: string;
  deletedAt: string | null;
};
