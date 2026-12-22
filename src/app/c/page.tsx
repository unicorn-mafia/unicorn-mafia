"use client";

import { useState, useEffect } from "react";
import { CompanyCard } from "../_components/companies/company-card";
import PageHeader from "../_components/page/page-header";
import { loadCompaniesData } from "../_lib/companies-data";
import type { CompanyWithCategory } from "../_types/companies";

const GRID =
  "grid grid-cols-2 gap-2 sm:grid-cols-3 md:grid-cols-4 md:gap-4 wide:grid-cols-6";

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
        // Random order for fairness, with the "Add yours" tile always first
        setCompanies([
          ...all.filter((c) => c.name === "Add yours"),
          ...all
            .filter((c) => c.name !== "Add yours")
            .sort(() => Math.random() - 0.5),
        ]);
      })
      .catch((error) => {
        console.error("Failed to load companies data:", error);
        setFailed(true);
      });
  }, []);

  return (
    <div className="grid gap-16 px-4 md:px-8">
      <PageHeader title="Member companies">
        <p>
          Companies founded, co-founded, or where mafia members hold key
          positions.
        </p>
      </PageHeader>

      {failed ? (
        <div className="grid gap-6 rounded-tile bg-fog p-6 md:p-12">
          <h2 className="bit-m">Companies didn&apos;t load</h2>
          <p>Check your connection, then reload the page.</p>
        </div>
      ) : companies ? (
        <section aria-label="Companies" className={GRID}>
          {companies.map((company) => (
            <CompanyCard
              key={`${company.categoryName}-${company.name}`}
              company={company}
            />
          ))}
        </section>
      ) : (
        <div role="status" aria-label="Loading companies" className={GRID}>
          {[...Array(12)].map((_, i) => (
            <div
              key={i}
              className="aspect-square animate-pulse rounded-tile bg-fog motion-reduce:animate-none"
            />
          ))}
        </div>
      )}
    </div>
  );
}
