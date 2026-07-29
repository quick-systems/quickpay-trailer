import { Container, Divider, Message, Section, Text } from "./discord";

/**
 * The bot's other two commands, as the Components V2 cards it now replies with.
 * Both are verbatim from quickpay-bot/src/index.js — `help()` and
 * `dashboard()` — including the markdown, which is the point: a V2 container
 * renders `##` as a heading and `-#` as subtext, so the copy the bot writes is
 * the copy Discord draws.
 */

export const HelpPanel: React.FC<{ delay?: number }> = ({ delay = 0 }) => (
  <Message command="/help" width={620} delay={delay}>
    <Container width={540}>
      <Text>## How quickpay works</Text>
      <Divider />
      <Text>
        quickpay turns this server into a shop. Sellers connect their own Stripe
        account, so payments go straight to them — quickpay never holds the money.
      </Text>
      <Divider />
      <Text>
        {
          "### Commands\n**`/buy`** — browse and buy what this server sells\n**`/dashboard`** — manage your products, codes and payouts"
        }
      </Text>
      <Divider />
      <Text>-# Free to start, with a small fee per sale. Pro removes the fee entirely.</Text>
    </Container>
  </Message>
);

export const DashboardPanel: React.FC<{ delay?: number }> = ({ delay = 0 }) => (
  <Message command="/dashboard" ephemeral width={620} delay={delay}>
    <Container width={540}>
      <Text>## Your dashboard</Text>
      <Divider />
      <Section button="Open dashboard">
        Products, discount codes, sales and payouts all live here.
      </Section>
    </Container>
  </Message>
);
