import React from "react";
import './textimage.scss'
import Timage from '../../../assets/images/text-D8Mq96gN.svg'
import text from '../../../assets/images/mobile-text-OkR3ZQcA.svg'
export default function TextImageSection(){
    return(
        <div class='text-img'>
            <a>
                <img src={Timage} alt="Timage"/>
            </a>
            <div class='sec-image'>
                <img src={text} alt="text"/>
            </div>
        </div>
    )
}