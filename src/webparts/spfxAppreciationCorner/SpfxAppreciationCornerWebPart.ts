import * as React from "react";
import * as ReactDom from "react-dom";
import { BaseClientSideWebPart } from "@microsoft/sp-webpart-base";
//import { SPComponentLoader } from "@microsoft/sp-loader";
import { ApiService } from "./components/ApiService";

import EmployeeAwards from "./components/SpfxAppreciationCorner";
import { IEmployeeAwardsProps } from "./components/ISpfxAppreciationCornerProps";

export default class EmpAwardsWebPart extends BaseClientSideWebPart<IEmployeeAwardsProps> {
  protected onInit(): Promise<void> {
    return super.onInit();
  }

  public async render(): Promise<void> {
    try {
      const baseUrl = this.context.pageContext.web.absoluteUrl;
      const currentLanguage =
        this.context.pageContext.cultureInfo.currentUICultureName;

      const { title: dynamicTitle, viewMore } =
        await ApiService.fetchWebpartTitle(
          baseUrl,
          this.context.spHttpClient,
          currentLanguage
        );

      const awardText = await ApiService.fetchCommonText(
        baseUrl,
        this.context.spHttpClient,
        "Appreciation Corner",
        "Award Text",
        currentLanguage
      );

      const employeeAwards = await ApiService.fetchEmployeeAwards(
        baseUrl,
        this.context.spHttpClient
      );

      const element = React.createElement(EmployeeAwards, {
        employeeAwards,
        baseUrl,
        title: dynamicTitle,
        viewMore,
        awardText,
      });

      ReactDom.render(element, this.domElement);
    } catch (error) {
      console.error("Error rendering EmpAwardsWebPart:", error);
    }
  }
}
