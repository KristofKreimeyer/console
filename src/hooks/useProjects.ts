import { useQuery } from "@tanstack/react-query";

export const useProjects = () => {
  return useQuery({
    queryKey: ["projects"],
    queryFn: async () => {
      const response = await fetch("/projects.json");
      if (!response.ok) throw new Error("Unable to fetch projects.");
      return await response.json();
    },
  });
};
