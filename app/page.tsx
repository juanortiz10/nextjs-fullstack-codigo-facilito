import HomeworkList from "@/components/List";
import MyHomeworks from "@/components/MyHomeworks";
import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";

export default async function Home() {
  const supabase = await createClient();
  const { data, error } = await supabase.auth.getClaims();

  if (error || !data?.claims?.sub) {
    redirect("/login");
  }

  return (
    <div className="flex flex-1 flex-col items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex w-full flex-1 flex-col items-center justify-center bg-white dark:bg-black">
        <MyHomeworks>
          <HomeworkList />
        </MyHomeworks>
      </main>
    </div>
  );
}
