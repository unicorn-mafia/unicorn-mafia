"use client";

import Image from "next/image";
import posthog from "posthog-js";
import { cn } from "@/lib/utils";
import type { CompanyWithCategory } from "../../_types/companies";

const TILE =
  "group flex aspect-square flex-col rounded-tile p-4 focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-black";

export function CompanyCard({ company }: { company: CompanyWithCategory }) {
  const addYours = company.name === "Add yours";
  return (
    <a
      href={company.website_url}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        TILE,
        addYours
          ? "justify-between bg-horn-purple text-white md:p-6"
          : "bg-fog hover:bg-fog-deep",
      )}
      onClick={() =>
        posthog.capture("company_card_clicked", {
          company_name: company.name,
          category: company.categoryName,
          website_url: company.website_url,
        })
      }
    >
      {addYours ? (
        <>
          <h2 className="bit-m">Add yours</h2>
          <p className="text-[15px] leading-5">Open a pull request on GitHub</p>
        </>
      ) : (
        <>
          <div className="flex min-h-0 flex-1 items-center justify-center">
            {/* Multiply hides the white background some logos have */}
            <div className="relative h-10 w-32 max-w-full mix-blend-multiply">
              <Image
                src={company.logo_url}
                alt=""
                fill
                sizes="256px"
                unoptimized={company.logo_url.startsWith("http")}
                className={cn(
                  "object-contain grayscale transition-[filter] group-hover:grayscale-0",
                  company.logo_url.includes("favicon") && "brightness-0",
                )}
                onError={(e) => {
                  e.currentTarget.src = "/companies/placeholder-logo.svg";
                }}
              />
            </div>
          </div>
          <h2 className="truncate text-center text-sm leading-4 font-medium">
            {company.name}
          </h2>
        </>
      )}
    </a>
  );
}
