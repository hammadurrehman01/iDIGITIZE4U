import { redirect } from "next/navigation";

function Page({ params }) {
  return redirect(`/register?refer=${params.id}`);
}

export default Page;
