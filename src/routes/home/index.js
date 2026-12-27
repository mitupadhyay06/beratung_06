import React from "react";
import HeroSection from "./heroSection";
import TextImageSection from "./textImage";
import ImageTextBoxSection from "./imageTextBoxSection";
import TextBoxContentSection from "./textBoxContentSection";
import UberUnsSection from "./ÜberUnsSection";
import LeistungenSection from "./leistungenSection";
import WusstestduSection from "./wusstestduSection";
import UnserTeamSection from "./unserTeamSection";
export default function HomeSection(){
    return(
        <div>
            <HeroSection/>
            <TextImageSection/>
            <ImageTextBoxSection/>
            <TextBoxContentSection/>
            <UberUnsSection/>
            <LeistungenSection/>
            <WusstestduSection/>
            <UnserTeamSection/>
        </div>
    )
}