import { useQuery } from "@tanstack/react-query";

export const useBlogEntries = () => {
  return useQuery({
    queryKey: ["blogEntries"],
    queryFn: async () => {
      const response = await fetch("/blog.json");
      if (!response.ok) throw new Error("Unable to fetch blog entries.");
      return await response.json();
    },
  });
};
