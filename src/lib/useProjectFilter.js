import { useMatch, useSearchParams } from "react-router-dom";
import { projectCategories } from "@/data";

export function useProjectFilter() {
  const onProjectsPage = useMatch("/projects");
  const [searchParams] = useSearchParams();
  const category = searchParams.get("category");
  const selectedCategory =
    projectCategories.find(({ value }) => value === category)?.value ?? "";

  function projectsLink(value = "") {
    const next = new URLSearchParams(onProjectsPage ? searchParams : undefined);
    if (value) {
      next.set("category", value);
    } else {
      next.delete("category");
    }
    return { pathname: "/projects", search: next.toString() };
  }

  return { selectedCategory: onProjectsPage ? selectedCategory : null, projectsLink };
}
