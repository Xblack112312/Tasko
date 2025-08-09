import { motivationalSentences } from "@/components/Message";
import {
  Body,
  Button,
  Container,
  Head,
  Hr,
  Html,
  Img,
  Preview,
  Section,
  Text,
} from "@react-email/components";

interface TaskCompletedEmailProps {
  userFirstname: string;
}

export const TaskCompletedEmail = ({
  userFirstname,
}: TaskCompletedEmailProps) => (
  <Html>
    <Head />
    <Preview>🎯 Great job {userFirstname}! You've completed a task.</Preview>
    <Body style={main}>
      <Container style={container}>
        <Img
          src="https://res.cloudinary.com/dasv3jlzf/image/upload/fl_preserve_transparency/v1752149640/ills123456_nlzuqt.jpg"
          alt="Task Completed Illustration"
          width="300"
          height="300"
          style={{ margin: "0 auto", display: "block" }}
        />
        <Text style={paragraph}>Hi {userFirstname},</Text>
        <Text style={paragraph}>
          👏 Congratulations! You've successfully completed a task. Stay focused
          and keep up the momentum — every small win brings you closer to your
          bigger goals.
        </Text>
        <Text style={paragraph}>
          - Please Don't Forget:
          <br />
          <b style={mo}>You can do anything you want</b>
        </Text>
        <Section style={btnContainer}>
          <Button style={button}>
            View Your Tasks
          </Button>
        </Section>
        <Text style={paragraph}>
          Keep crushing it!
          <br />– The Tasko Team
        </Text>
        <Hr style={hr} />
        <Text style={footer}>Made by Mohamed Sayed</Text>
      </Container>
    </Body>
  </Html>
);

// Preview props for local testing
TaskCompletedEmail.PreviewProps = {
  userFirstname: "Alan",
  randomSentences: "You can do anything.",
} as TaskCompletedEmailProps;

export default TaskCompletedEmail;

// -----------------------------
// Styles
// -----------------------------

const main = {
  backgroundColor: "#ffffff",
  fontFamily:
    '-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Oxygen-Sans,Ubuntu,Cantarell,"Helvetica Neue",sans-serif',
};

const mo = {
  margin: "10px",
  fontSize: "14px",
};

const container = {
  margin: "0 auto",
  padding: "20px 0 48px",
};

const paragraph = {
  fontSize: "16px",
  lineHeight: "26px",
};

const btnContainer = {
  textAlign: "center" as const,
};

const button = {
  backgroundColor: "#000000",
  borderRadius: "8px",
  color: "#ffffff",
  fontSize: "16px",
  textDecoration: "none",
  textAlign: "center" as const,
  display: "block",
  padding: "12px",
};

const hr = {
  borderColor: "#cccccc",
  margin: "20px 0",
};

const footer = {
  color: "#8898aa",
  fontSize: "12px",
};
