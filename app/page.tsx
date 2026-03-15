import { signOut } from "./login/actions";

export default function Home() {
  return (
    <form>
      <button formAction={signOut}>ログアウト</button>
    </form>
  );
}