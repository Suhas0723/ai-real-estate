import { NavLink, useNavigate } from "react-router-dom";
import { Card, Input, Label, Button } from "../components/ui.jsx";

export default function Signup() {
  const nav = useNavigate();

  function onSubmit(e) {
    e.preventDefault();
    // TODO: call your Flask signup endpoint
    nav("/search");
  }

  return (
    <div className="mx-auto max-w-md">
      <Card>
        <h2 className="text-xl font-bold">Create your account</h2>
        <p className="mt-1 text-sm text-white/65">
          Save favorites, get vibe matches, and generate microinsights.
        </p>

        <form onSubmit={onSubmit} className="mt-6 space-y-4">
          <div>
            <Label>Name</Label>
            <Input placeholder="Suhas" required />
          </div>
          <div>
            <Label>Email</Label>
            <Input type="email" placeholder="you@example.com" required />
          </div>
          <div>
            <Label>Password</Label>
            <Input type="password" placeholder="••••••••" required />
          </div>

          <Button className="w-full" type="submit">
            Sign up
          </Button>
        </form>

        <div className="mt-4 text-sm text-white/65">
          Already have an account?{" "}
          <NavLink to="/login" className="text-white underline underline-offset-4">
            Log in
          </NavLink>
        </div>
      </Card>
    </div>
  );
}
