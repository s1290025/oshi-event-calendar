import { auth, signIn, signOut } from "@/auth";

export default async function Page() {
  const session = await auth();

  return (
    <main style={{ padding: 24 }}>
      <h1>推しベントカレンダー</h1>

      {!session ? (
        <form
          action={async () => {
            "use server";
            await signIn("google");
          }}
        >
          <button type="submit">Googleでログイン</button>
        </form>
      ) : (
        <>
          <p>ログイン中：{session.user?.email}</p>
          <form
            action={async () => {
              "use server";
              await signOut();
            }}
          >
            <button type="submit">ログアウト</button>
          </form>
        </>
      )}
    </main>
  );
}