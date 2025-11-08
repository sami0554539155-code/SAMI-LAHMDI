
export enum CoverageStatus {
  Included = "مشمول",
  NotIncluded = "غير مشمول",
  NotFound = "غير موجود",
}

export interface Hospital {
  name: string;
  region: string | null;
  city: string | null;
  coverageA: CoverageStatus;
  coverageB: CoverageStatus;
}
