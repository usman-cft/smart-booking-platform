import { useState } from "react";
import type { FormEvent } from "react";
import { Link, useNavigate } from "react-router";
import AuthLayout from "../components/AuthLayout";
import ErrorMessage from "../components/ErrorMessage";
import PrimaryButton from "../components/PrimaryButton";
import TextField from "../components/TextField";
import { useAuth } from "../hooks/useAuth";

export default function RegisterPage() {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setLoading(true);

    try {
      await register(name, email, password);
      navigate("/"); // account created and logged in: go to the home screen
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  }

  return (
    <AuthLayout
      footer={
        <>
          Already have an account?{" "}
          <Link
            to="/login"
            className="font-semibold text-white underline decoration-pop decoration-2 underline-offset-4"
          >
            Log in
          </Link>
        </>
      }
    >
      <form onSubmit={handleSubmit} className="space-y-7 [@media(max-height:820px)]:space-y-5 [@media(max-height:700px)]:space-y-3">
        <TextField
          id="name"
          label="Name"
          autoComplete="name"
          placeholder="Your name"
          value={name}
          onChange={setName}
        />
        <TextField
          id="email"
          label="Email"
          type="email"
          autoComplete="email"
          placeholder="you@example.com"
          value={email}
          onChange={setEmail}
        />
        <TextField
          id="password"
          label="Password"
          type="password"
          autoComplete="new-password"
          placeholder="At least 6 characters"
          minLength={6}
          value={password}
          onChange={setPassword}
        />

        <ErrorMessage message={error} />

        <PrimaryButton loading={loading} loadingText="Creating account...">
          Create account
        </PrimaryButton>
      </form>
    </AuthLayout>
  );
}
