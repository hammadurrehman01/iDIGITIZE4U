import FilteredBlogs from "@/components/main/filteredBlogs/FilteredBlogs";

export const metadata = {
  title: "Search",
  description: "Search Bar",
};

const page = async ({ params, searchParams }) => {
  const query = await searchParams.query;

  return <FilteredBlogs q={query} />;
};

export default page;
