export interface Publication {
  id: number;
  year: number;
  title: string;
  journal: string;
  link: string;
}

export const publicationsData: Publication[] = [
  {
    id: 1, year: 2023,
    title: 'A mitotic NADPH upsurge promotes chromosome segregation and tumour progression in aneuploid cancer cells',
    journal: 'Nature Metabolism',
    link: '',
  },
  {
    id: 2, year: 2023,
    title: 'Review: Predictive approaches to breast cancer risk',
    journal: 'Heliyon',
    link: '',
  },
  {
    id: 3, year: 2023,
    title: 'Realizing the potential of exploiting human IPSCs and their derivatives in research of Down syndrome',
    journal: 'BIOCELL',
    link: '',
  },
  {
    id: 4, year: 2023,
    title: 'Abstract LB B19: Utilizing genome-informed modeling to assess CDK4/6 inhibitor response in breast cancer patients, simulate c.....',
    journal: 'Molecular Cancer Therapeutics',
    link: '',
  },
  {
    id: 5, year: 2023,
    title: 'Integrative Drug Discovery Platform: A Modular Approach for Efficient and Automated Virtual Screening',
    journal: '2023 IEEE International Conference on Bioinformatics and Biomedicine (BIBM)',
    link: '',
  },
  {
    id: 6, year: 2021,
    title: 'Energy restriction causes metaphase delay and chromosome mis-segregation in cancer cells',
    journal: 'Cell Cycle',
    link: '',
  },
  {
    id: 7, year: 2021,
    title: 'Peritoneal Metastasis After Treated With Abemaciclib Plus Fulvestrant for Metastatic Invasive Lobular Breast Cancer: A Case Rep....',
    journal: 'Front Endocrinol (Lausanne)',
    link: '',
  },
  {
    id: 8, year: 2021,
    title: 'Abstract PS8-29: Rare variants in the germline genome holistically determine receptor-independent Her2 signaling pathway acti...',
    journal: 'Cancer Research',
    link: '',
  },
];
