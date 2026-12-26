type ErrorMessageProps = {
  message: string;
};

// Shows an error from the server. Renders nothing when there is no message.
export default function ErrorMessage({ message }: ErrorMessageProps) {
  if (!message) {
    return null;
  }

  return (
    <p
      role="alert"
      className="rounded-2xl border border-pop/30 bg-pop/10 px-4 py-3 text-sm text-orange-200"
    >
      {message}
    </p>
  );
}
