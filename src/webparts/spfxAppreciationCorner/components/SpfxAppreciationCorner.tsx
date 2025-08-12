"use client";
import { Image } from "antd";
//import React from "react";
import { Carousel } from "antd";
import "./NewStyles.scss";
import { IEmployeeAwardsProps } from "./ISpfxAppreciationCornerProps";

export default function EmployeeAwards({
  employeeAwards,
  baseUrl,
  title,
  viewMore,
  awardText,
}: IEmployeeAwardsProps) {
  const chunkItems = (items: any[], size: number) => {
    const chunked = [];
    for (let i = 0; i < items.length; i += size) {
      chunked.push(items.slice(i, i + size));
    }
    return chunked;
  };

  const onChange = (currentSlide: number) => {
    console.log(currentSlide);
  };

  const slides = chunkItems(employeeAwards, 3);
  return (
    <div className="white-card new-joiners-outer apppr_corner">
      <div className="cmn_header_tit dis_flex">
        <h3 className="font_bold">{title || "Appreciation"}</h3>
      </div>

      <Carousel afterChange={onChange}>
        {slides.map((group, index) => (
          <div key={index} className="joiners-outer-sec dis_flex">
            {group.map((emp, idx) => (
              <div key={idx} className="joiners-outer dis_flex">
                <Image
                  src={emp.Image}
                  alt={emp.Title || emp.EmployeeName}
                  width={80}
                  height={80}
                />

                <div className="joiners-con">
                  {emp.AppreciationType === "Award" ? (
                    <>
                      <h4 className="font-bold">{emp.EmployeeName}</h4>
                      <h5 className="font-bold">
                        {emp.Department?.toUpperCase()}
                      </h5>
                      <h6>
                        {awardText} {emp.Award}
                      </h6>
                    </>
                  ) : (
                    <>
                      <h4 className="font-bold">{emp.Title}</h4>
                      <p>{emp.Description}</p>
                    </>
                  )}
                </div>
              </div>
            ))}
          </div>
        ))}
      </Carousel>
    </div>
  );
}
