export enum BiologicalSexEnum {
  Masc = 0,
  Fem = 1
}

export enum MaritalStatusEnum {
  Single = 0,
  Married = 1,
  Separated = 2,
  Divorced = 3,
  Widowed = 4
}

export enum RecommendationEnum {
  Doctor = 0,
  Physiotherapist = 1,
  PhysicalEducationTeacher = 2,
  OccupationalTherapist = 3
}

export enum EducationLevelEnum {
  None = 0,
  Preschool = 1,
  ElementarySchool = 2,
  MiddleSchool = 3,
  HighSchool = 4,
  TechnicalCourse = 5,
  AssociateDegree = 6,
  BachelorDegree = 7,
  PostGraduate = 8,
  MasterDegree = 9,
  DoctorateDegree = 10,
  PostDoctorate = 11
}

export enum StatusEnum {
  Reception = 0,
  WellbeingConsultation = 1,
  Training = 2,
  Treatment = 3,
  MedicalRelease = 4,
  Death = 5
}

export const StatusEnumDescriptions: { [key in StatusEnum]: string } = {
  [StatusEnum.Reception]: '🤝 Acolhimento',
  [StatusEnum.WellbeingConsultation]: '🩺 Consulta do Bem Estar',
  [StatusEnum.Training]: '🏋️‍♂️ Treinamento',
  [StatusEnum.Treatment]: '💊 Tratamento',
  [StatusEnum.MedicalRelease]: '✅ Alta',
  [StatusEnum.Death]: '🕊️ Óbito'
};

export enum ClassificationEnum {
  Red = 0,
  Yellow = 1,
  Green = 2,
  Blue = 3
}

export const BiologicalSexEnumDescriptions = [
  { value: BiologicalSexEnum.Masc, description: 'Masculino' },
  { value: BiologicalSexEnum.Fem, description: 'Feminino' }
];

export const MaritalStatusEnumDescriptions = [
  { value: MaritalStatusEnum.Single, description: 'Solteiro' },
  { value: MaritalStatusEnum.Married, description: 'Casado' },
  { value: MaritalStatusEnum.Separated, description: 'Separado' },
  { value: MaritalStatusEnum.Divorced, description: 'Divorciado' },
  { value: MaritalStatusEnum.Widowed, description: 'Viúvo' }
];

export const RecommendationEnumDescriptions = [
  { value: RecommendationEnum.Doctor, description: 'Médico' },
  { value: RecommendationEnum.Physiotherapist, description: 'Fisioterapeuta' },
  { value: RecommendationEnum.PhysicalEducationTeacher, description: 'Professor de Educação Física' },
  { value: RecommendationEnum.OccupationalTherapist, description: 'Terapeuta Ocupacional' }
];

export const EducationLevelEnumDescriptions = [
  { value: EducationLevelEnum.None, description: 'Nenhuma' },
  { value: EducationLevelEnum.Preschool, description: 'Pré-escola' },
  { value: EducationLevelEnum.ElementarySchool, description: 'Ensino Fundamental' },
  { value: EducationLevelEnum.MiddleSchool, description: 'Ensino Médio (Fundamental II)' },
  { value: EducationLevelEnum.HighSchool, description: 'Ensino Médio' },
  { value: EducationLevelEnum.TechnicalCourse, description: 'Curso Técnico' },
  { value: EducationLevelEnum.AssociateDegree, description: 'Tecnólogo' },
  { value: EducationLevelEnum.BachelorDegree, description: 'Graduação (Bacharelado)' },
  { value: EducationLevelEnum.PostGraduate, description: 'Pós-graduação' },
  { value: EducationLevelEnum.MasterDegree, description: 'Mestrado' },
  { value: EducationLevelEnum.DoctorateDegree, description: 'Doutorado' },
  { value: EducationLevelEnum.PostDoctorate, description: 'Pós-Doutorado' }
];

export const StatusClientEnumDescriptions = [
  { value: StatusEnum.Reception, description: '🤝Acolhimento' },              
  { value: StatusEnum.WellbeingConsultation, description: '🩺 Consulta do Bem Estar' }, 
  { value: StatusEnum.Training, description: '🏋️‍♂️ Treinamento'},             
  { value: StatusEnum.Treatment, description: '💊 Tratamento'},                 
  { value: StatusEnum.MedicalRelease, description: '✅ Alta'},                  
  { value: StatusEnum.Death, description: '🕊️ Óbito' }   
];


export const ClassificationEnumDescriptions = [
  { value: ClassificationEnum.Red, description: '🔴 Vermelho' },
  { value: ClassificationEnum.Yellow, description: '🟡 Amarelo' },
  { value: ClassificationEnum.Green, description: '🟢 Verde' },
  { value: ClassificationEnum.Blue, description: '🔵 Azul' }
];


