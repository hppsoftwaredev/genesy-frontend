import React, { useEffect } from "react";
import { FiTwitter } from "react-icons/fi";
import LinkWithSearchParams from "../LinkWithSearchParams";
import { SvgFooter } from "../../assets";
const Footer = () => {
  return (
    <div className=" bg-black">
      <div className=" text-white flex justify-between py-12 h-60 max-w-[1024px] mx-auto sm:px-8 lg:px-0 text-[12px]">
        <div className="flex flex-col justify-between">
          <LinkWithSearchParams
            to={{
              pathname: "/",
            }}
            className="-ml-[9px] -mt-[14px]"
          >
            <SvgFooter className="w-[200px] h-[100px] text-white " />
          </LinkWithSearchParams>

          <div className="">
            <a
              href="https://docs.google.com/forms/d/1OnkPdYiERITcu_95VaD-jAp-IDzHvGtEBcAeTusTDYM/edit"
              target="_blank"
              rel="noopener noreferrer"
            >
              ARTISTS APPLICATION
            </a>
          </div>
        </div>
        <div className="flex flex-col justify-between text-right">
          <div className="flex flex-col gap-4">
            <LinkWithSearchParams
              to={{
                pathname: "/faq",
              }}
            >
              FAQ
            </LinkWithSearchParams>
            <LinkWithSearchParams
              to={{
                pathname: "/terms",
              }}
            >
              Terms and conditions
            </LinkWithSearchParams>
            <a href="mailto: GM@somethingrare.xyz">GM@somethingrare.xyz</a>
          </div>

          <div className="flex flex-col gap-4">
            <div>FOLLOW US</div>
            <a
              href="https://twitter.com/_somethingrare"
              target="_blank"
              rel="noopener noreferrer"
              className="flex justify-end"
            >
              <FiTwitter />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Footer;
