//import { WebPartContext } from "@microsoft/sp-webpart-base";

export interface IEmployeeAward {
  AppreciationType: string;
  EmployeeName?: string;
  EmployeeEmail?: string;
  Department?: string;
  Award?: string;
  Title: string;
  Description: string;
  Image: string;
}

export interface IEmployeeAwardsProps {
  employeeAwards: IEmployeeAward[];
  baseUrl: string;
  title: string;
  viewMore: string;
  awardText: string;
}
