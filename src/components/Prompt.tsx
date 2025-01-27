interface PromptProps {
  username: string;
  currentTheme: {
    yellow: string;
    white: string;
    green: string;
  } | null;
}

export default function Prompt({ username, currentTheme }: PromptProps) {
  return (
    <h2>
      <span style={{ color: currentTheme?.yellow }}>{username}</span>
      <span style={{ color: currentTheme?.white }}>@</span>
      <span style={{ color: currentTheme?.green }}>kristofkreimeyer.de</span>
      <span style={{ color: currentTheme?.white }}>:~$</span>
    </h2>
  );
}
