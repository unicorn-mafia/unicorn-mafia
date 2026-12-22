"use client";

import { useState, useEffect } from "react";
import posthog from "posthog-js";
import LogoTile, { TILE_GRID } from "../_components/logo-tile/logo-tile";
import PageHeader from "../_components/page/page-header";
import { loadCompaniesData } from "../_lib/companies-data";
import type { CompanyWithCategory } from "../_types/companies";

export default function Companies() {
  const [companies, setCompanies] = useState<CompanyWithCategory[] | null>(
    null,
  );
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    loadCompaniesData()
      .then((data) => {
        const all = data.categories.flatMap((category) =>
          category.companies.map((company) => ({
            ...company,
            categoryName: category.name,
          })),
        );
        // Random order for fairness, with the "Add yours" tile always last
        setCompanies([
          ...all
            .filter((c) => c.name !== "Add yours")
            .sort(() => Math.random() - 0.5),
          ...all.filter((c) => c.name === "Add yours"),
        ]);
      })
      .catch((error) => {
        console.error("Failed to load companies data:", error);
        setFailed(true);
      });
  }, []);

  return (
    <div className="wrap page">
      <PageHeader title="Companies">
        <p>Founded or run by our members.</p>
      </PageHeader>

      {failed ? (
        <div className="grid gap-6 rounded-tile bg-fog p-6 md:p-12">
          <h2 className="bit-m">Companies didn&apos;t load</h2>
          <p>Check your connection, then reload the page.</p>
        </div>
      ) : companies ? (
        <section aria-label="Companies" className={TILE_GRID}>
          {companies.map((company) => (
            <LogoTile
              key={`${company.categoryName}-${company.name}`}
              name={company.name}
              href={company.website_url}
              fallbackLogo={
                company.name === "Add yours" ? undefined : company.logo_url
              }
              onClick={() =>
                posthog.capture("company_card_clicked", {
                  company_name: company.name,
                  category: company.categoryName,
                  website_url: company.website_url,
                })
              }
            />
          ))}
        </section>
      ) : (
        <div role="status" aria-label="Loading companies" className={TILE_GRID}>
          {[...Array(12)].map((_, i) => (
            <div
              key={i}
              className="cut h-32 animate-pulse bg-fog tab:h-42 motion-reduce:animate-none"
            />
          ))}
        </div>
      )}
    </div>
  );
}
