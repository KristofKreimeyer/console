import { IntlShape } from "react-intl";

export const checkAndSetGreeting = (
  setOutput: React.Dispatch<
    React.SetStateAction<{ command: string; result: string }[]>
  >,
  intl: IntlShape
) => {
  if (!localStorage.getItem("greeted")) {
    setOutput((prev) => [
      ...prev,
      {
        command: "system",
        result: intl.formatMessage({ id: "commands.welcomeStranger" }),
      },
    ]);
    localStorage.setItem("greeted", "true");
  } else {
    setOutput((prev) => [
      ...prev,
      {
        command: "system",
        result: intl.formatMessage({ id: "commands.welcomeBack" }),
      },
    ]);
  }
};
