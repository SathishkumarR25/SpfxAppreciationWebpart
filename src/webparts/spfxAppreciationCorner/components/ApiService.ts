import { SPHttpClient, SPHttpClientResponse } from "@microsoft/sp-http";
import { IEmployeeAward } from "./ISpfxAppreciationCornerProps";

export class ApiService {
  static async fetchEmployeeAwards(
    baseUrl: string,
    spHttpClient: SPHttpClient
  ): Promise<IEmployeeAward[]> {
    const placeholderImageUrl = `${baseUrl}/Placeholder/default%20profile%20pic.jpg`;

    const requestUrl = `${baseUrl}/_api/web/lists/getByTitle('Employee Awards')/items?$select=AppreciationType,Employee/Title,Employee/EMail,Department/Title,Category/Title,Title,AppreciationDescription,AttachmentFiles/ServerRelativeUrl,IsActive,Created&$expand=Employee,Category,Department,AttachmentFiles&$filter=IsActive eq 1&$orderby=Created desc`;

    try {
      const response: SPHttpClientResponse = await spHttpClient.get(
        requestUrl,
        SPHttpClient.configurations.v1
      );
      const data = await response.json();

      //console.log("Fetched Employee Awards & Appreciation Data (Sorted by Created Date):", data);

      return data.value.map((item: any) => {
        const firstAttachment =
          item.AttachmentFiles?.[0]?.ServerRelativeUrl || "";

        const imageExtensions = ["png", "jpg", "jpeg", "svg"];
        const isImage = firstAttachment
          ? imageExtensions.some((ext) =>
              firstAttachment.toLowerCase().endsWith(ext)
            )
          : false;

        return {
          AppreciationType: item.AppreciationType,
          EmployeeName: item.Employee?.Title || "Unknown",
          EmployeeEmail: item.Employee?.EMail || "",
          Department: item.Department?.Title || "N/A",
          Award: item.Category?.Title || "N/A",
          Title: item.Title || "Untitled",
          Description:
            item.AppreciationDescription || "No description provided",
          Image: isImage ? firstAttachment : placeholderImageUrl,
          Created: item.Created,
        };
      });
    } catch (error) {
      console.error("Error fetching Employee Awards & Appreciation:", error);
      return [];
    }
  }

  static async fetchWebpartTitle(
    baseUrl: string,
    spHttpClient: SPHttpClient,
    currentLanguage: string
  ): Promise<{ title: string; viewMore: string; readMore: string }> {
    const requestUrl = `${baseUrl}/_api/web/lists/getByTitle('Webpart Titles')/items?$filter=Title eq 'AppreciationCorner'&$select=EN_Title,AR_Title,EN_ViewAll,AR_ViewAll,EN_ReadMore,AR_ReadMore`;

    try {
      const response: SPHttpClientResponse = await spHttpClient.get(
        requestUrl,
        SPHttpClient.configurations.v1
      );
      const data = await response.json();

      if (data.value.length > 0) {
        const item = data.value[0];
        const isArabic = currentLanguage.startsWith("ar");

        return {
          title: isArabic ? item.AR_Title : item.EN_Title,
          viewMore: isArabic ? item.AR_ViewAll : item.EN_ViewAll,
          readMore: isArabic ? item.AR_ReadMore : item.EN_ReadMore,
        };
      }

      return { title: "No Title", viewMore: "View All", readMore: "Read More" };
    } catch (error) {
      console.error("Error fetching web part title:", error);
      return { title: "Error", viewMore: "View All", readMore: "Read More" };
    }
  }

  // Fetch Common Text based on Webpart Title and Message Type
  static async fetchCommonText(
    baseUrl: string,
    spHttpClient: SPHttpClient,
    webpartTitle: string,
    messageType: string,
    currentLanguage: string
  ): Promise<string> {
    const requestUrl = `${baseUrl}/_api/web/lists/getByTitle('Common Text')/items?$filter=Title eq '${webpartTitle}' and MessageType eq '${messageType}'&$select=EN_Message,AR_Message`;

    try {
      const response: SPHttpClientResponse = await spHttpClient.get(
        requestUrl,
        SPHttpClient.configurations.v1
      );
      const data = await response.json();
      //console.log(data)

      if (data.value.length > 0) {
        const item = data.value[0];
        return currentLanguage.startsWith("ar")
          ? item.AR_Message
          : item.EN_Message;
      }

      return "";
    } catch (error) {
      console.error(
        `Error fetching common text for ${webpartTitle} - ${messageType}:`,
        error
      );
      return "";
    }
  }
}
