import { NavLink, useNavigate } from "react-router-dom";
import { Card, Input, Label, Button } from "../components/ui.jsx";

export default function Login() {
  const nav = useNavigate();

  function onSubmit(e) {
    e.preventDefault();
    // TODO: call your Flask auth endpoint, store token
    nav("/search");
  }

  return (
    <div className="mx-auto max-w-md">
      <Card>
        <h2 className="text-xl font-bold">Welcome back</h2>
        <p className="mt-1 text-sm text-white/65">
          Log in to save homes and get personalized matches.
        </p>

        <form onSubmit={onSubmit} className="mt-6 space-y-4">
          <div>
            <Label>Email</Label>
            <Input type="email" placeholder="you@example.com" required />
          </div>
          <div>
            <Label>Password</Label>
            <Input type="password" placeholder="••••••••" required />
          </div>

          <Button className="w-full" type="submit">
            Log in
          </Button>
        </form>

        <div className="mt-4 text-sm text-white/65">
          No account?{" "}
          <NavLink to="/signup" className="text-white underline underline-offset-4">
            Sign up
          </NavLink>
        </div>
      </Card>
    </div>
  );
}
